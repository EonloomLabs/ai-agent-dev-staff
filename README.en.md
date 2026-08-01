# AI Agent Engineer Course

> **North star: help learners land and hold down a job as an AI Agent engineer.** Every piece of content, every acceptance criterion, and every scoping decision serves that goal.

[中文版 README](./README.md) · The course content itself is in Chinese.

## What this is

Four independent course products for different audiences, plus a runnable monorepo that doubles as the reference implementation.

| Product | Audience | Length |
| --- | --- | --- |
| **Beginner primer** | People with zero technical background | 12 short lessons, ~1 hour |
| **Non-programmer handbook** | Product, ops, design, finance, sales, support, HR, admin roles | 8 role tracks × 12 scenarios |
| **Core track** | Engineers with backend or full-stack experience, targeting a job switch | ~10 weeks, 15–20 h/week |
| **Advanced track** | Engineers who finished the core track, targeting Senior / Staff | Modular, self-selected |

The core and advanced tracks build the same capstone: **Agent OS**, a framework-agnostic Agent platform. The core track ships a deployable two-runtime version (Native + Mastra); the advanced track grows it into a five-runtime platform (adding Pi, LangChain, LangGraph) with production governance and a custom AG-UI frontend.

## The spine

```text
Native model protocols → Native Agent Harness → RAG → Mastra Agent OS → Production
```

**Hand-roll first, framework second.** Weeks 2–4 use no Agent framework at all: you implement the Model Gateway, Tool Runtime, and Agent Loop yourself. Mastra only arrives in week 7, and you are required to produce a quantified nine-dimension comparison against your own implementation.

That ordering is deliberate. It is what lets you answer, in an interview, what a framework actually does for you and what it does not.

## What makes it different

**Every week ends with an interview section.** Not "here is the concept" but "here is how this gets asked, and here is the skeleton of a strong answer." The goal is an offer, not comprehension.

**Hands-on challenges are designed to break your assumptions.** Measure how much money a cancelled stream actually wasted. Red-team your own sandbox. Write a malicious MCP server and prove your platform blocks it. Randomly draw a framework and delete it in one day. Run a mock hearing where you interrogate your own agent's decision trail.

**Starter repos are spec-as-tests.** Five weeks ship as `examples/week-XX/`: 124 tests that encode that week's acceptance criteria. Run them, watch them go red, implement until green. Each has a reference solution that CI runs to prove the spec is actually satisfiable.

**Responsibility is engineering, not a lecture.** Module A9 turns compliance into testable code: decision records, an explainability API with three audience granularities, data-rights endpoints with verified cascade deletion, and bias comparison test sets in CI.

## Repository layout

```text
apps/docs/          Fumadocs site, 53 pages, all four product lines
packages/           Framework-agnostic contracts + reference implementations
  contracts/          The stable core: AgentDefinition, AgentEvent, PolicyDecision, EvalCase
  tool-runtime/       Registry, permission gate, sandboxed execution
  harness-native/     The hand-rolled agent loop
  harness-pi/         Pi event adapter
  rag-kit/            Vector store and similarity
  adapter-{langgraph,langchain,mastra}/
  eval-kit/           Unified EvalCase / EvalResult comparison harness
examples/           Starter repos, spec-as-tests (124 tests across 5 weeks)
docs/               ADRs, roadmap, archived single-file editions
```

Dependencies point inward. Nothing but the adapters may import a framework's private types — enforced in CI, and stress-tested by the advanced track's exit drill.

## Getting started

```bash
pnpm install
pnpm docs:dev                 # docs site
pnpm test                     # packages and apps
pnpm examples:test            # starter code (red by design)
pnpm examples:test:solution   # reference solutions (must be green)
```

Node 22+, pnpm 11+. TypeScript throughout. The packages run real LangGraph / LangChain / Mastra / Pi dependencies but need no model API key — the model call sites are left as exercises.

## Design decisions

- [ADR-001: Framework teaching strategy](docs/decisions/ADR-001-framework-teaching-strategy.md)
- [Course roadmap, benchmarked against microsoft/AI-For-Beginners](docs/COURSE-ROADMAP.md)

The roadmap explains what was borrowed from AI-For-Beginners (its pedagogical structure: per-lesson pages, pre/post self-checks, hands-on challenges, sketchnotes) and what deliberately was not (its curriculum — it teaches CV, NLP, and model internals in Python; this teaches Agent systems engineering in TypeScript).

## Language

Course content is Chinese-only. A full English translation is not currently planned — see the roadmap's P3 section for the reasoning. This README exists so English-speaking readers can evaluate the project's scope and architecture.
