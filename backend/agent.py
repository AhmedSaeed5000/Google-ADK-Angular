# Doc: docs.copilotkit.ai/angular/google-adk (Quickstart, "Connect the selected agent backend"), verbatim apart
# from CHANGED lines. The page names no file for this block and shows no server for it; backend/agent_server.py
# (ADDED) serves `agent` as the runtime's `default` agent.
from ag_ui_adk import AGUIToolset
from google.adk.agents import LlmAgent
from google.adk.agents.callback_context import CallbackContext
from google.adk.models.llm_response import LlmResponse
from google.adk.models.lite_llm import LiteLlm  # CHANGED: no Google key; runs on OpenAI gpt-6-luna via LiteLlm


def stop_on_terminal_text(
    callback_context: CallbackContext, llm_response: LlmResponse
) -> None:
    content = llm_response.content
    if llm_response.partial or not content or content.role != "model":
        return
    finish_reason = llm_response.finish_reason
    if getattr(finish_reason, "name", finish_reason) != "STOP":
        return
    parts = content.parts or []
    if not any(part.text for part in parts) or any(part.function_call for part in parts):
        return
    # ADK's invocation context is private; tolerate SDK changes.
    invocation = getattr(callback_context, "_invocation_context", None)
    if invocation is not None:
        try:
            invocation.end_invocation = True
        except AttributeError:
            pass


agent = LlmAgent(
    name="assistant",
    model=LiteLlm(model="openai/gpt-6-luna"),  # CHANGED: no Google key; runs on OpenAI gpt-6-luna via LiteLlm (doc: "gemini-3.1-flash-lite")
    instruction="Help the user and call the available frontend tools when appropriate.",
    tools=[AGUIToolset()],
    after_model_callback=stop_on_terminal_text,
)
