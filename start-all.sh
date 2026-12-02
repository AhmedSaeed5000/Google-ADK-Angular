#!/usr/bin/env bash
# HARNESS: starts every Google ADK + Angular server on its harness ports (QA-RULES §4: never 3000/8000).
#   8761 ADK agent server (backend/agent_server.py, ADDED: the quickstart never shows how its LlmAgent is served;
#        doc: 8000). One AG-UI endpoint per agent at /<name> (default, subagents, agent_app_context); GET /health.
#   8760 Copilot Runtime (frontend/server.ts; doc: 8200), /threads mount with CopilotKit Intelligence, /voice mount
#   4760 ng serve (doc: 4200)
#   4761 ng serve for frontend-headless/ (Headless UI page only: its verbatim code fails to compile with
#        today's packages, FINDINGS.md #5, so it runs apart and the other pages still build)
# Keys: backend/.env (OPENAI_API_KEY), frontend/.env.intelligence (CPK_INTELLIGENCE_API_KEY); see .env.example.
cd "$(dirname "$0")"
mkdir -p logs

(cd backend && uv run --env-file .env python agent_server.py > ../logs/backend-8761.log 2>&1) &
echo "waiting for the agent server on :8761 ..."
for _ in $(seq 1 90); do
  curl -sf http://localhost:8761/health > /dev/null 2>&1 && break
  sleep 2
done

(cd frontend && npx tsx server.ts > ../logs/runtime-8760.log 2>&1) &
(cd frontend && npm start > ../logs/angular-4760.log 2>&1) &
(cd frontend-headless && npm start > ../logs/angular-headless-4761.log 2>&1) &  # HARNESS: isolated Headless UI app
wait
