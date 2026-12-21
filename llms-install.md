# MyPropEdge MCP installation

Hosted endpoint:

```text
https://edge.mypropguard.io/mcp
```

Transport: Streamable HTTP.

Use the endpoint directly in MCP clients that support remote Streamable HTTP servers. Public read-only research tools do not require authentication. Private library, account-tier, and strategy-validation features use OAuth or a Bearer API key.

For clients that only support local stdio MCP servers, use the small open-source connector in this repository:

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

The connector is a zero-dependency Node.js bridge. It forwards MCP JSON-RPC messages to the hosted endpoint and contains no trading logic or private product source code. Set `MYPROPEDGE_API_KEY` only when private authenticated features are needed.

Useful machine-readable references:

- Product and MCP documentation: https://edge.mypropguard.io/ai
- MCP descriptor: https://edge.mypropguard.io/.well-known/mcp.json
- Server card: https://edge.mypropguard.io/mcp/server-card
- OAuth authorization server metadata: https://edge.mypropguard.io/.well-known/oauth-authorization-server
- OAuth protected-resource metadata: https://edge.mypropguard.io/.well-known/oauth-protected-resource/mcp
- Agent skill: https://edge.mypropguard.io/skills/mypropedge/SKILL.md

This MCP server does not provide trading execution. It provides prop-firm research, comparison, and validation context.
