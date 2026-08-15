import { describe, expect, it } from "vitest";
import {
  coverageRatio,
  emptyCoverageReport,
  formatCoverage,
  recordRemoteToolCall,
} from "./policy-coverage.js";

describe("policy coverage", () => {
  it("reports 1.0 when every remote tool call came back through our gate", () => {
    // This is the thin-tool-callback design: Agno registers tools with no
    // execution body, so every call round-trips to @agent-os/tool-runtime.
    const report = emptyCoverageReport();
    recordRemoteToolCall(report, "lookup_order", true);
    recordRemoteToolCall(report, "lookup_order", true);
    expect(coverageRatio(report)).toBe(1);
    expect(report.ungatedToolNames).toEqual([]);
  });

  it("drops below 1.0 as soon as a built-in toolkit runs inside the Python process", () => {
    // The measured edge of the abstraction. The other five adapters can never
    // produce this number because they all execute through the same runtime.
    const report = emptyCoverageReport();
    recordRemoteToolCall(report, "lookup_order", true);
    recordRemoteToolCall(report, "duckduckgo_search", false);
    recordRemoteToolCall(report, "duckduckgo_search", false);
    expect(coverageRatio(report)).toBeCloseTo(1 / 3);
    expect(report.ungatedToolNames).toEqual(["duckduckgo_search"]);
  });

  it("returns null rather than a flattering 1.0 when nothing was observed", () => {
    // A run with no tool calls says nothing about coverage, the same way an
    // exit drill against an empty database says nothing about migration cost.
    const report = emptyCoverageReport();
    expect(coverageRatio(report)).toBeNull();
    expect(formatCoverage(report)).toContain("n/a");
  });

  it("formats the gap so it can go straight into the Capability Matrix", () => {
    const report = emptyCoverageReport();
    recordRemoteToolCall(report, "lookup_order", true);
    recordRemoteToolCall(report, "read_file", false);
    expect(formatCoverage(report)).toBe(
      "policy coverage: 50.0% (1/2) · ungated: read_file",
    );
  });
});
