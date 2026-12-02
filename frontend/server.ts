/**
 * ADDED: Copilot Runtime for this harness. The Angular quickstart (docs.copilotkit.ai/angular/google-adk) says
 * "Configure Copilot Runtime to register this backend as the `default` agent at `/api/copilotkit`" and sends the
 * reader to the Copilot Runtime guide (Backend section, out of scope), which shows a Next.js route only.
 * Shape: the Node listener from @copilotkit/runtime/v2/node (the guide's "plain Node.js HTTP server" option), with
 * an HttpAgent pointed at the ADK agent server in ../backend (agent_server.py mounts each agent at /<name>).
 * Ports: runtime 8760 (doc: 8200), agent 8761 (doc: 8000). Override with PORT / AGENT_URL.
 * `support` resolves to the same agent so doc snippets with agentId="support" run verbatim.
 */
// quickstart : copilot runtime
import { createServer } from "node:http";
import { CopilotKitIntelligence, CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { HttpAgent } from "@ag-ui/client";
import { createTranscriptionService } from "./lib/transcription-service"; // CHANGED: doc path src/lib/transcription-service.ts (generic /voice page); kept outside the Angular src tree

const agentServer = process.env["AGENT_SERVER"] ?? "http://localhost:8761"; // CHANGED: ADK agent server, port 8761 (doc: 8000)
const agentUrl = process.env["AGENT_URL"] ?? `${agentServer}/default`; // CHANGED: the quickstart's LlmAgent (backend/agent.py)

// quickstart : copilot runtime start
const runtime = new CopilotRuntime({
  agents: {
    // quickstart : connect selected agent backend
    default: new HttpAgent({ url: agentUrl }),
    // chat ui : support agent
    support: new HttpAgent({ url: agentUrl }),
    // CHANGED: Sub-agents page agent (backend/agents/subagents_agent.py, mounted at /subagents).
    subagents: new HttpAgent({ url: `${agentServer}/subagents` }),
    // CHANGED: Readables page agent (backend/readables/agent.py, mounted at /agent_app_context).
    agent_app_context: new HttpAgent({ url: `${agentServer}/agent_app_context` }),
  },
  // a2ui : enable a2ui middleware start
  a2ui: {},
  // a2ui : enable a2ui middleware end
});
// quickstart : copilot runtime end

const port = Number(process.env["PORT"] ?? 8760); // CHANGED: runtime port 8760 (doc uses 8200; harness port)

// quickstart : create copilot node listener start
const copilotListener = createCopilotNodeListener({
  runtime,
  basePath: "/api/copilotkit",
  cors: true,
});
// CHANGED: threads pages (Threads Drawer, Headless Threads) need CopilotKit Intelligence; neither page
// says where its key goes. Mounted under /threads only when CPK_INTELLIGENCE_API_KEY is set (QA-RULES 9a).
try { process.loadEnvFile(".env.intelligence"); } catch {} // CHANGED: local key file (gitignored); CI passes the env var
const threadsListener = process.env["CPK_INTELLIGENCE_API_KEY"]
  ? createCopilotNodeListener({
      runtime: new CopilotRuntime({
        agents: { default: new HttpAgent({ url: agentUrl }), support: new HttpAgent({ url: agentUrl }) },
        intelligence: new CopilotKitIntelligence({ apiKey: process.env["CPK_INTELLIGENCE_API_KEY"]! }),
        identifyUser: async () => ({ id: "adk-angular-qa-user", name: "ADK Angular QA" }), // CHANGED: no auth here
      }),
      basePath: "/api/copilotkit",
      cors: true,
    })
  : null;
if (!threadsListener) console.warn("CPK_INTELLIGENCE_API_KEY not set: /threads runtime not mounted");

// CHANGED: Voice page backend, from the generic /voice page's Backend section (its only server is a
// Next.js route `app/api/copilotkit-voice/[[...slug]]/route.ts`; ported to this Node listener under /voice).
// The doc's `createBuiltInAgent()` demo helper is replaced by the quickstart agent ("replace them with your own agent").
try { process.loadEnvFile("../backend/.env"); } catch {} // CHANGED: OpenAI key lives in backend/.env
process.env["OPENAI_TRANSCRIPTION_API_KEY"] ??= process.env["OPENAI_API_KEY"]; // CHANGED: doc's key name, same OpenAI key
const voiceRuntime = new CopilotRuntime({
  agents: { default: new HttpAgent({ url: agentUrl }) },
  runner: new InMemoryAgentRunner(),
  transcriptionService: createTranscriptionService(),
});
const voiceListener = createCopilotNodeListener({
  runtime: voiceRuntime,
  basePath: "/api/copilotkit-voice",
  cors: true,
});

createServer((req, res) => {
  if (threadsListener && req.url?.startsWith("/threads/")) {
    req.url = req.url.slice("/threads".length);
    threadsListener(req, res);
    return;
  }
  if (req.url?.startsWith("/voice/")) {
    req.url = req.url.slice("/voice".length);
    voiceListener(req, res);
    return;
  }
  copilotListener(req, res);
}).listen(port, () => {
  console.log(
    `Copilot Runtime listening at http://localhost:${port}/api/copilotkit`,
  );
  console.log(`ADK agent server: ${agentServer}`);
});
// quickstart : create copilot node listener end
