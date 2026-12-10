"""Check the checked-in Codex bundle, or refresh its shared files with --write."""
import argparse
import json
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--write", action="store_true")
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
claude = root / "plugins/common-elements"
codex = root / "codex/common-elements"


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def codex_text(path):
    text = path.read_text(encoding="utf-8")
    return text.replace("Claude’s connector settings", "Codex’s MCP settings").replace("Claude", "Codex")


manifest = read_json(codex / "plugin.json")
claude_manifest = read_json(claude / ".claude-plugin/plugin.json")
for field in ("name", "version"):
    if manifest[field] != claude_manifest[field]:
        raise SystemExit(f"Plugin manifests disagree on {field}")

marketplace = read_json(root / ".agents/plugins/marketplace.json")
listing = next(p for p in marketplace["plugins"] if p["name"] == manifest["name"])
if listing["source"] != {"source": "local", "path": "./codex/common-elements"}:
    raise SystemExit("Incorrect Codex marketplace source")
servers = read_json(codex / "mcp.json")["mcpServers"]
claude_servers = read_json(claude / ".mcp.json")["mcpServers"]
if servers != {k: {"type": "streamable-http", "url": v["url"]} for k, v in claude_servers.items()}:
    raise SystemExit("Codex MCP servers must match the Claude service URLs")

files = {Path("LICENSE"): (root / "LICENSE").read_bytes()}
icon = claude_manifest["icon"]
if manifest["extensions"]["com.openai"]["interface"]["logo"] != icon:
    raise SystemExit("Codex logo must match the Claude icon path")
files[Path(icon)] = (claude / icon).read_bytes()
for path in sorted((claude / "skills").rglob("*")):
    if path.is_symlink():
        raise SystemExit(f"Expected a regular bundled path: {path}")
    if path.is_file():
        files[path.relative_to(claude)] = codex_text(path).encode() if path.suffix == ".md" else path.read_bytes()

# Codex discovers skills. Translate the Claude command's front matter so status
# appears alongside the research skills in the installed Codex plugin.
status = codex_text(claude / "commands/status.md")
if not status.startswith("---\n") or Path("skills/status/SKILL.md") in files:
    raise SystemExit("Review status skill conversion after the command layout change")
files[Path("skills/status/SKILL.md")] = status.replace("---\n", "---\nname: status\n", 1).encode()

allowed = set(files) | {Path("plugin.json"), Path("mcp.json")}
for path in codex.rglob("*"):
    if path.is_symlink() or (path.is_file() and path.relative_to(codex) not in allowed):
        raise SystemExit(f"Unexpected Codex package entry: {path.relative_to(codex)}")
for rel, content in files.items():
    dest = codex / rel
    if dest.is_file() and dest.read_bytes() == content:
        continue
    if not args.write:
        raise SystemExit(f"Stale or missing {rel}. Run python3 scripts/sync-codex.py --write")
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(content)
print(f"Common Elements {manifest['version']}: {len(allowed)} Codex package files verified.")
