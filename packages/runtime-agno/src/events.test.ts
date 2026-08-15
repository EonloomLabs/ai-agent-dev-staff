import { describe, expect, it } from "vitest";
import {
  emptyMappingReport,
  mapRemoteEvent,
  recordMapResult,
  type MapResult,
} from "./events.js";

const opts = { runId: "run-1", now: () => 1_700_000_000_000 };

describe("mapRemoteEvent", () => {
  it("maps a known remote event onto the unified contract", () => {
    const result = mapRemoteEvent({ event: "RunStarted" }, opts);
    expect(result).toEqual<MapResult>({
      kind: "mapped",
      event: { type: "run_start", runId: "run-1", timestamp: 1_700_000_000_000 },
    });
  });

  it("drops an unknown remote event instead of coercing it", () => {
    // The failure this guards against: quietly turning an unrecognised event
    // into the closest-looking local type, which yields a Trace that is wrong
    // but looks complete.
    const result = mapRemoteEvent({ event: "SomeFutureAgnoEvent" }, opts);
    expect(result.kind).toBe("dropped");
    if (result.kind === "dropped") {
      expect(result.eventName).toBe("SomeFutureAgnoEvent");
      expect(result.reason).toBe("unknown remote event");
    }
  });

  it("drops payloads that fail boundary validation", () => {
    // Cross-process means nothing is checked at compile time.
    const result = mapRemoteEvent({ notAnEvent: true }, opts);
    expect(result.kind).toBe("dropped");
    if (result.kind === "dropped") {
      expect(result.reason).toBe("payload failed boundary validation");
    }
  });

  it("drops a tool event that has no correlation id rather than inventing one", () => {
    const result = mapRemoteEvent(
      { event: "ToolCallStarted", tool: { tool_name: "search" } },
      opts,
    );
    expect(result.kind).toBe("dropped");
    if (result.kind === "dropped") {
      expect(result.reason).toBe("missing tool_call_id or tool_name");
    }
  });

  it("pairs tool start and end on the same callId", () => {
    const start = mapRemoteEvent(
      { event: "ToolCallStarted", tool: { tool_call_id: "c1", tool_name: "search" } },
      opts,
    );
    const end = mapRemoteEvent(
      { event: "ToolCallCompleted", tool: { tool_call_id: "c1", tool_name: "search" } },
      opts,
    );
    expect(start.kind).toBe("mapped");
    expect(end.kind).toBe("mapped");
    if (start.kind === "mapped" && end.kind === "mapped") {
      expect(start.event).toMatchObject({ type: "tool_call_start", callId: "c1" });
      expect(end.event).toMatchObject({
        type: "tool_call_end",
        callId: "c1",
        isError: false,
      });
    }
  });

  it("marks a tool end carrying an error string as an error", () => {
    const result = mapRemoteEvent(
      {
        event: "ToolCallCompleted",
        tool: { tool_call_id: "c1", tool_name: "search" },
        error: "upstream 500",
      },
      opts,
    );
    expect(result.kind).toBe("mapped");
    if (result.kind === "mapped") {
      expect(result.event).toMatchObject({ type: "tool_call_end", isError: true });
    }
  });

  it("distinguishes a cancelled run from a completed one", () => {
    const done = mapRemoteEvent({ event: "RunCompleted" }, opts);
    const stopped = mapRemoteEvent({ event: "RunCancelled" }, opts);
    expect(done).toMatchObject({ event: { stopReason: "stop" } });
    expect(stopped).toMatchObject({ event: { stopReason: "aborted" } });
  });

  it("honours an injected event map so the table can be re-derived per version", () => {
    // Agno iterates fast; the name table is data, not logic.
    const result = mapRemoteEvent(
      { event: "run.started" },
      { ...opts, eventMap: { "run.started": "run_start" } },
    );
    expect(result.kind).toBe("mapped");
  });
});

describe("MappingReport", () => {
  it("counts drops per remote event name for the Capability Matrix", () => {
    const report = emptyMappingReport();
    for (const raw of [
      { event: "RunStarted" },
      { event: "Mystery" },
      { event: "Mystery" },
      { event: "RunCompleted" },
    ]) {
      recordMapResult(report, mapRemoteEvent(raw, opts));
    }
    expect(report.mapped).toBe(2);
    expect(report.dropped).toBe(2);
    expect(report.droppedByName).toEqual({ Mystery: 2 });
  });
});
