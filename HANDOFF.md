# HANDOFF — common-elements-claude-plugins

Updated 2026-12-14.

## State
- `main`: plugin `common-elements` 1.1.3 (#4). Open PR: `release/common-elements-1.2.0` (skill descriptions lead with triggers, README copy). The `fix/claude-directory-1.1.3` branch has no unreleased content: its tree is identical to `main` (the 1.1.3 squash merge, #4, already carried its three commits), so it can be deleted.
- The hosted server it points at registers 79 tools and 5 prompts (server 1.2.0 after the CE release that carries it).
- `claude plugin validate .` and `--profile directory --strict` on each plugin pass.

## How to run checks / release
See `AGENTS.md`. No hosting; `main` is what users install.

## Open decisions for Harry
- Connector submission packet updated 2026-12-14 to the live tool list and the directory playbook: `submissions/anthropic-connectors-directory.md`. Not submitted. Needs: the CE server release with 1.2.0, a seeded reviewer account, and Harry's approval.
- Directory submissions in `submissions/` (Anthropic plugin and connectors directories, OpenAI, mcp.so, Smithery) are drafted and not submitted. Each is public and outbound, so Harry approves before any submission. See `submissions/README.md` for the gates (security.txt, privacy section, account tools flag, reviewer account).

## Known issues
- Vendor search returns few verified vendors (17 verified vendor organizations on 2026-12-14); listing copy leads with license checks instead.
- `match_association` ranking can put a fuzzy name above an exact one (submissions/README.md). Server 1.2.0 shows a match_score and merges duplicate filings.

## Next priorities
- Re-check the submission gates against the live CE site, then ask Harry to approve the first submission.
- Keep the plugin in step with CE MCP tool changes (MCP parity).
