import type { AgentEvent } from "@agent-os/contracts";
import {
  AgentCardSchema,
  type AgentCard,
  a2aEndpoints,
  checkCapabilities,
} from "./agent-card.js";
import {
  type MappingReport,
  emptyMappingReport,
  mapRemoteEvent,
  recordMapResult,
} from "./events.js";

export class AgnoRuntimeError extends Error {
  constructor(
    message: string,
    readonly kind: "discovery" | "capability" | "transport" | "cancel",
  ) {
    super(message);
    this.name = "AgnoRuntimeError";
  }
}

export interface AgnoClientOptions {
  baseUrl: string;
  agentId: string;
  /** Injected for tests; defaults to global fetch. */
  fetchImpl?: typeof fetch;
  now?: () => number;
}

/**
 * Outcome of asking the remote to stop.
 *
 * `unconfirmed` exists because cancellation across a process boundary is not
 * the `AbortSignal` we get in-process: the local side can always stop reading,
 * but whether the remote actually halted is a separate question. Reporting
 * `cancelled` when we only know we stopped listening is exactly the silent
 * degradation A5 forbids.
 */
export type CancelOutcome =
  | { status: "cancelled" }
  | { status: "unconfirmed"; reason: string };

export class AgnoRuntimeClient {
  private readonly fetchImpl: typeof fetch;
  private readonly now: () => number;
  private card: AgentCard | null = null;

  constructor(private readonly options: AgnoClientOptions) {
    this.fetchImpl = options.fetchImpl ?? globalThis.fetch;
    this.now = options.now ?? Date.now;
  }

  get endpoints() {
    return a2aEndpoints(this.options.baseUrl, this.options.agentId);
  }

  /** Fetch and validate the Agent Card. Nothing runs before this succeeds. */
  async discover(): Promise<AgentCard> {
    let response: Response;
    try {
      response = await this.fetchImpl(this.endpoints.card);
    } catch (cause) {
      throw new AgnoRuntimeError(
        `agent card unreachable at ${this.endpoints.card}: ${String(cause)}`,
        "discovery",
      );
    }
    if (!response.ok) {
      throw new AgnoRuntimeError(
        `agent card returned ${response.status}`,
        "discovery",
      );
    }
    const parsed = AgentCardSchema.safeParse(await response.json());
    if (!parsed.success) {
      throw new AgnoRuntimeError(
        `agent card failed boundary validation: ${parsed.error.message}`,
        "discovery",
      );
    }
    this.card = parsed.data;
    return parsed.data;
  }

  /**
   * Stream a run, yielding unified `AgentEvent`s.
   *
   * Capability negotiation happens first and throws on a gap — the remote must
   * declare `streaming` before we send a single byte to the stream endpoint.
   */
  async *stream(
    message: string,
    runId: string,
    report: MappingReport = emptyMappingReport(),
    signal?: AbortSignal,
  ): AsyncGenerator<AgentEvent, MappingReport> {
    const card = this.card ?? (await this.discover());
    const check = checkCapabilities(card, { streaming: true });
    if (!check.ok) {
      throw new AgnoRuntimeError(check.reason, "capability");
    }

    let response: Response;
    try {
      response = await this.fetchImpl(this.endpoints.stream, {
        method: "POST",
        headers: { "content-type": "application/json", accept: "text/event-stream" },
        body: JSON.stringify({ message }),
        signal,
      });
    } catch (cause) {
      throw new AgnoRuntimeError(`stream request failed: ${String(cause)}`, "transport");
    }
    if (!response.ok || !response.body) {
      throw new AgnoRuntimeError(
        `stream endpoint returned ${response.status}`,
        "transport",
      );
    }

    for await (const chunk of readSse(response.body)) {
      const result = mapRemoteEvent(chunk, { runId, now: this.now });
      recordMapResult(report, result);
      if (result.kind === "mapped") yield result.event;
    }
    return report;
  }

  /**
   * Ask the remote to stop.
   *
   * Always returns; never throws. A cancel that we cannot confirm is reported
   * as `unconfirmed` so the caller can surface a partial result honestly
   * instead of marking the run cleanly aborted.
   */
  async cancel(taskId: string): Promise<CancelOutcome> {
    const url = `${this.endpoints.send.replace(/message:send$/, "")}tasks/${taskId}:cancel`;
    try {
      const response = await this.fetchImpl(url, { method: "POST" });
      if (response.ok) return { status: "cancelled" };
      return {
        status: "unconfirmed",
        reason: `remote returned ${response.status}; local stream stopped but remote may still be running`,
      };
    } catch (cause) {
      return {
        status: "unconfirmed",
        reason: `cancel request failed (${String(cause)}); local stream stopped but remote may still be running`,
      };
    }
  }
}

/** Minimal SSE reader: yields the JSON payload of each `data:` line. */
export async function* readSse(
  body: ReadableStream<Uint8Array>,
): AsyncGenerator<unknown> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let index: number;
    while ((index = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, index).trim();
      buffer = buffer.slice(index + 1);
      if (!line.startsWith("data:")) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === "[DONE]") continue;
      try {
        yield JSON.parse(payload);
      } catch {
        // A malformed frame is a dropped event, not a crash. The mapper counts
        // it via boundary validation on the next pass.
        yield { event: "<malformed>" };
      }
    }
  }
}
