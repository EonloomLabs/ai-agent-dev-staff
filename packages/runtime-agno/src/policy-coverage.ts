/**
 * Policy coverage: the one number the other five adapters cannot produce.
 *
 * Native / Pi / LangChain / LangGraph / Mastra all execute tools through
 * `@agent-os/tool-runtime`, so every tool call passes the Permission Gate by
 * construction and coverage is identically 1. Agno executes its own toolkits
 * inside the Python process, so some calls never reach the gate.
 *
 * Coverage = (tool calls the gate actually saw) / (tool calls that happened).
 * Anything below 1 is the measured edge of your abstraction, and it is the
 * headline figure for 附录 C 第 4 组.
 */
export interface PolicyCoverageReport {
  /** Tool calls observed in the remote event stream. */
  observedRemote: number;
  /** Of those, the ones that came back through our Tool Runtime (thin-tool callbacks). */
  gatedLocally: number;
  /** Remote tool names that never hit the gate. */
  ungatedToolNames: string[];
}

export function emptyCoverageReport(): PolicyCoverageReport {
  return { observedRemote: 0, gatedLocally: 0, ungatedToolNames: [] };
}

/** Call when the remote stream reports a tool invocation. */
export function recordRemoteToolCall(
  report: PolicyCoverageReport,
  toolName: string,
  wentThroughLocalGate: boolean,
): void {
  report.observedRemote += 1;
  if (wentThroughLocalGate) {
    report.gatedLocally += 1;
    return;
  }
  if (!report.ungatedToolNames.includes(toolName)) {
    report.ungatedToolNames.push(toolName);
  }
}

/**
 * Coverage ratio in [0, 1].
 *
 * Returns `null` when no tool calls were observed. A run with no tool calls
 * says nothing about coverage, and reporting 1.0 there would be the same kind
 * of flattering lie as an exit drill against an empty database.
 */
export function coverageRatio(report: PolicyCoverageReport): number | null {
  if (report.observedRemote === 0) return null;
  return report.gatedLocally / report.observedRemote;
}

export function formatCoverage(report: PolicyCoverageReport): string {
  const ratio = coverageRatio(report);
  if (ratio === null) return "policy coverage: n/a (no tool calls observed)";
  const pct = (ratio * 100).toFixed(1);
  const gap =
    report.ungatedToolNames.length > 0
      ? ` · ungated: ${report.ungatedToolNames.join(", ")}`
      : "";
  return `policy coverage: ${pct}% (${report.gatedLocally}/${report.observedRemote})${gap}`;
}
