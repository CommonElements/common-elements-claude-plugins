# HANDOFF — common-elements-claude-plugins

Updated 2026-12-02 (portfolio button-up).

## State of main
- Clean; plugin `common-elements` 1.1.2 (directory review fixes, #2). `claude plugin validate .` and `--strict` on each plugin pass.
- No open PRs, no worktrees.

## How to run checks / release
See `AGENTS.md`. No hosting; `main` is what users install.

## Open decisions for Harry
- Directory submissions in `submissions/` (Anthropic plugin and connectors directories, OpenAI, mcp.so, Smithery) are drafted and not submitted. Each is public and outbound, so Harry approves before any submission. See `submissions/README.md` for the gates (security.txt, privacy section, account tools flag, reviewer account).

## Known issues
- Vendor search returns few verified vendors; copy avoids advertising a vendor directory.
- `match_association` ranking can put a fuzzy name above an exact one (submissions/README.md).

## Next priorities
- Re-check the submission gates against the live CE site, then ask Harry to approve the first submission.
- Keep the plugin in step with CE MCP tool changes (MCP parity).
