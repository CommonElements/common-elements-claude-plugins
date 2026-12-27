# Anthropic Claude connectors directory

Submits the remote MCP server (`https://commonelements.com/api/mcp`) as a standalone connector on claude.ai, Claude Desktop, mobile and Cowork. Anthropic's rule: "If you have a remote MCP server, always submit it as an MCP connector, even when a plugin you're submitting already references it." The plugin's `.mcp.json` already points at the same URL, so people with both see one set of tools.

Updated 2026-12-14 against the live code (server 1.2.0, pending release) and the portfolio playbook `~/dev/portfolio/mcp-playbook/CLAUDE-DIRECTORY-PLAYBOOK.md`. Earlier versions of this file (65 tools, 2026-10-04) are in git history. **Prepared, not submitted.** Submitting accepts terms for Common Elements Inc.; Harry submits.

## Gates before submitting

| # | Gate | State on 2026-12-14 |
|---|---|---|
| 1 | CE release carrying server 1.2.0 (CE PRs #1566 guidance and citations, #1567 lazy auth, #1568 prompts and analytics) | Open PRs, not released |
| 2 | Every tool has `title`, `annotations.title`, `readOnlyHint`/`destructiveHint` set correctly; names 64 characters or fewer; no description tells Claude to call other tools | Done in 1.2.0, pinned by `register-tools.test.ts` |
| 3 | Statute and compliance results carry "reference text, not legal advice" (Policy 1A/1B) | Done in 1.2.0, in content and structuredContent |
| 4 | Seeded reviewer account (Policy 3D), see "Reviewer account plan" | Not created |
| 5 | Privacy policy covers the connector; `/.well-known/security.txt`; public docs at `/developers/mcp` | Re-check live before submitting |
| 6 | Account tools flag `mcp_account_access_enabled` released to everyone (else RFP prompts fail for reviewers) | Re-check in PostHog |
| 7 | Anthropic egress `160.79.104.0/21` not challenged by the Vercel firewall on `/api/mcp`, `/oauth/*`, `/.well-known/*` | Re-check |
| 8 | Run every tool once through a custom connector signed in as the reviewer, and once in MCP Inspector (`npx @modelcontextprotocol/inspector --cli https://commonelements.com/api/mcp --transport http --method tools/list`) | After gate 1 |

## Portal fields (claude.ai/directory/manage > Submit new > MCP connector)

**Connection**: `https://commonelements.com/api/mcp`. "Users connect to different URLs": off. Never change this URL after listing (moving it relabels every existing user's connector as custom).

**Server name** (100 max): `Common Elements`

**One-liner** (200 max, 175 used):
> Look up US HOA, condo and co-op association records with sources, quote the state statutes that govern them, check contractor and manager licenses, and run association RFPs.

**Description** (2,000 max; about 1,500 used). Leads with the job, then sources and freshness, then what needs an account, then honest limits. No pricing, no "best", no claim of partnership with Anthropic, no vendor-directory headline (only 17 verified vendor organizations on 2026-12-14).

> Common Elements is a database of US community associations (homeowners associations, condominiums and cooperatives) built from state registries and other public records, with the statutes that govern them and the licensing records of the people who serve them.
>
> Association records: find an association by name, city, address or location and read its record: type, location, units, registration status and registry document number, each with its Common Elements page, its source and the date it was last updated. With a Data plan, add the management company and every public source that names it, the board and officers on public record (names and titles only), building-safety filings and county-level FEMA hazard risk.
>
> Statutes: full-text search of community association statutes by state, with citations, the full text of any section, the official source and the effective date where held. Results are reference text, not legal advice.
>
> Licenses: search state licensing-board records for community association managers, contractors and engineers, and see whether a license is current or past its expiry date.
>
> Change feed: board turnovers, president and officer changes and registration status changes observed across associations, by state and county.
>
> Your account (optional): read or act on your Common Elements RFPs, forum threads and messages, only within the access you grant at sign-in. Anything that publishes, sends or awards shows a preview and needs your confirmation.
>
> Records come from public filings and can be out of date or incomplete; when nothing is on file, the connector says so rather than implying nothing exists. Personal email, phone and mailing addresses of individuals are never returned. Common Elements complements the management and accounting software associations already use.

**Categories** (1 to 5, pick the closest the form offers): Real estate; Legal and compliance; Data and research; Business and productivity.

**Documentation URL**: `https://commonelements.com/developers/mcp`. **Privacy policy**: `https://commonelements.com/privacy`. **Support contact**: `https://commonelements.com/contact` (hello@commonelements.com; security reports to security@commonelements.com).

**Icon**: upload `submissions/assets/common-elements-512.png`.

**Slug**: `common-elements` (permanent once published). Listing URL becomes `https://claude.ai/directory/connectors/common-elements`; after listing, point the "Add to Claude" button on `/developers/mcp` at it.

**Use cases**
- Primary: due diligence on a specific association; finding and quoting the statute on a topic; checking a contractor's or manager's license; drafting and running RFPs for association projects; following board and officer changes in a county.
- Prerequisites: none for public lookups once lazy auth is on (see Authentication); a free Common Elements account for license checks and account tools; a Data plan (Business or higher) for management and officers, Business Plus for building safety and hazard risk.
- Reads, writes or both: **Both**. Writes are a separate tier, listed only when the user grants write access on the consent screen.

**Company**: Common Elements Inc., `https://commonelements.com`, primary review contact Harry Schoeller (the email he wants review updates at).

**Authentication**: OAuth with CIMD (DCR also works; PKCE S256; refresh tokens with rotation). Requirement:
- If `MCP_ANONYMOUS_API_KEY` is set at release (lazy auth on): **Required when the server asks**. Public lookups answer without sign-in; protected tools return 401 with a scoped `WWW-Authenticate`.
- If it is not set: **Always**.

**Data handling**: API is **your own** (first-party Common Elements data built from public records, plus the user's own account). Personal health data: **No**. Sponsored content: **No**. Vendor results are ordered by review rating then name, never by payment (pinned by `record-shape.test.ts`).

**Allowed link URIs** (optional): `https://commonelements.com`.

**Compliance**: seven acknowledgments (directory guidelines, first-party API use, no financial transactions, no AI media generation, prompt injection, no conversation-data collection, public documentation). Each commits Common Elements Inc.; Harry reviews and ticks them.

## Tool list (79 tools, 5 prompts, server 1.2.0)

Annotations from `apps/web/app/api/[transport]/_lib/tool-meta.ts`; the portal groups tools by annotation.

- **Public read-only, no sign-in when lazy auth is on (10):** `search`, `fetch`, `search_associations`, `match_association`, `get_association`, `search_statutes`, `get_statute_section`, `list_statutes_by_state`, `get_field_coverage`, `get_changes_summary`
- **Data read-only, sign-in and plan depth (24):** `find_associations_near`, `get_association_officers`, `get_association_management`, `get_association_risk`, `get_association_building_safety`, `list_association_vendors`, `list_manager_associations`, `verify_license`, `search_professionals`, `get_professional`, `scan_compliance`, `search_vendors`, `get_vendor`, `get_vendor_reviews`, `get_state_summary`, `search_changes`, `screen_associations`, `find_associations_in_area`, `find_association_at`, `match_addresses`, `list_my_lists`, `get_list_items`, `list_my_views`, `run_saved_view`
- **Data writes on the user's own lists and views (4):** `create_list`, `save_view` and `export_view` (additive, `destructiveHint: false`); `add_to_list` (`destructiveHint: true`: tags replace existing tags)
- **Account read-only, listed only with a read grant (18):** `whoami`, `list_my_orgs`, `get_active_context`, `list_relationships`, `list_relationship_invitations`, `get_my_profile`, `get_notification_prefs`, `list_notifications`, `list_forum_categories`, `list_forum_threads`, `get_forum_thread`, `list_rfp_categories`, `list_my_rfps`, `get_rfp`, `list_rfp_proposals`, `list_my_proposals`, `list_conversations`, `get_conversation`
- **Account writes, listed only with a write grant (23):**
  - Additive (`destructiveHint: false`): `create_rfp` (private draft), `create_proposal_draft`, `follow_association`
  - Destructive (`destructiveHint: true`): `set_active_context`, `update_my_profile`, `update_notification_prefs`, `mark_notification_read`, `mark_all_notifications_read`, `unfollow_association`, `update_rfp`, `update_proposal`, `start_conversation`, `decline_relationship_invitation`
  - Destructive and confirm-gated (preview plus `confirmation_token`): `publish_rfp`, `award_rfp`, `cancel_rfp`, `submit_proposal`, `withdraw_proposal`, `send_message`, `create_forum_thread`, `reply_to_forum_thread`, `invite_relationship`, `accept_relationship_invitation`
- **Prompts (5):** `association_due_diligence`, `find_associations_in_territory`, `check_a_statute`, `find_vendors`, `what_changed_in_my_county`
- **MCP Apps (3):** nearby map (`find_associations_near`), hazard scorecard (`get_association_risk`), compliance findings (`scan_compliance`)

## Demo prompts (Policy 3E: at least three that work)

Re-run each as the reviewer account after the 1.2.0 release and before submitting; record the date here.

1. "Find SUNSET CHATEAU CONDO ASSN in Pinellas County, Florida and summarize its public record with sources." (`match_association` with county, then `get_association`.) Verified in the 2026-12-14 audit: correct top hit. 1.2.0 adds match_score, provenance and no internal columns.
2. "What does Florida condominium law say about reserves? Quote the section and cite it." (`search_statutes` "reserves" FL, then `get_statute_section`.) **Fails on today's server** (0 rows: the state filter ran after a cross-state limit). Fixed in 1.2.0; in production data `statute_search_by_jurisdiction('FL','reserves')` returns 718.112 first (checked 2026-12-14).
3. "Is ACME Roofing & Sheet Metal Company's Florida license current?" (`search_professionals`.) Verified live 2026-12-14: license ZA623, current, expires 2027-11-30.
4. "Draft an RFP to replace our clubhouse roof, but don't publish it." (`get_active_context`, `list_rfp_categories`, `create_rfp`.) Needs the reviewer's account write grant.
5. "What changed among condo associations in Miami-Dade County this quarter?" (`get_changes_summary`, `search_changes`.) Coverage depends on refreshed sources; confirm rows exist for the reviewer before listing it, else use Pinellas or Palm Beach.

Do not use a vendor-search prompt as a headline demo while the verified vendor directory is thin (gap #12).

## Reviewer account plan (do not put credentials in this repo or the portal fields)

- A dedicated Common Elements user, password sign-in, no MFA, no magic link, email on a Common Elements-controlled mailbox (for example reviewer+anthropic@commonelements.com).
- Member of a sample association organization (not a real customer) with: a Business Plus Data plan (complimentary, staff-granted), one draft RFP in `roofing`, one forum thread, one conversation with a second sample user, and a follow on Sunset Chateau.
- Consent at sign-in: "Custom", Read and Write for Account, Forum, RFPs and Messages, Association directory ticked, so every tool can be exercised.
- Reviewer setup text for the portal:
  > Connect `https://commonelements.com/api/mcp` and sign in with the reviewer credentials we send by email. On the consent screen choose Custom, then Read and Write for each area, and keep Association directory ticked. The account belongs to a sample association on a Business Plus Data plan with a draft RFP and a forum thread. Writes that publish or send return a preview and a confirmation token first. Docs: https://commonelements.com/developers/mcp.
- Credentials go to the reviewer by email when Anthropic asks, from the password manager.

## Review risks

- **Health badge with lazy auth.** Auth rejections count as request errors (Healthy is 2% or less). Each protected call before sign-in is one 401. Watch the badge for two weeks after enabling; see CE `docs/MCP_LAZY_AUTH.md`.
- **Tool count.** 79 tools is large next to focused 10 to 30 tool connectors. Account tools are hidden unless granted, so a lookup-only user sees 38.
- **Legal high-risk use.** Statute tools quote text and say "reference text, not legal advice"; compliance scans carry no grade. Keep it that way in any listing copy.
- **Plan limits.** Plan-gated tools on a free account name the plan that unlocks them and link the plans page; no checkout links in results.
