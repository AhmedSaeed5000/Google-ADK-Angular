/**
 * HARNESS: Readables demo host (docs.copilotkit.ai/angular/google-adk/agent-app-context). The page's only
 * frontend code is a React component (doc-verbatim/agent-app-context/YourComponent.tsx), so no Angular code
 * from the page shares any context here. The chat talks to the page's own ADK agent (backend/readables/agent.py,
 * runtime name `agent_app_context`), whose InstructionProvider renders whatever context entries arrive.
 * Status N/A: the page is not in the team's status document (awaiting owner).
 */
import { Component } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

@Component({
  selector: 'app-agent-app-context-chat',
  imports: [CopilotChat],
  template: `<div style="height: 100%"><copilot-chat agentId="agent_app_context" /></div>`, // CHANGED: the page's agent (agentId), registered in frontend/server.ts
})
export class AgentAppContextChatComponent {}
