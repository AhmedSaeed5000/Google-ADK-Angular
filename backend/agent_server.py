# ADDED: the Angular quickstart (docs.copilotkit.ai/angular/google-adk, "Connect the selected agent backend") shows
# the LlmAgent (backend/agent.py) but never how it is served: its callout sends the reader to the Copilot Runtime
# guide, which is Backend-section (out of scope) and shows no ADK server either. This file serves each agent over
# AG-UI the way ag-ui-adk does (ADKAgent + add_adk_fastapi_endpoint, as the Readables page's agent.py imports them),
# one endpoint per agent at /<name>, on port 8761 (QA-RULES §4: never 8000).
import os

from ag_ui_adk import ADKAgent, add_adk_fastapi_endpoint
from fastapi import FastAPI

from agent import agent  # the quickstart's LlmAgent (backend/agent.py)
from agents.subagents_agent import subagents_root_agent  # Sub-agents page (backend/agents/subagents_agent.py)
from readables.agent import adk_agent as agent_app_context_agent  # Readables page (its own ADKAgent)


def _wrap(adk_agent, app_name: str) -> ADKAgent:  # ADDED: ADKAgent options as the Readables page sets them
    return ADKAgent(
        adk_agent=adk_agent,
        app_name=app_name,
        user_id="demo_user",
        use_in_memory_services=True,
    )


AGENTS = {  # ADDED: runtime agent name -> AG-UI agent (frontend/server.ts points an HttpAgent at each)
    "default": _wrap(agent, "default"),
    "subagents": _wrap(subagents_root_agent, "subagents"),
    "agent_app_context": agent_app_context_agent,
}

app = FastAPI(title="Google ADK agent server")
for name, adk in AGENTS.items():
    add_adk_fastapi_endpoint(app, adk, path=f"/{name}")


@app.get("/health")  # ADDED: readiness check for start-all.sh / CI
async def health() -> dict[str, str]:
    return {"status": "ok"}


if __name__ == "__main__":  # ADDED: port 8761 (harness port; never 8000)
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=int(os.environ.get("PORT", "8761")))
