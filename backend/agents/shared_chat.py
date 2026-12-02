# ADDED: the Sub-agents page imports `from agents.shared_chat import get_model, stop_on_terminal_text`, but no
# Angular page shows this module. Minimal stand-in: `stop_on_terminal_text` is the quickstart's callback
# (backend/agent.py, verbatim), and `get_model` returns the model the agent runs on.
from google.adk.models.lite_llm import LiteLlm  # CHANGED: no Google key; runs on OpenAI gpt-6-luna via LiteLlm

from agent import stop_on_terminal_text  # ADDED: the quickstart's callback  # noqa: F401


def get_model(model: str):  # ADDED: never shown; the page calls get_model(_SUB_MODEL) with "gemini-3.1-flash-lite"
    return LiteLlm(model="openai/gpt-6-luna")  # CHANGED: no Google key; runs on OpenAI gpt-6-luna via LiteLlm
