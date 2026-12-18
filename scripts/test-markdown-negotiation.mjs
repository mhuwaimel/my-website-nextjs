import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

const port = 3191;
const server = spawnSync("powershell", [
  "-NoProfile", "-Command",
  `$p = Start-Process -FilePath 'npm.cmd' -ArgumentList @('run','start','--','--hostname','127.0.0.1','--port','${port}') -PassThru -WindowStyle Hidden; try { Start-Sleep -Seconds 2; $md = Invoke-WebRequest -Uri 'http://127.0.0.1:${port}/en' -Headers @{Accept='text/markdown'} -UseBasicParsing; $html = Invoke-WebRequest -Uri 'http://127.0.0.1:${port}/en' -UseBasicParsing; @{ markdownStatus=$md.StatusCode; markdownType=$md.Headers['Content-Type']; tokens=$md.Headers['x-markdown-tokens']; markdownVary=$md.Headers['Vary']; markdownBody=$md.Content; htmlStatus=$html.StatusCode; htmlType=$html.Headers['Content-Type']; htmlVary=$html.Headers['Vary'] } | ConvertTo-Json -Compress } finally { Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue; Get-NetTCPConnection -LocalPort ${port} -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue } }`,
], { encoding: "utf8" });

assert.equal(server.status, 0, server.stderr);
const result = JSON.parse(server.stdout.trim().split("\n").at(-1));
assert.equal(result.markdownStatus, 200);
assert.match(result.markdownType, /^text\/markdown\b/);
assert.match(result.tokens, /^\d+$/);
assert.match(result.markdownVary, /accept/i);
assert.match(result.markdownBody, /^---\n[\s\S]*# /);
assert.equal(result.htmlStatus, 200);
assert.match(result.htmlType, /^text\/html\b/);
assert.match(result.htmlVary, /accept/i);
