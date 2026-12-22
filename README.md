# MyPropEdge MCP

Public metadata, documentation, and a small open-source connector for the hosted MyPropEdge MCP server.

This repository contains only public documentation, discovery metadata, and a small open-source MCP connector. It does not contain the private MyPropEdge product source code. The MIT license in this repository applies only to the files in this repository.

## Hosted MCP server

- Endpoint: https://edge.mypropguard.io/mcp
- Transport: Streamable HTTP
- Official MCP Registry name: `io.mypropguard.edge/mypropedge`
- Product and MCP documentation: https://edge.mypropguard.io/ai
- Machine-readable descriptor: https://edge.mypropguard.io/.well-known/mcp.json
- Server card: https://edge.mypropguard.io/mcp/server-card
- Agent skill: https://edge.mypropguard.io/skills/mypropedge/SKILL.md
- Agent index: https://edge.mypropguard.io/llms.txt

## What it does

MyPropEdge helps traders research prop-firm challenge rules before paying for an evaluation. Public tools cover firm and plan comparisons, rule research, payout and drawdown evidence, refund evidence, trading-day requirements, and strategy-validation context.

MyPropEdge does not provide trading execution through this MCP server. It is research and validation software, not financial advice.

## Public research datasets

MyPropEdge also publishes keyless JSON and CSV prop-firm research datasets. The OpenAPI definition is [`openapi.json`](openapi.json) and can be used by API directories, documentation tools, and AI agents. It covers 21 keyless JSON and CSV endpoints. Dataset figures are research snapshots, not guarantees or financial advice.

## Authentication

Public read-only research tools work without authentication. Private library, account-tier, and strategy-validation features require a MyPropEdge account and use OAuth or a Bearer API key.

- OAuth authorization server metadata: https://edge.mypropguard.io/.well-known/oauth-authorization-server
- OAuth protected-resource metadata: https://edge.mypropguard.io/.well-known/oauth-protected-resource/mcp

## Open-source connector

This repository includes a small zero-dependency Node.js stdio connector. It forwards MCP JSON-RPC messages to the hosted MyPropEdge endpoint. It does not contain trading logic, private product behavior, customer data, or secrets.

For MCP clients that support remote Streamable HTTP servers directly, use:

```json
{
  "mcpServers": {
    "mypropedge": {
      "url": "https://edge.mypropguard.io/mcp"
    }
  }
}
```

For MCP clients that only support local stdio servers, use the connector:

```json
{
  "mcpServers": {
    "mypropedge": {
      "command": "npx",
      "args": ["-y", "github:Desmath3/MyPropEdge-MCP"]
    }
  }
}
```

Optional environment variables:

- `MYPROPEDGE_API_KEY`: Bearer API key for private library, account-tier, and validation features. Public research tools do not need it.
- `MYPROPEDGE_MCP_URL`: remote endpoint override. Defaults to `https://edge.mypropguard.io/mcp`.
- `MYPROPEDGE_TIMEOUT_MS`: request timeout in milliseconds. Defaults to `30000`.

Exact configuration shape varies by client. If the client asks for a transport, choose Streamable HTTP for direct remote use or stdio for the connector. If it asks for authentication, leave authentication empty for the public research tools or sign in through OAuth for private features.

## Gemini CLI extension

This repository also includes a Gemini CLI extension manifest in [`gemini-extension.json`](gemini-extension.json). It connects Gemini CLI directly to the hosted Streamable HTTP endpoint and uses [`GEMINI.md`](GEMINI.md) for safe usage guidance.

Install it from the public repository URL:

```bash
gemini extensions install https://github.com/Desmath3/MyPropEdge-MCP
```

## Cursor plugin

This repository is also structured as a single-plugin Cursor plugin. The Cursor manifest is [`.cursor-plugin/plugin.json`](.cursor-plugin/plugin.json), and [`mcp.json`](mcp.json) connects directly to the hosted Streamable HTTP endpoint.

## Kiro

Add the hosted MyPropEdge server to Kiro in one click:

[![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=MyPropEdge&config=%7B%22url%22%3A%22https%3A%2F%2Fedge.mypropguard.io%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)

The one-click configuration uses the public remote endpoint directly. Public research tools do not require authentication.

## Independent MCP listing

MyPropEdge is listed on Glama: [MyPropEdge MCP server](https://glama.ai/mcp/servers/Desmath3/MyPropEdge-MCP).

[![MyPropEdge MCP server](https://glama.ai/mcp/servers/Desmath3/MyPropEdge-MCP/badges/score.svg)](https://glama.ai/mcp/servers/Desmath3/MyPropEdge-MCP)

You can use that listing to browse the public tools, check the independent quality score, and test the server online with MCP Inspector before installing it.

## Support and security

- Support: edge@mypropguard.io
- Security reports: edge@mypropguard.io
- Privacy policy: https://edge.mypropguard.io/privacy
- Terms: https://edge.mypropguard.io/terms

## Maintainer

MyPropEdge is operated by Tickwire Labs. This public metadata repository is maintained by the same vendor.
