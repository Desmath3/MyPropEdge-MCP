import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const connector = path.join(root, 'bin', 'mypropedge-mcp.js');

function startUpstream(handler) {
  return new Promise((resolve) => {
    const server = http.createServer(handler);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      try { resolve(JSON.parse(body)); } catch (error) { reject(error); }
    });
    req.on('error', reject);
  });
}

async function runConnector(input, env) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [connector], {
      env: { ...process.env, ...env },
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.on('error', reject);
    child.on('close', (code) => resolve({ code, stdout, stderr }));
    child.stdin.end(input);
  });
}

test('forwards MCP JSON-RPC messages to the configured remote endpoint', async () => {
  const seen = [];
  const upstream = await startUpstream(async (req, res) => {
    const body = await readJsonBody(req);
    seen.push({
      authorization: req.headers.authorization,
      body,
    });
    if (!Object.prototype.hasOwnProperty.call(body, 'id')) {
      res.writeHead(202).end();
      return;
    }
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ jsonrpc: '2.0', id: body.id, result: { ok: true, method: body.method } }));
  });

  const port = upstream.address().port;
  const input = [
    JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }),
    JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized', params: {} }),
    JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }),
    '',
  ].join('\n');

  const result = await runConnector(input, {
    MYPROPEDGE_MCP_URL: `http://127.0.0.1:${port}/mcp`,
    MYPROPEDGE_API_KEY: 'test-key',
  });
  upstream.close();

  assert.equal(result.code, 0, result.stderr);
  const lines = result.stdout.trim().split('\n').map((line) => JSON.parse(line));
  assert.equal(lines.length, 2);
  assert.equal(lines[0].result.method, 'initialize');
  assert.equal(lines[1].result.method, 'tools/list');
  assert.equal(seen.length, 3);
  assert.equal(seen[0].authorization, 'Bearer test-key');
});

test('returns a JSON-RPC parse error for malformed input', async () => {
  const result = await runConnector('{bad json\n', {
    MYPROPEDGE_MCP_URL: 'http://127.0.0.1:9/mcp',
  });
  assert.equal(result.code, 0, result.stderr);
  const response = JSON.parse(result.stdout.trim());
  assert.equal(response.error.code, -32700);
});
