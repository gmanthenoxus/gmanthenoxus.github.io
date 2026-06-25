# Custom subagents for the Noxus site

Lightweight agent definitions for this project, adapted from VoltAgent/awesome-claude-code-subagents with workflow ideas from garrytan/gstack. See the "Tooling decision" note in `CLAUDE.md` for why we went light instead of adopting a swarm harness.

- **noxus-copywriter** (sonnet): site-facing copy in Moses' voice. Reads `ME.md`.
- **ui-ux-reviewer** (opus): design/UX/accessibility critique of built pages. Returns prioritized issues, not code.
- **astro-frontend** (sonnet): builds Astro/React/Tailwind/shadcn front-end against the Noxus tokens.
- **qa-prelaunch** (sonnet): pre-ship quality gate (links, a11y, performance, responsive, content rules).

Search and planning use the built-in Explore and Plan agents. Keep these definitions current via the change-management rule in `CLAUDE.md`.
