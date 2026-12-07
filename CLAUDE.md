# MoogleLabs website (Next.js)

## Modern Web Guidance (always)

Whenever you write or change front-end code in this project (HTML, CSS, or browser-side JS/TS/TSX under `src/`):

1. Use the `modern-web-guidance` skill first (`.agents/skills/modern-web-guidance`): `search` the capability, `retrieve` the guide, and apply it, including the guide's fallbacks for features that are not Baseline widely available.
2. Keep the visible layout exactly the same unless the user asks for a design change. Check before and after.
3. A project hook (`.claude/hooks/modern-web-guidance.mjs`, registered in `.claude/settings.json`) reminds you before each edit and runs `legacy-scan` on the file after it. Act on real findings; drop false positives using the rubric it prints.

On Windows run the CLI as `npx.cmd -y modern-web-guidance@latest <command>`.

Not needed for non-web work: git, server-only code, API routes, build scripts, copy-only text edits.
