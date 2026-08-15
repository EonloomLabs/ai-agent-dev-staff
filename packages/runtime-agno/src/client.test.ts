import { describe, expect, it } from "vitest";
import { AgnoRuntimeClient, AgnoRuntimeError, readSse } from "./client.js";
import { emptyMappingReport } from "./events.js";

const CARD = {
  name: "Researcher",
  capabilities: { streaming: true },
};

function sseBody(lines: string[]): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    start(controller) {
      for (const line of lines) controller.enqueue(encoder.encode(`${line}\n`));
      controller.close();
    },
  });
}

function stubFetch(routes: Record<string, () => Response>): typeof fetch {
  return (async (input: Parameters<typeof fetch>[0]) => {
    const url = typeof input === "string" ? input : input.toString();
    const key = Object.keys(routes).find((k) => url.includes(k));
    if (!key) return new Response("not found", { status: 404 });
    return routes[key]!();
  }) as typeof fetch;
}

const now = () => 1_700_000_000_000;

describe("discover", () => {
  it("validates the card at the boundary", async () => {
    const client = new AgnoRuntimeClient({
      baseUrl: "http://x",
      agentId: "researcher",
      now,
      fetchImpl: stubFetch({ "agent-card.json": () => Response.json(CARD) }),
    });
    await expect(client.discover()).resolves.toMatchObject({ name: "Researcher" });
  });

  it("throws a discovery error on a malformed card instead of proceeding", async () => {
    const client = new AgnoRuntimeClient({
      baseUrl: "http://x",
      agentId: "researcher",
      now,
      fetchImpl: stubFetch({ "agent-card.json": () => Response.json({ nope: 1 }) }),
    });
    await expect(client.discover()).rejects.toThrow(AgnoRuntimeError);
  });
});

describe("stream", () => {
  it("refuses to run when the remote does not declare streaming", async () => {
    // Explicit failure, not a silent fallback to message:send.
    const client = new AgnoRuntimeClient({
      baseUrl: "http://x",
      agentId: "researcher",
      now,
      fetchImpl: stubFetch({
        "agent-card.json": () => Response.json({ name: "Researcher" }),
      }),
    });
    const iterator = client.stream("hi", "run-1");
    await expect(iterator.next()).rejects.toThrow(/does not declare: streaming/);
  });

  it("yields unified events and reports what it dropped", async () => {
    const client = new AgnoRuntimeClient({
      baseUrl: "http://x",
      agentId: "researcher",
      now,
      fetchImpl: stubFetch({
        "agent-card.json": () => Response.json(CARD),
        "message:stream": () =>
          new Response(
            sseBody([
              `data: ${JSON.stringify({ event: "RunStarted" })}`,
              `data: ${JSON.stringify({ event: "SomeFutureEvent" })}`,
              `data: ${JSON.stringify({ event: "RunCompleted" })}`,
              "data: [DONE]",
            ]),
            { status: 200 },
          ),
      }),
    });

    const report = emptyMappingReport();
    const events = [];
    for await (const event of client.stream("hi", "run-1", report)) {
      events.push(event);
    }

    expect(events.map((e) => e.type)).toEqual(["run_start", "run_end"]);
    expect(report.dropped).toBe(1);
    expect(report.droppedByName).toEqual({ SomeFutureEvent: 1 });
  });
});

describe("cancel", () => {
  it("confirms cancellation when the remote acknowledges it", async () => {
    const client = new AgnoRuntimeClient({
      baseUrl: "http://x",
      agentId: "researcher",
      now,
      fetchImpl: stubFetch({ ":cancel": () => new Response(null, { status: 200 }) }),
    });
    await expect(client.cancel("task-1")).resolves.toEqual({ status: "cancelled" });
  });

  it("reports unconfirmed rather than pretending success when the remote errors", async () => {
    // In-process cancel is an AbortSignal and always works. Across a process
    // boundary it may not, and saying "cancelled" when we only stopped
    // listening is the silent degradation A5 forbids.
    const client = new AgnoRuntimeClient({
      baseUrl: "http://x",
      agentId: "researcher",
      now,
      fetchImpl: stubFetch({ ":cancel": () => new Response(null, { status: 500 }) }),
    });
    const outcome = await client.cancel("task-1");
    expect(outcome.status).toBe("unconfirmed");
    if (outcome.status === "unconfirmed") {
      expect(outcome.reason).toContain("may still be running");
    }
  });

  it("reports unconfirmed when the cancel request cannot be delivered at all", async () => {
    const client = new AgnoRuntimeClient({
      baseUrl: "http://x",
      agentId: "researcher",
      now,
      fetchImpl: (() => Promise.reject(new Error("ECONNREFUSED"))) as typeof fetch,
    });
    await expect(client.cancel("task-1")).resolves.toMatchObject({
      status: "unconfirmed",
    });
  });
});

describe("readSse", () => {
  it("skips comments and DONE frames", async () => {
    const chunks = [];
    for await (const c of readSse(
      sseBody([": keep-alive", 'data: {"event":"RunStarted"}', "data: [DONE]"]),
    )) {
      chunks.push(c);
    }
    expect(chunks).toEqual([{ event: "RunStarted" }]);
  });

  it("turns a malformed frame into a droppable event rather than throwing", async () => {
    const chunks = [];
    for await (const c of readSse(sseBody(["data: {not json"]))) chunks.push(c);
    expect(chunks).toEqual([{ event: "<malformed>" }]);
  });
});
