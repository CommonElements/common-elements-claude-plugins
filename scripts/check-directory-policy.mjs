// Regression check for the December 2026 directory refusal. Anthropic makes the final decision.
// With no argument check the public package's tracked and prospective files. With a path, check
// every file in the supplied directory, including hidden files in an extracted release archive.
import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'plugins/common-elements');
const relative = file => path.relative(root, file).split(path.sep).join('/');
function inventory(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? inventory(file) : [file];
  });
}
const files = process.argv[2] ? inventory(root) : execFileSync(
  'git', ['-C', root, 'ls-files', '--cached', '--others', '--exclude-standard', '-z', '--', '.'],
  { encoding: 'utf8' },
).split('\0').filter(Boolean).map(file => path.join(root, file)).filter(existsSync);

const checks = [
  ['setup or shell instruction', /\b(?:install(?:ed|ing|ation|ations)?|download(?:s|ed|ing)?|npm|npx|pnpm|yarn|brew|pipx?|curl|wget|bash|zsh|powershell)\b|^```(?:sh|shell|console)\b/i],
  ['settings or automation instruction', /\.mcp\.json|\b(?:CLAUDE\.md|settings(?:\.local)?\.json|SessionStart)\b|--allowedTools|\$\{[^}]+\}|\$[A-Z_][A-Z0-9_]*|&#(?:\d+|x[\da-f]+);|\bwindow\.top\b/i],
  ['address outside a permitted link', /https?:\/\/|\bwww\.|\b[^\s@]+@[\w.-]+\.[a-z]{2,}|\b[\w-]+\.(?:org|com|net|dev|app|gov|edu|ai|io|co|cloud|xyz)\b/i],
];
const findings = [];
const metadata = '.claude-plugin/plugin.json';
for (const file of files) {
  const name = relative(file);
  if (!lstatSync(file).isFile() || ['plugin.json', 'mcp.json'].includes(name)) {
    findings.push(name + ': unexpected entry in the Claude package');
    continue;
  }
  if (name === 'assets/common-elements.png') continue;
  let body = readFileSync(file, 'utf8');
  if (body.includes('\0')) {
    findings.push(name + ': unexpected binary asset');
    continue;
  }
  if (name === metadata || name === '.mcp.json') {
    const data = JSON.parse(body);
    if (name === metadata) {
      for (const key of ['homepage', 'repository', 'documentationUrl', 'supportUrl', 'privacyPolicyUrl', 'termsOfServiceUrl']) {
        if (typeof data[key] === 'string' && /^https:\/\/[^\s]+$/.test(data[key])) delete data[key];
      }
    } else {
      for (const server of Object.values(data.mcpServers ?? {})) {
        if (server.type === 'http' && typeof server.url === 'string' && /^https:\/\/[^\s]+$/.test(server.url)) delete server.url;
      }
    }
    body = JSON.stringify(data, null, 2);
  }
  for (const [index, line] of body.split(/\r?\n/).entries()) {
    const prose = ['README.md', 'CHANGELOG.md', 'LICENSE'].includes(name)
      ? line.replace(/\[([^\]\n]+)\]\(https:\/\/[^\s()]+\)/g, '$1') : line;
    for (const [label, pattern] of checks) {
      if (pattern.test(prose)) findings.push(name + ':' + (index + 1) + ' ' + label);
    }
  }
}
if (!files.some(file => relative(file) === metadata) || !files.some(file => relative(file) === '.mcp.json')) {
  findings.push('Missing Claude manifest or hosted connector declaration');
}
if (findings.length) {
  console.error(findings.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Checked ' + files.length + ' package files against the reported directory findings.');
}
