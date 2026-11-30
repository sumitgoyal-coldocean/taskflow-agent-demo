# taskflow-agent-demo

A tiny portfolio page used to test the TaskFlow coding agent end to end:
TaskFlow task → agent VM → Claude Code → pull request against `dev`.

It contains deliberate bugs. The tickets to file for them live in the
TaskFlow repository (`docs/CODING_AGENT.md`, "Demo tickets"), not here, so the
agent has to find each problem from the ticket the way it would for a client.

```bash
npm test && npm run lint && npm run build && npm start
```

`dev` is the working branch the agent opens pull requests against. `main` is
"production" and is only updated by a person.
