# Anthropic Claude connectors directory

Submits the remote MCP server (`https://commonelements.com/api/mcp`) as a standalone connector on claude.ai, Claude Desktop, mobile and Cowork. Anthropic's rule: "If you have a remote MCP server, always submit it as an MCP connector, even when a plugin you're submitting already references it." The plugin's `.mcp.json` (plugin 1.2.0) already points at the same URL, so people with both see one set of tools.

Updated 2026-12-14 (final for Harry's approval): demo prompts re-run against the live server, listing copy fitted to the playbook limits, reviewer account plan made concrete. Earlier versions of this file are in git history. **Prepared, not submitted.** Submitting accepts terms for Common Elements Inc.; Harry submits. Rules followed: `~/dev/portfolio/mcp-playbook/CLAUDE-DIRECTORY-PLAYBOOK.md` sections (a), (f), (g).

## Gates before submitting

| # | Gate | State on 2026-12-14 |
|---|---|---|
| 1 | Server 1.2.0 live (guidance and citations, lazy auth, prompts) | Live: unauthenticated `tools/list` answers (56 tools signed out) and `prompts/list` returns the 5 prompts; public lookups answer without sign-in |
| 2 | Every tool has `title` and `readOnlyHint`/`destructiveHint`; names 64 characters or fewer; no description tells Claude to call other tools | Done in 1.2.0, pinned by `register-tools.test.ts` |
| 3 | Statute and compliance results carry "reference text, not legal advice" (Policy 1A/1B) | Verified live 2026-12-14 on `search_statutes`, `get_statute_section`, `scan_compliance` |
| 4 | Seeded reviewer account (Policy 3D) | Seed script ready, account not created (see "Reviewer account") |
| 5 | Privacy policy, docs and contact pages reachable by Anthropic's checks | **Open.** On 2026-12-14 `/developers/mcp`, `/privacy`, `/contact` and `/logos/` return **429** to a non-browser client (Vercel firewall challenge). `security.txt` returns 200. Fix the firewall rule before submitting |
| 6 | Account tools flag `mcp_account_access_enabled` on for everyone (else the RFP test fails for reviewers) | Re-check in PostHog |
| 7 | Anthropic egress `160.79.104.0/21` not challenged on `/api/mcp`, `/oauth/*`, `/.well-known/*` | Re-check (same firewall rule as gate 5) |
| 8 | Every tool run once through a custom connector signed in as the reviewer, and once in MCP Inspector (`npx @modelcontextprotocol/inspector --cli https://commonelements.com/api/mcp --transport http --method tools/list`) | After gate 4 |

## Portal fields (claude.ai/directory/manage > Submit new > MCP connector)

**Connection**: `https://commonelements.com/api/mcp`. "Users connect to different URLs": off. Never change this URL after listing (moving it relabels every existing user's connector as custom).

**Server name** (100 max): `Common Elements`

**One-liner** (200 max, 191 used):
> Research any US HOA, condo or co-op from public records: management, building safety, hazard risk and board changes, with the state statutes quoted and cited, license checks and private RFPs.

**Description** (2,000 max, 1,967 used). Leads with what is unique and the outcomes a Data plan unlocks; no prices and no promotional claims (Policy 4C); no claim of partnership with Anthropic; no vendor-directory headline (the verified vendor directory is still thin).

> Common Elements links each US community association (homeowners association, condominium or cooperative) to the public records about it, the statutes that govern it and the licensed people who serve it, so one question gets a sourced answer instead of a search across state registries, county rolls and licensing boards.
>
> What a Data plan unlocks: the management company on record with every public source that names it; the board and officers on public record (names and titles only); building-safety filings such as Florida SIRS, milestone recertifications and elevator certificates; county-level FEMA hazard risk; and the change feed of board turnovers, president changes and management-company moves by state and county. Each result names its source and, where held, its date.
>
> Without signing in: find an association by name or city and read its public-record basics (type, location, units, registration status, registry document number), search community association statutes by state and read any section's full text with its citation and official source, and see counts of recent changes.
>
> With a free account: verify a community association manager's or contractor's license, including whether a "current" license is past its expiry date; resolve a property address to its association; scan clause text you supply against a state's statutes for provisions worth reading; and keep saved lists.
>
> Your account (optional): draft requests for proposals for your association and review the proposals that come in, and read your forum threads and messages, only within the access you grant at sign-in. Anything that publishes, sends or awards shows a preview and needs your confirmation.
>
> Statute text and compliance scans are reference information, not legal advice. Records come from public filings and can be out of date or incomplete; when nothing is on file, the connector says so. Personal email, phone and mailing addresses of individuals are never returned.

**Categories** (1 to 5, pick the closest the form offers): Real estate; Legal and compliance; Data and research; Business and productivity.

**Documentation URL**: `https://commonelements.com/developers/mcp`. **Privacy policy**: `https://commonelements.com/privacy`. **Support contact**: `https://commonelements.com/contact` (hello@commonelements.com; security reports to security@commonelements.com, published in `/.well-known/security.txt`). All three must answer 200 to a plain client first (gate 5).

**Icon plan**: upload `submissions/assets/common-elements-512.png` (512 x 512 PNG, the rounded brand mark, navy `#0A2240`). Do not point the portal at `https://commonelements.com/logos/icon-mark-rounded.svg`: SVG icons are stripped and that path returns 429 today. Later, for MCP Apps (Verified only), add an inline 64 to 128 px PNG `serverInfo` icon under 10 KB (playbook P1).

**Slug**: `common-elements` (permanent once published). Listing URL becomes `https://claude.ai/directory/connectors/common-elements`; after listing, point the "Add to Claude" button on `/developers/mcp` at it.

**Use cases**
- Primary: due diligence on a specific association; finding and quoting the statute on a topic; checking a manager's or contractor's license; drafting RFPs for association projects; following board and management changes in a county.
- Prerequisites: none for public lookups (lazy auth is on); a free Common Elements account for license checks, address lookup, compliance scans, lists and account tools; a Data plan (Builder or higher) for management and officers, Growth for building safety and hazard risk.
- Reads, writes or both: **Both**. Write tools are listed only when the user grants write access on the consent screen.

**Company**: Common Elements Inc., `https://commonelements.com`, primary review contact Harry Schoeller (the email he wants review updates at).

**Authentication**: OAuth with CIMD (DCR also works; PKCE S256; refresh tokens with rotation). Requirement: **Required when the server asks** (lazy auth is live: public lookups answer without sign-in; protected tools return 401 with a scoped `WWW-Authenticate`).

**Data handling**: API is **your own** (first-party Common Elements data built from public records, plus the user's own account). Personal health data: **No**. Sponsored content: **No**. Vendor results are ordered by review rating then name, never by payment (pinned by `record-shape.test.ts`).

**Allowed link URIs** (optional): `https://commonelements.com`.

**Compliance**: seven acknowledgments (directory guidelines, first-party API use, no financial transactions, no AI media generation, prompt injection, no conversation-data collection, public documentation). Each commits Common Elements Inc.; Harry reviews and ticks them.

## Tool list (79 tools signed in with every grant; 56 listed signed out; 5 prompts)

Annotations from `apps/web/app/api/[transport]/_lib/tool-meta.ts`; the portal groups tools by annotation.

- **Answer without sign-in (verified live 2026-12-14):** `search`, `fetch`, `search_associations`, `match_association`, `get_association`, `search_statutes`, `get_statute_section`, `list_statutes_by_state`, `get_field_coverage`, `get_changes_summary`
- **Data read-only, sign-in and plan depth (24):** `find_associations_near`, `get_association_officers`, `get_association_management`, `get_association_risk`, `get_association_building_safety`, `list_association_vendors`, `list_manager_associations`, `verify_license`, `search_professionals`, `get_professional`, `scan_compliance`, `search_vendors`, `get_vendor`, `get_vendor_reviews`, `get_state_summary`, `search_changes`, `screen_associations`, `find_associations_in_area`, `find_association_at`, `match_addresses`, `list_my_lists`, `get_list_items`, `list_my_views`, `run_saved_view`
- **Data writes on the user's own lists and views (4):** `create_list`, `save_view` and `export_view` (additive, `destructiveHint: false`); `add_to_list` (`destructiveHint: true`: tags replace existing tags)
- **Account read-only, listed only with a read grant (18):** `whoami`, `list_my_orgs`, `get_active_context`, `list_relationships`, `list_relationship_invitations`, `get_my_profile`, `get_notification_prefs`, `list_notifications`, `list_forum_categories`, `list_forum_threads`, `get_forum_thread`, `list_rfp_categories`, `list_my_rfps`, `get_rfp`, `list_rfp_proposals`, `list_my_proposals`, `list_conversations`, `get_conversation`
- **Account writes, listed only with a write grant (23):**
  - Additive (`destructiveHint: false`): `create_rfp` (private draft), `create_proposal_draft`, `follow_association`
  - Destructive (`destructiveHint: true`): `set_active_context`, `update_my_profile`, `update_notification_prefs`, `mark_notification_read`, `mark_all_notifications_read`, `unfollow_association`, `update_rfp`, `update_proposal`, `start_conversation`, `decline_relationship_invitation`
  - Destructive and confirm-gated (preview plus `confirmation_token`): `publish_rfp`, `award_rfp`, `cancel_rfp`, `submit_proposal`, `withdraw_proposal`, `send_message`, `create_forum_thread`, `reply_to_forum_thread`, `invite_relationship`, `accept_relationship_invitation`
- **Prompts (5):** `association_due_diligence`, `find_associations_in_territory`, `check_a_statute`, `find_vendors`, `what_changed_in_my_county`
- **MCP Apps (3):** nearby map (`find_associations_near`), hazard scorecard (`get_association_risk`), compliance findings (`scan_compliance`)

## Demo prompts (Policy 3E), each run against the live server on 2026-12-14

Public tools were called with unauthenticated JSON-RPC to `/api/mcp`; sign-in tools through a signed-in connector (read-only calls). Re-run all four as the reviewer account before submitting.

1. **"Give me a due-diligence brief on Sunset Chateau Condo Association in Pinellas County, Florida: who manages it, its building-safety record and its hazard risk, with sources."** `match_association` (top hit `9b0e5bea-…`, signed out), `get_association` (75 units, Treasure Island, Approved/Recorded, doc PR1S016987), `get_association_management` (LEDGERLY.COM LLC, FL DBPR condo registry), `get_association_building_safety` (2 hydraulic elevator certificates expiring 2026-08-01, last passed inspection 2021-09-24; built 1974; no SIRS on file), `get_association_risk` (FEMA NRI, Pinellas: composite 98.2, "Relatively High"). Needs the reviewer's Growth plan.
2. **"What does Florida law require for milestone structural inspections of condo buildings? Quote the statute and cite it."** `search_statutes` (FL, "milestone inspection": 10 sections, first "Mandatory structural inspections for condominium and cooperative buildings"), then `get_statute_section`: Fla. Stat. § 553.899, full text with the leg.state.fl.us source and the not-legal-advice line. Works signed out.
3. **"Is FirstService Residential's Florida community association management license current?"** `verify_license` (FL, name): CAB2893, Community Association Management Firm, status current, expires 2027-09-30, `is_expired: false`, FL DBPR CAM. Needs sign-in (free).
4. **"Check this bylaws clause against Florida law and tell me which statutes to read: 'The board may meet at any time without notice to unit owners. Reserves for roof replacement may be waived by a majority vote of the board without a vote of the owners. Official records will be provided to owners upon written request within 60 days.'"** `scan_compliance` (FL, bylaws): 2 findings of 17 applicable rules, Fla. Stat. § 718.112(2)(f) (budgets, reserves, SIRS) and § 720.303 (records), with the disclaimer. Needs sign-in (free).

Replaced on 2026-12-14: "management company changed this quarter" (`search_changes` returned 0 rows for FL since 2026-09-15; signed-out `get_changes_summary` for FL shows 18 events), and the RFP-drafting prompt (a write: it stays a reviewer test case, and the seeded draft already shows it). The ACME Roofing prompt used `search_professionals`, which now needs sign-in; prompt 3 covers licenses.

Optional reviewer test case (write, reviewer account only): "Draft an RFP to replace our clubhouse roof, but don't publish it." (`list_my_orgs`, `list_rfp_categories` → `roofing`, `create_rfp`.)

## Reviewer account (Policy 3D). Never put credentials in this repo or the portal fields

Database seed: workspace `docs/2026-12-14-claude-directory/ce-reviewer-seed.sql` (kept out of this public repo). Harry's steps:

1. Create the user `directory-review@commonelements.com` (a mailbox Harry controls) with a long random password from the password manager. Password sign-in, no MFA, no magic link. Not a platform admin, not a demo user.
2. Run the seed with `-v reviewer_email=directory-review@commonelements.com`. It adds board-president membership in the non-public sample association "Cypress Lakes Villas Association" (an existing demo record hidden from the public directory); a Growth Data comp on it through the existing comp mechanism (6 months, no Stripe); a follow on Sunset Chateau; a saved list "Pinellas condos to review" with 3 associations; and a private draft RFP "Clubhouse roof replacement" (roofing). Statutes are shared reference data and need no seed. Its last query must show tier `growth`, 1 follow, 1 list, 1 draft RFP and the sample org still non-public.
3. Connect as that user with a **personal** connection (the Growth comp reaches personal keys through membership). Consent: Custom, Read and Write for each area, Association directory ticked. Run the four demo prompts.
4. Reviewer setup text for the portal:
   > Connect `https://commonelements.com/api/mcp`. Public lookups (association search, statutes) work before sign-in. Sign in with the reviewer credentials we send by email; on the consent screen choose Custom, Read and Write for each area, and keep Association directory ticked. The account is a board member of a sample association on a Growth Data plan, with a followed association, a saved list and a draft RFP. Writes that publish or send return a preview and a confirmation token first. Docs: https://commonelements.com/developers/mcp.
5. Credentials go to the reviewer by email when Anthropic asks, from the password manager.

## Review risks

- **Firewall 429s** on the docs, privacy and contact pages to non-browser clients (gate 5). A privacy page a checker can't read risks immediate rejection.
- **Health badge with lazy auth.** Auth rejections count as request errors (Healthy is 2% or less). Signed out, `verify_license`, `find_association_at`, `get_state_summary` and `scan_compliance` are listed but answer 401, so Claude may try them first. Watch the badge for two weeks; see CE `docs/MCP_LAZY_AUTH.md`.
- **Response size (Policy 5B).** `get_association_building_safety` returns one row per parcel (76 near-identical building rows for Sunset Chateau). Consider collapsing identical rows before Verified review.
- **Quota copy mismatch.** Org-scoped connector keys on Free cap at 100 requests, but the quota message says "(250 requests)" (`PLAN_MONTHLY_REQUESTS.free`). Align before reviewers see it.
- **Tool count.** 79 tools is large next to focused 10 to 30 tool connectors. Account tools are hidden unless granted.
- **Legal high-risk use.** Statute tools quote text and say "reference text, not legal advice"; compliance scans carry no grade. Keep it that way in any listing copy.
