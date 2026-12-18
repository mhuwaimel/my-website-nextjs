import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

const port = 3192;
const server = spawnSync("powershell", [
  "-NoProfile", "-Command",
  `$p = Start-Process -FilePath 'npm.cmd' -ArgumentList @('run','start','--','--hostname','127.0.0.1','--port','${port}') -PassThru -WindowStyle Hidden; try { Start-Sleep -Seconds 2; $result = @{}; foreach ($query in @('computer vision','STEP')) { $response = Invoke-WebRequest -Uri ('http://127.0.0.1:${port}/.well-known/search?q=' + [uri]::EscapeDataString($query)) -UseBasicParsing; $result[$query] = @{ status=$response.StatusCode; type=$response.Headers['Content-Type']; acceptQuery=$response.Headers['Accept-Query']; body=$response.Content } }; try { Invoke-WebRequest -Uri 'http://127.0.0.1:${port}/.well-known/search' -UseBasicParsing | Out-Null } catch { $missing=$_.Exception.Response; $reader=New-Object System.IO.StreamReader($missing.GetResponseStream()); $missingBody=$reader.ReadToEnd(); $result.missing = @{ status=[int]$missing.StatusCode; type=$missing.ContentType; body=$missingBody } }; $html = Invoke-WebRequest -Uri 'http://127.0.0.1:${port}/en' -UseBasicParsing; $result.html = @{ status=$html.StatusCode; body=$html.Content }; $markdown = Invoke-WebRequest -Uri 'http://127.0.0.1:${port}/en' -Headers @{Accept='text/markdown'} -UseBasicParsing; $result.markdown = @{ status=$markdown.StatusCode; body=$markdown.Content }; $result | ConvertTo-Json -Depth 5 -Compress } finally { Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue; Get-NetTCPConnection -LocalPort ${port} -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue } }`,
], { encoding: "utf8" });

assert.equal(server.status, 0, server.stderr);
const result = JSON.parse(server.stdout.trim().split("\n").at(-1));

for (const [query, expected] of [["computer vision", "Kashif"], ["STEP", "Sanad"]]) {
  const response = result[query];
  assert.equal(response.status, 200);
  assert.match(response.type, /^text\/markdown\b/);
  assert.equal(response.acceptQuery, "q");
  assert.match(response.body, new RegExp(`^# Search results for: "${query}"`));
  assert.match(response.body, new RegExp(expected, "i"));
}

assert.equal(result.missing.status, 400);
assert.match(result.missing.type, /^text\/plain\b/);
assert.equal(result.html.status, 200);
for (const name of ["endpoint", "instructions", "method", "documentation"]) {
  assert.match(result.html.body, new RegExp(`<meta name="agent:${name}"`));
}
assert.equal(result.markdown.status, 200);
assert.match(result.markdown.body, /agent:\n/);
assert.match(result.markdown.body, /endpoint: "https:\/\/mohamed\.sa\/.well-known\/search\?q=\{query\}"/);
