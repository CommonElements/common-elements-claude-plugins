# Changelog

## 1.3.1 (2026-12-27)

- The change feed does not record management changes. Removed the claims that it does, and the change kinds the server does not have.
- Plan names are now Business and Business Plus. No changes to the connector URL or permissions.

## 1.3.0 (2026-12-17)

- Compare linked records, regional context, source dates and access across associations using the hosted server’s new source inventory. Older connections can still show the public record.
- Search by filed city, ZIP, registration number or property address. Flag ambiguous matches and distinguish inferred managers from confirmed relationships.
- Correct free nearby and change-feed availability. Distinguish filtered events from statewide totals. No changes to the connector URL or permissions.

## 1.2.0 (2026-12-14)

Pairs with Common Elements MCP server 1.2.0. No change to the server URL or consent scopes.

- Every skill description now leads with when to use it (the situations and words a user brings), so Claude picks the right skill more reliably. The safety rules that used to open the descriptions (no file access for scans, no guessed vendor lists, attribution of pasted change records) are unchanged and stay at the top of each skill body.
- README: the headline copy leads with association records, statutes and license checks; the small verified vendor directory is described plainly; the five server prompts and the free change-feed summary are listed.

## 1.1.3 (2026-12-10)

Updated the connection guidance and moved metadata for other clients into their own distribution. The five skills, connection status check, hosted service and consent scopes continue to work as before.

## 1.1.2 (2026-11-20)

Directory review fixes. No change to the MCP server URL, tools or permissions.

- `check-a-statute` quotes statute text and cites it, keeps any explanation within the quoted words, and no longer gives a plain-language reading that could add requirements. It tells the user in every answer that this is reference information, not legal advice, and that the association's attorney should confirm how it applies. Compliance-scan findings are reported as automated pointers to sections worth reading, never as a compliance determination. The note about Common Elements-written section summaries is removed (those summaries were withdrawn).
- The `check-a-statute` trigger description no longer promises "the statute that governs a question" or "what the law requires"; it describes finding and quoting statute text on a topic, quotes and pointers only.
- `run-an-rfp` quotes and cites a statute in an RFP scope and leaves its application to the association and its attorney.
- The README states the statute and compliance limits in their own section and lists the support page and security contact.
- The [support page](https://commonelements.com/contact) lists the support and security contacts.
- Removed `assets/common-elements-512.png` from the plugin folder. Nothing in the plugin read it, and the directory flagged it as an unread asset. The directory and OpenAI submission copies stay in `submissions/assets/`.

## 1.1.1 (2026-10-09)

- Accurate data-handling disclosures in the README: what the server receives, what is stored and retained, MCP App network requests, and revocation.
- Skills: data boundaries (no memory, chat history or uploaded files), connector-failure handling, explicit consent before a compliance scan.
- The status check reports the connection organization separately from the website's active organization.
- Bundled disconnected evaluation cases for ambiguity, draft-only RFPs, uploaded-file boundaries, an unavailable connector and observed versus effective change dates.

## 1.1.0 (2026-10-04)

- First public release: the hosted Common Elements MCP server with OAuth sign-in plus the `research-association`, `find-vendors`, `run-an-rfp`, `check-a-statute` and `track-association-changes` skills and the status command.
