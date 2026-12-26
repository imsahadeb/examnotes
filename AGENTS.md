<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:marketdesk-design-rules -->

## MarketDesk UI & Editorial Design Rules

Always read and follow `.agents/skills/marketdesk-design/SKILL.md` before modifying any page, component, CSS token, or generated cover graphic:
- Use the **classic white, primary editorial red (`#b91c1c` / `#dc2626`), and secondary navy blue (`#1e3a8a`)** theme. Avoid large black backgrounds and neon accents.
- Use **standard sans-serif typography and sizes** modeled after Investopedia (crisp, clean, readable, never AI-looking).
- NEVER show `Admin Panel` links, automation/AI badges, originality scores, or quality-gate metrics on public visitor pages. Those belong exclusively inside `/admin`.

<!-- END:marketdesk-design-rules -->

<!-- BEGIN:plan-first-rules -->

## Mandatory Plan-First Approval Rule

Always read and follow `.agents/skills/plan-first/SKILL.md`:
- Before modifying, creating, or deleting any code, schema, config, or UI file, ALWAYS present a concise implementation plan and ask the user for explicit approval **every time**.
- Read-only inspection and answering questions do not require approval; any file edits do.

<!-- END:plan-first-rules -->
