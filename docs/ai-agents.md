# AI and MCP tools

The workspace MCP configuration enables both Playwright's browser MCP server and its
Playwright Test MCP server. The generated planner explores an application, the generator
creates tests from a plan, and the healer investigates failing tests.

Give agents a non-production base URL and a seed test that initializes a safe, isolated state.
Review generated tests and patches before merging. Regenerate definitions after dependency
upgrades:

```bash
npx playwright init-agents --loop=vscode
```
