# AGENTS.md — Common Elements plugin marketplace

Read both root files once at session start, `AGENTS.md` and `CLAUDE.md`. Count imported content once. See `AGENTS.md` for the shared daily priority.

### Additional priority for 2026-12-23 (Eastern)

Check current code, recent commits and active tasks before acting. Older handoffs are historical. After today revalidate unfinished work and current vendor guidance before carrying it forward. Respect existing scope, pauses, privacy and release controls.

Inventory live, partial and missing AI capabilities beyond chat, including data enrichment and workflow automation. Prioritize the workflow with the clearest measurable user benefit. Where this repo runs Claude, verify official migration guidance and upgrade eligible Sonnet and Opus paths to 5.6 unless already current. Preserve direct Anthropic or existing Vercel AI Gateway routing. Centralize provider-specific IDs, check overrides and SDK compatibility, and test reasoning, tools, structured output, caching, fallback, quality, latency and cost against baseline. Favor Sonnet for routine work, Opus for complex analysis and Haiku where validated. Report evidence, gaps and blockers. Do not add a provider just to satisfy this review.


Public marketplace repo for the `common-elements` Claude / Codex plugin (hosted MCP server at https://commonelements.com/api/mcp plus skills).

## Checks (same as `.github/workflows/validate.yml`; Actions are off, so run locally)
```
claude plugin validate .
for p in plugins/*/; do claude plugin validate --profile directory --strict "$p"; done
node scripts/check-directory-policy.mjs
python3 scripts/sync-codex.py
for f in .claude-plugin/marketplace.json .agents/plugins/marketplace.json registry/server.json plugins/*/.mcp.json codex/*/mcp.json codex/*/plugin.json plugins/*/.claude-plugin/plugin.json; do node -e "JSON.parse(require('fs').readFileSync('$f','utf8'))" || exit 1; done
```

## Release
- Bump the version in `plugins/common-elements/.claude-plugin/plugin.json` and `codex/common-elements/plugin.json`. Edit the shared skills, status command and icon in the Claude package, then run `python3 scripts/sync-codex.py --write` and commit the resulting regular files under `codex/common-elements/`. Add a `CHANGELOG.md` entry, merge to `main` (squash). Users with auto-update pick it up from `main`; there is no build or deploy.
- Registry updates (`registry/`) and directory submissions (`submissions/`) are public, accept terms for Common Elements Inc. and are outbound: Harry approves each one.

## Rules
- Statute skills quote and cite; never a compliance determination or legal advice.
- No secrets or reviewer credentials in this repo.
