# Common Elements for Claude

[Common Elements](https://commonelements.com) is the information network for community associations. This plugin brings it into Claude chat, Cowork and Claude Code: HOA, condo and co-op association records with their source and as-of date, state statutes with citations, contractor and manager license checks, the RFP Hub, and the change feed of board and officer changes.

The plugin bundles the hosted Common Elements MCP server with OAuth sign-in and adds:

| Skill / command | What it does |
|---|---|
| `research-association` | Resolve a name, location, registration number or property address and summarize management company, board on record, vendors, building safety, hazard risk |
| `compare-association-records` | Check which filings, permits and documents are linked, when they were dated, which counts are incomplete and what this connection can read |
| `find-vendors` | Find and vet contractors from state licensing-board records, check a license, list an association's vendors on record, and read verified Common Elements vendor profiles and reviews where they exist |
| `run-an-rfp` | Draft an RFP, publish it after you approve the preview, and review proposals as they arrive |
| `check-a-statute` | Find and quote the statute text with its citation, or run an automated scan of clause text you supply that points to statute sections worth reading. Reference information, not legal advice |
| `track-association-changes` | Find board, president, officer and registration status changes, by state, county and date (management changes are not recorded) |
| Connection status | Show the signed-in account and active organization |

## Prompts

The server also offers workflow prompts for association research, record comparisons, territory searches, statute checks, vendor searches and county changes. In Claude Code they appear as `/common-elements:` commands.

## Your connection

Sign in with your Common Elements account through Claude’s connector settings. Choose the access needed for your task on the consent screen. You can revoke access in Common Elements under **Settings → Connected apps**. Ask for your connection status to see which organization the connector will use.

## Plans

A free account works. Statutes, compliance scans, license checks, vendors, reviews, change-feed summaries and the RFP Hub work on every plan. Free access to association records returns public-record basics for up to 5 rows, and the change feed returns fewer rows over a shorter window. Nearby search includes the five nearest on Free. Management, officers, vendors on record and the detailed source inventory need Business or higher. Building safety and hazard details need Business Plus or higher. [Data plans and limits](https://commonelements.com/developers/mcp).

## Data and privacy

- Common Elements never returns personal email, phone or mailing address for an individual (board members, officers, licensees, attorneys) through this server. Officer and board data is names and titles from public records only.
- Vendor reviews do not show reviewer identity.
- Compliance scans analyze only text explicitly supplied for that purpose. Submitted scan text is discarded; the service retains usage metadata, including finding counts. The plugin does not retrieve Claude memory, chat history, conversation summaries or uploaded files.
- The server receives the arguments needed for each requested tool call, not the whole conversation. Account content you ask it to save, such as RFP drafts, is stored in Common Elements. Lookup logs may include search terms or addresses. Usage records and action logs are retained while your account is open; account deletion removes their link to your name or email.
- Skills call only the declared Common Elements connector. The service's infrastructure and analytics providers are disclosed in the privacy policy; tool analytics exclude tool arguments. Interactive maps load Leaflet from UNPKG and basemap tiles from Esri. Those providers receive ordinary network request information.
- Account tools act as you and only within what you granted. Anything that publishes, sends or commits (publishing an RFP, sending a message, awarding) shows a preview first and needs your confirmation.
- [Privacy policy](https://commonelements.com/privacy) and [terms of service](https://commonelements.com/terms).

## Statutes are reference information, not legal advice

The statute tools return statute text and citations from Common Elements' copy of each state's code, which can lag the latest legislative session. The `check-a-statute` skill quotes that text and cites it; it does not tell you whether your association complies or what you must do. Compliance scans are automated pointers to sections worth reading, not a legal determination. Have the association's attorney confirm how the law applies before anyone relies on it.

Common Elements complements the management and accounting software associations already use; it does not replace it.

## Try it

- "Find SUNSET CHATEAU CONDO ASSN in Pinellas County, Florida and summarize its public record."
- "Which filings are linked to SUNSET CHATEAU CONDO ASSN in Pinellas County, Florida? Show county records separately."
- "Find the Florida statute on condominium reserves and quote the relevant section with its citation."
- "Check whether ACME Roofing & Sheet Metal Company holds a current Florida license."
- "Draft an RFP for replacing our clubhouse roof. Keep it private and do not publish it."
- "Which Florida condo associations had a board president change observed this quarter?"

The nearby map, hazard scorecard and compliance findings list render interactively on hosts that support MCP Apps. Other hosts receive text and structured results. County-level hazard data is not a property inspection; missing filings do not establish compliance.

## Troubleshooting and permissions

- **Not connected / expired sign-in:** reconnect through the connector settings in Claude.
- **Missing permission:** grant only the area needed for your task. Read access does not include write access. The user must be entitled to the organization and record in Common Elements; reconnecting cannot bypass those permissions.
- **Wrong organization:** ask Claude to show your current Common Elements organization before requesting a change. Changing it is an account write.
- **Plan limit or quota:** the result identifies the restriction. Narrow the request or wait for the stated reset; do not repeatedly retry or represent restricted data as an empty dataset.
- **Empty records:** coverage varies. An empty result means nothing on file in Common Elements, not that a vendor, risk or legal obligation does not exist. The result says what to try next. The verified vendor directory is still small; license records cover far more contractors.
- **Publishing or sending:** review the server's preview before approving. An expired confirmation needs a new preview. If a write times out, inspect the saved record before retrying to avoid duplicates.

[Contact Common Elements support](https://commonelements.com/contact) or [report a security issue](https://commonelements.com/.well-known/security.txt).

## Changes

See [CHANGELOG.md](CHANGELOG.md).
