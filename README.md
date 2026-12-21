# MyPropEdge MCP

Public metadata and documentation for the hosted MyPropEdge MCP server.

This repository is intentionally metadata-only. It does not contain the private MyPropEdge product source code. The MIT license in this repository applies only to the files in this repository.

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

## Authentication

Public read-only research tools work without authentication. Private library, account-tier, and strategy-validation features require a MyPropEdge account and use OAuth or a Bearer API key.

- OAuth authorization server metadata: https://edge.mypropguard.io/.well-known/oauth-authorization-server
- OAuth protected-resource metadata: https://edge.mypropguard.io/.well-known/oauth-protected-resource/mcp

## Client configuration

Use the remote endpoint directly in MCP clients that support Streamable HTTP remote servers:

```json
{
  "mcpServers": {
    "mypropedge": {
      "url": "https://edge.mypropguard.io/mcp"
    }
  }
}
```

Exact configuration shape varies by client. If the client asks for a transport, choose Streamable HTTP. If it asks for authentication, leave authentication empty for the public research tools or sign in through OAuth for private features.

## Support and security

- Support: edge@mypropguard.io
- Security reports: edge@mypropguard.io
- Privacy policy: https://edge.mypropguard.io/privacy
- Terms: https://edge.mypropguard.io/terms

## Maintainer

MyPropEdge is operated by Tickwire Labs. This public metadata repository is maintained by the same vendor.
