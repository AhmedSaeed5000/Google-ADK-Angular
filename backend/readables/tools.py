# Doc: docs.copilotkit.ai/angular/google-adk/agent-app-context (Readables), step 3 "Or read it inside a tool",
# tools.py, verbatim. The page never attaches it to an agent, so nothing here uses it.
from ag_ui_adk import CONTEXT_STATE_KEY
from google.adk.tools import ToolContext

def find_colleague(tool_context: ToolContext, name: str) -> dict:
    """Look up one colleague among the ones the page sent."""
    entries = tool_context.state.get(CONTEXT_STATE_KEY) or []
    # ... read the entry whose `description` matches the one you registered
    return {"found": False}
