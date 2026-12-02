# Google-ADK-Angular: CopilotKit docs QA (Google ADK, Python, Angular)

QA harness for https://docs.copilotkit.ai/angular/google-adk. Every reachable doc page has a route in a real Angular app with the doc's snippets pasted **verbatim** and a chrome-free `<route>/demo` that runs it; every page that works as documented gets a clip of a reader following it. Page statuses come from the team's status document; defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:`, `ADDED:` or `HARNESS`.

The older ADK Angular harness that this repo held before is kept in git history under the tag `pre-harness`.

## Layout

```
backend/            Google ADK agents over AG-UI (ag-ui-adk + FastAPI, 8761): agent.py, agent_server.py, agents/, readables/
frontend/           Angular 22 app (ng serve, 4760), one route per doc page; Copilot Runtime frontend/server.ts (8760)
frontend/doc-verbatim/  doc snippets kept as published that don't compile (or are React), outside src/ so the other pages build
frontend-headless/  the Headless UI page alone (ng serve, 4761): its code fails to compile today (FINDINGS.md #5)
autorecorder/       clip recorder (config/pages.config.ts, actions/); films only ✅ pages
doc-snapshot/       docs snapshot used by the drift check
assignment.json     per-page status, findings and clip links
start-all.sh        starts every server on the harness ports (never 3000 / 8000)
```

No Google key: every ADK agent runs on OpenAI (`gpt-6-luna`) via LiteLlm, marked `CHANGED:`.

## Run

1. `backend/.env`: `OPENAI_API_KEY=...`; for the Threads pages, `frontend/.env.intelligence`: `CPK_INTELLIGENCE_API_KEY=...` (see `.env.example`).
2. `cd backend && uv sync`, `cd frontend && npm install`, `cd frontend-headless && npm install`, then `bash start-all.sh`.
3. Open http://localhost:4760 (doc routes) or http://localhost:4760/<route>/demo. Health: http://localhost:8761/health, http://localhost:8760/api/copilotkit/info.
4. Record: `cd autorecorder && npm ci && npx playwright install chromium`, then `npm run record -- --list` and `npm run record -- --<page-id>`.
