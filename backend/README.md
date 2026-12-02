# Backend: Google ADK over AG-UI

The agent server of the harness: `agent_server.py` (FastAPI, ADDED) serves one AG-UI endpoint per agent with
`ag_ui_adk`'s `ADKAgent` + `add_adk_fastapi_endpoint`, on port 8761 (the doc uses 8000). No Google key: every
agent runs on OpenAI `gpt-6-luna` via LiteLlm (`CHANGED:` lines).

| File | What |
|---|---|
| `agent.py` | The quickstart's `LlmAgent` and `stop_on_terminal_text`, verbatim apart from the `CHANGED:` model. Served as `default`. |
| `agent_server.py` | ADDED: the page never shows how the agent is served. Agents: `default` (quickstart and guide pages), `subagents` (Sub-agents page), `agent_app_context` (Readables page). `GET /health` for `start-all.sh` and CI. |
| `agents/subagents_agent.py` | The Sub-agents page's `src/agents/subagents_agent.py`; `agents/shared_chat.py` is an ADDED stand-in for the `get_model` / `stop_on_terminal_text` it imports but no page shows. |
| `readables/agent.py`, `readables/tools.py` | The Readables page's `agent.py` (its own `ADKAgent`) and `tools.py`, verbatim apart from the model. |

## Run

```bash
cp .env.example .env      # set OPENAI_API_KEY
uv sync
uv run --env-file .env python agent_server.py
```

`bash ../start-all.sh` starts it together with the runtime and the Angular apps.
