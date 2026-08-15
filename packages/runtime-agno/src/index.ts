/**
 * `@agent-os/runtime-agno` — the sixth Runtime Adapter, and the first one that
 * is neither in-process nor in TypeScript. See 进阶版模块 A10.
 *
 * Everything Agno- or AgentOS-specific lives inside this package. Business
 * packages keep talking to `AgentDefinition` / `AgentEvent` and never learn
 * that one of the runtimes is a Python service.
 */
export {
  AgentCardSchema,
  type AgentCard,
  type RequiredCapabilities,
  type CapabilityCheck,
  checkCapabilities,
  a2aEndpoints,
} from "./agent-card.js";

export {
  RemoteEventSchema,
  type RemoteEvent,
  type MapResult,
  type MapperOptions,
  type MappingReport,
  DEFAULT_EVENT_MAP,
  mapRemoteEvent,
  emptyMappingReport,
  recordMapResult,
} from "./events.js";

export {
  type PolicyCoverageReport,
  emptyCoverageReport,
  recordRemoteToolCall,
  coverageRatio,
  formatCoverage,
} from "./policy-coverage.js";

export {
  AgnoRuntimeClient,
  AgnoRuntimeError,
  type AgnoClientOptions,
  type CancelOutcome,
  readSse,
} from "./client.js";
