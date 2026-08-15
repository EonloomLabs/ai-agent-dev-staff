import { z } from "zod";
import type { AgentEvent } from "@agent-os/contracts";

/**
 * A remote event as it arrives off the SSE stream. Only the fields we route on
 * are modelled; everything else is carried through untouched.
 */
export const RemoteEventSchema = z
  .object({
    event: z.string(),
    content: z.unknown().optional(),
    tool: z
      .object({ tool_call_id: z.string().optional(), tool_name: z.string().optional() })
      .loose()
      .optional(),
    error: z.string().optional(),
  })
  .loose();
export type RemoteEvent = z.infer<typeof RemoteEventSchema>;

/**
 * Result of mapping one remote event.
 *
 * The whole point of this type is that `dropped` is a first-class outcome.
 * The tempting shortcut is to funnel an unrecognised event into whichever
 * `AgentEvent` looks closest; that produces a Trace and an Eval dataset that
 * are *wrong but complete-looking*, which is the worst failure mode there is.
 * Drop it, count it, and let the Capability Matrix record the gap.
 */
export type MapResult =
  | { kind: "mapped"; event: AgentEvent }
  | { kind: "dropped"; eventName: string; reason: string };

/** Names of remote events we deliberately ignore (no local equivalent, no loss). */
const IGNORED = new Set(["RunResponseContent", "MemoryUpdateStarted", "MemoryUpdateCompleted"]);

/**
 * Remote event name -> local event kind.
 *
 * These strings must be verified against the AgentOS version you actually run;
 * Agno iterates quickly and this table is the first thing to rot. It is data,
 * not logic, precisely so you can re-derive it from a recorded stream instead
 * of re-reading the source. The mechanism below does not depend on any
 * particular name being present.
 */
export const DEFAULT_EVENT_MAP: Record<string, AgentEvent["type"]> = {
  RunStarted: "run_start",
  RunCompleted: "run_end",
  RunError: "error",
  RunCancelled: "run_end",
  ToolCallStarted: "tool_call_start",
  ToolCallCompleted: "tool_call_end",
};

export interface MapperOptions {
  runId: string;
  /** Injected so tests are deterministic. */
  now?: () => number;
  eventMap?: Record<string, AgentEvent["type"]>;
}

export function mapRemoteEvent(raw: unknown, options: MapperOptions): MapResult {
  const parsed = RemoteEventSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      kind: "dropped",
      eventName: "<unparseable>",
      reason: "payload failed boundary validation",
    };
  }

  const remote = parsed.data;
  const { runId } = options;
  const timestamp = (options.now ?? Date.now)();
  const map = options.eventMap ?? DEFAULT_EVENT_MAP;

  if (IGNORED.has(remote.event)) {
    return { kind: "dropped", eventName: remote.event, reason: "no local equivalent" };
  }

  const type = map[remote.event];
  if (!type) {
    return { kind: "dropped", eventName: remote.event, reason: "unknown remote event" };
  }

  switch (type) {
    case "run_start":
      return { kind: "mapped", event: { type, runId, timestamp } };

    case "run_end":
      return {
        kind: "mapped",
        event: {
          type,
          runId,
          timestamp,
          stopReason: remote.event === "RunCancelled" ? "aborted" : "stop",
        },
      };

    case "error":
      return {
        kind: "mapped",
        event: { type, runId, timestamp, message: remote.error ?? "remote error" },
      };

    case "tool_call_start": {
      const callId = remote.tool?.tool_call_id;
      const toolName = remote.tool?.tool_name;
      if (!callId || !toolName) {
        // Correlation is the entire value of a tool event. A tool_call_start
        // with a synthesised id cannot be paired with its end, so it would
        // corrupt trajectory Eval. Drop rather than invent.
        return {
          kind: "dropped",
          eventName: remote.event,
          reason: "missing tool_call_id or tool_name",
        };
      }
      return { kind: "mapped", event: { type, runId, timestamp, callId, toolName } };
    }

    case "tool_call_end": {
      const callId = remote.tool?.tool_call_id;
      const toolName = remote.tool?.tool_name;
      if (!callId || !toolName) {
        return {
          kind: "dropped",
          eventName: remote.event,
          reason: "missing tool_call_id or tool_name",
        };
      }
      return {
        kind: "mapped",
        event: {
          type,
          runId,
          timestamp,
          callId,
          toolName,
          isError: typeof remote.error === "string",
        },
      };
    }

    default:
      // A local event type we have no rule for yet. Same policy: drop loudly.
      return {
        kind: "dropped",
        eventName: remote.event,
        reason: `no construction rule for local type "${type}"`,
      };
  }
}

export interface MappingReport {
  mapped: number;
  dropped: number;
  /** Remote event name -> how many times it was dropped. Feeds the Capability Matrix. */
  droppedByName: Record<string, number>;
}

export function emptyMappingReport(): MappingReport {
  return { mapped: 0, dropped: 0, droppedByName: {} };
}

export function recordMapResult(report: MappingReport, result: MapResult): void {
  if (result.kind === "mapped") {
    report.mapped += 1;
    return;
  }
  report.dropped += 1;
  report.droppedByName[result.eventName] =
    (report.droppedByName[result.eventName] ?? 0) + 1;
}
