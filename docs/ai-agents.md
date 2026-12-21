# AI and MCP tools

The root [README](../README.md) is the primary guide. This page summarizes how the configured
Playwright AI tools fit into the workflow.

## MCP servers

`.vscode/mcp.json` defines two local stdio servers:

- **`playwright`** runs `playwright-mcp` for browser exploration and interaction.
- **`playwright-test`** runs Playwright Test's MCP server for test planning and generation.

VS Code must support workspace MCP servers. If the servers do not appear after opening the
workspace, reload VS Code and inspect the MCP server output for startup errors.

## Playwright Test agents

Generated agent definitions are in `.github/agents/`:

- **Planner** explores an application and writes a test plan.
- **Generator** turns a plan into Playwright tests.
- **Healer** inspects failures and suggests or applies test repairs.

Regenerate definitions after updating Playwright:

```bash
npx playwright init-agents --loop=vscode
```

## Safe and useful agent runs

- Point agents at a non-production environment.
- Provide a seed test that initializes a safe, isolated state.
- Do not place credentials in prompts, source files, or logs.
- Review generated tests, selectors, data setup, and patches before merging.
- Confirm generated tests use the framework fixtures and environment configuration.

Agents help author and diagnose tests; they do not replace review or CI validation.
