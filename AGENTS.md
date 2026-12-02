# AGENTS.md — Common Elements plugin marketplace

Public marketplace repo for the `common-elements` Claude / Codex plugin (hosted MCP server at https://commonelements.com/api/mcp plus skills).

## Checks (same as `.github/workflows/validate.yml`; Actions are off, so run locally)
```
claude plugin validate .
for p in plugins/*/; do claude plugin validate --strict "$p"; done
for f in .claude-plugin/marketplace.json .agents/plugins/marketplace.json registry/server.json plugins/*/mcp.json plugins/*/plugin.json plugins/*/.claude-plugin/plugin.json; do node -e "JSON.parse(require('fs').readFileSync('$f','utf8'))" || echo "BAD $f"; done
```

## Release
- Bump the version in `plugins/common-elements/.claude-plugin/plugin.json` and the Codex `plugin.json` beside it, add a `CHANGELOG.md` entry, merge to `main` (squash). Users with auto-update pick it up from `main`; there is no build or deploy.
- Registry updates (`registry/`) and directory submissions (`submissions/`) are public, accept terms for Common Elements Inc. and are outbound: Harry approves each one.

## Rules
- Statute skills quote and cite; never a compliance determination or legal advice.
- No secrets or reviewer credentials in this repo.
