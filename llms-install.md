# MyPropEdge MCP installation

Hosted endpoint:

```text
https://edge.mypropguard.io/mcp
```

Transport: Streamable HTTP.

Use the endpoint directly in MCP clients that support remote Streamable HTTP servers. Public read-only research tools do not require authentication. Private library, account-tier, and strategy-validation features use OAuth or a Bearer API key.

Useful machine-readable references:

- Product and MCP documentation: https://edge.mypropguard.io/ai
- MCP descriptor: https://edge.mypropguard.io/.well-known/mcp.json
- Server card: https://edge.mypropguard.io/mcp/server-card
- OAuth authorization server metadata: https://edge.mypropguard.io/.well-known/oauth-authorization-server
- OAuth protected-resource metadata: https://edge.mypropguard.io/.well-known/oauth-protected-resource/mcp
- Agent skill: https://edge.mypropguard.io/skills/mypropedge/SKILL.md

This MCP server does not provide trading execution. It provides prop-firm research, comparison, and validation context.
