# Findings: CopilotKit docs, Google ADK + Angular

Open doc defects for https://docs.copilotkit.ai/angular/google-adk (Angular pages). Page statuses and the reasons below come from the team's status document (Flow A2, no probing); numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/angular` 0.7.0, `@copilotkit/runtime` 1.92.0 (`@copilotkit/core` 1.92.0), `@ag-ui/client` 1.0.5, `@angular/core` 22.1.4 (Headless UI app: `@angular/core` 22.3.0) · `google-adk` 2.16.0, `ag-ui-adk` 0.15.1, `litellm` 1.113.1, FastAPI / uvicorn, model OpenAI gpt-6-luna via LiteLlm (no Google key) · Node 24.21.0, npm 11.19.0, Python 3.13 (uv) · Microsoft Windows 11 Pro · docs https://docs.copilotkit.ai/angular/google-adk, snapshot 2026-12-10. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers (seen with `ng serve` and normal use of the page)

### [MCP Apps](https://docs.copilotkit.ai/angular/google-adk/generative-ui/mcp-apps)
**#1 The page gives no way to wire in an MCP server URL.**
- **Doc:** the page shows only `provideMCPApps()` in `app.config.ts`; no MCP server, and no runtime `mcpApps` config for the Angular runtime.
- **Result (team document):** ❌ "Insufficient docs to wire in an mcp server URL" (the document's row links `generative-ui/a2ui`; matched by title).

### [Shared State](https://docs.copilotkit.ai/angular/google-adk/shared-state)
**#2 The state agent and the priority-setting tool are never defined.**
- **Doc:** "Click **Mark high priority**, then ask the agent for the current priority. It answers \"high\"." The page shows only the Angular side (`injectAgentStore`, `agent.setState`).
- **Result (team document):** ❌ "State Agent and Priority Setting Tool not defined in docs".

### [Agent Read-Only Context](https://docs.copilotkit.ai/angular/google-adk/shared-state/agent-readonly)
**#3 The agent does not read the context the page shares.**
- **Doc:** `connectAgentContext` / `CopilotKitAgentContext` on the Angular side; no ADK step. (The ADK Readables page says an ADK agent "does **not** receive this context automatically" and needs an `InstructionProvider`; this page never says so.)
- **Result (team document):** ❌ "Agent is not able to read the context".

### [Pausing the Agent for Input](https://docs.copilotkit.ai/angular/google-adk/human-in-the-loop/useInterrupt)
**#4 No ADK code emits the interrupt the page waits for.**
- **Doc:** "When the backend agent pauses for input" and `injectInterrupt<ReviewRequest>("default")`.
- **Result (team document):** ❌ "ADK code that emits Interrupt Events to trigger the interrupts isn't defined"; the quickstart's `default` agent never interrupts.

### [Headless UI](https://docs.copilotkit.ai/angular/google-adk/custom-look-and-feel/headless-ui)
**#5 The page's headless chat does not compile with `ng serve` on today's packages. ❌ (new break: the team document had it ✅ Working).**
- **Doc:** `await this.copilotKit.core.runAgent({ agent });` (agent from `injectAgentStore("default")`), with the quickstart's `npm install @copilotkit/angular @angular/cdk @copilotkit/runtime`.
- **Error:** `TS2739: Type 'AbstractAgent' is missing the following properties from type 'AbstractAgent': _threadId, _maxEnforcedEntries, maxEnforcedEntries` at the `runAgent` line (`ng build` in `frontend-headless/`, 2026-12-02); `ng serve` never serves the app.
- Cause: `@copilotkit/angular` 0.6.0 (latest) pins `@ag-ui/client` 1.0.2, while `@copilotkit/core` (`^1.79.1`, resolved 1.90.0; latest 1.91.0) uses `@ag-ui/client` 1.0.5.
- On `@copilotkit/angular` 0.7.0 (pins `@ag-ui/client` 1.0.5, the version core 1.92.0 uses) the same code type-checks clean (`ngc`, 2026-12-10): the cause is gone; not yet run, the owner decides the status.
- HARNESS: the page runs in its own app (`frontend-headless/`, :4761, unpatched) so the compile error does not take the other pages down.
- **Result (team status document, 2026-12-09):** ✅ (Working). Status set from the team's document; the page is filmed (not probed).

## Minor notes

- Voice (team document ⚠️ Working, owner: ✅): works, but the "Voice backend setup" link (transcription backend) goes to React's implementation (a Next.js route).
- Threads Drawer (team document ⚠️ Working, owner: ✅): Intelligence config is required, otherwise the drawer renders its locked state.
- Sub-agents (team document ⚠️ Working, owner: ✅): works, but the subagent cards and the frontend implementation for the demo are not defined (Next.js snippets instead).
- A2UI (team document ✅): `dynamicSchema` and `A2UICatalogDefinitions` are not imported or defined in `a2ui-definitions.ts`; `productCatalog` is never defined either.
- Quickstart: the ADK `LlmAgent` is shown, but not how it is served (no `ADKAgent` / `add_adk_fastapi_endpoint` / start command); the runtime step defers to the Backend-section Copilot Runtime guide, and `google-adk` is not in the install step (`pip install ag-ui-adk`).
- **#6** WebMCP: the opening snippet and "Expose every tool" (`webmcp: false`) use React's `useFrontendTool({ ... })` in a `tsx` block; Angular has `registerFrontendTool`. `searchOrders` / `deleteOrder` are never defined.
- **#7** Sub-agents links `/angular/google-adk/shared-state/streaming`, which has no Angular page (redirects to Shared State).

## Build-only
