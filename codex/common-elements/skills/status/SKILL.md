---
name: status
description: Check your Common Elements connection, signed-in account and active organization
---

Call the Common Elements MCP tool `whoami` (free on every plan) and report the signed-in name, the connection organization, and how many organizations the user belongs to. Resolve `connection_org_id` against the returned memberships. If it is null, say "personal connection"; if the field is absent on an older server, say "connection organization unavailable" rather than inferring it from `active_org_id`. That older field is the website preference and can differ from the connector posting identity. Do not print email addresses or phone numbers.

If the connector is unavailable or authorization has expired, ask the user to reconnect Common Elements in Codex’s MCP settings. If account access is missing, ask them to select Account read access on the consent screen. This check requires only read access.
