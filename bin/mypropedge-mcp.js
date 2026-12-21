#!/usr/bin/env node
import readline from 'node:readline';

const endpoint = process.env.MYPROPEDGE_MCP_URL || 'https://edge.mypropguard.io/mcp';
const apiKey = process.env.MYPROPEDGE_API_KEY || process.env.MYPROPEDGE_BEARER_TOKEN || '';
const timeoutMs = Number(process.env.MYPROPEDGE_TIMEOUT_MS || 30000);

const input = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

const queue = [];
let draining = false;
let inputEnded = false;

input.on('line', (line) => {
  queue.push(line);
  void drain();
});

input.on('close', () => {
  inputEnded = true;
  void finishWhenDrained();
});

async function finishWhenDrained() {
  while (draining || queue.length > 0) {
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  if (inputEnded) process.exit(0);
}

async function drain() {
  if (draining) return;
  draining = true;
  try {
    while (queue.length > 0) {
      await handleLine(queue.shift());
    }
  } finally {
    draining = false;
  }
}

function writeMessage(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

function errorMessage(id, code, message, data) {
  return {
    jsonrpc: '2.0',
    id: id ?? null,
    error: data === undefined ? { code, message } : { code, message, data },
  };
}

function hasId(message) {
  return message !== null && typeof message === 'object' && !Array.isArray(message) && Object.prototype.hasOwnProperty.call(message, 'id');
}

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let message;
  try {
    message = JSON.parse(trimmed);
  } catch {
    writeMessage(errorMessage(null, -32700, 'Parse error'));
    return;
  }

  if (Array.isArray(message)) {
    writeMessage(errorMessage(null, -32600, 'Batch requests are not supported by this MCP connector'));
    return;
  }

  const expectsResponse = hasId(message);
  try {
    const response = await postMessage(message);
    if (expectsResponse && response !== undefined) {
      writeMessage(response);
    }
  } catch (error) {
    if (expectsResponse) {
      writeMessage(errorMessage(message.id, -32000, 'MyPropEdge remote MCP request failed', safeError(error)));
    }
  }
}

function safeError(error) {
  if (!error || typeof error !== 'object') return String(error);
  return {
    name: error.name || 'Error',
    message: error.message || 'Unknown connector error',
  };
}

async function postMessage(message) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const headers = {
      'content-type': 'application/json',
      accept: 'application/json, text/event-stream',
    };
    if (apiKey) headers.authorization = `Bearer ${apiKey}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(message),
      signal: controller.signal,
      redirect: 'error',
    });

    const contentType = response.headers.get('content-type') || '';
    const text = await response.text();

    if (!response.ok) {
      throw new Error(`Remote endpoint returned HTTP ${response.status}`);
    }

    if (!text.trim()) return undefined;

    if (contentType.includes('text/event-stream')) {
      return parseSseJson(text, message?.id);
    }

    return JSON.parse(text);
  } finally {
    clearTimeout(timer);
  }
}

function parseSseJson(text, expectedId) {
  const events = [];
  let dataLines = [];

  for (const line of text.split(/\r?\n/)) {
    if (line === '') {
      if (dataLines.length) {
        events.push(dataLines.join('\n'));
        dataLines = [];
      }
      continue;
    }
    if (line.startsWith('data:')) {
      dataLines.push(line.slice(5).trimStart());
    }
  }
  if (dataLines.length) events.push(dataLines.join('\n'));

  const parsed = events.map((data) => JSON.parse(data));
  if (expectedId === undefined) return parsed[0];
  return parsed.find((item) => item && Object.prototype.hasOwnProperty.call(item, 'id') && item.id === expectedId) || parsed[0];
}
