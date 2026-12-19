# Claude

> For v0.2.0, we tested the manual folder layout and offline audit helper in a temporary directory. We did not test in-app discovery or live OAuth.

## 1. Install the skill

**Claude Code**: copy the skill folder into your personal or project skills folder:

```bash
mkdir -p ~/.claude/skills && cp -R skills/linkloopx-seo ~/.claude/skills/
```

Or with the open skills installer, which supports several agents:

```bash
npx skills add AutomatorX-ai/linkloopx-seo
```

**Claude apps (claude.ai, desktop)**: zip the `skills/linkloopx-seo` folder and upload it under
Settings → Capabilities → Skills.

## 2. Connect your account for backlink exchange

**Claude Code**

```bash
claude mcp add --transport http linkloopx https://llx-mcp.automatorx.ai/mcp
```

Then run `/mcp`, choose `linkloopx` and sign in. A browser window opens on LinkLoopX: sign in and approve the
permissions. Claude never sees your password.

**Claude apps**: Settings → Connectors → Add custom connector, URL `https://llx-mcp.automatorx.ai/mcp`, then Connect.

## Permissions you approve

| Permission | Allows |
|---|---|
| `account:read` | Read your account status, rules and niches |
| `marketplace:read` | Read sites, credits, opportunities, requests and placements |
| `marketplace:write` | Register and evaluate sites, reserve opportunities, submit placements and create credit-backed requests |
| `offline_access` | Stay connected until you revoke access |

Revoke access at any time in the LinkLoopX dashboard.


### First connection

If registration is available, choose Create account on the sign-in page if needed. Open the verification email, accept the required policies
and review the client permissions. After approval, the client completes OAuth and can call `get_account`.
If the authorization expires during verification, start the connection again using your verified account.
Never paste tokens or passwords into chat.

## 3. Start or resume an exchange

> Use LinkLoopX SEO to check my website’s eligibility, show my credit balance and help me earn credits or request a backlink.

Review the proposed placement and credit terms before approving an action. For standalone SEO work
such as site audits, content planning or Search Console analysis, step 1 is enough.
