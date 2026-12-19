# Codex

> For v0.2.0, we tested the manual folder layout and offline audit helper in a temporary directory. We did not test in-app discovery or live OAuth.

## 1. Install the skill

```bash
npx skills add AutomatorX-ai/linkloopx-seo
```

Or copy it by hand into the skills folder Codex reads (see the Codex documentation for your version):

```bash
mkdir -p ~/.agents/skills && cp -R skills/linkloopx-seo ~/.agents/skills/
```

## 2. Connect your LinkLoopX account (optional)

Add the server to `~/.codex/config.toml`:

```toml
[mcp_servers.linkloopx]
url = "https://llx-mcp.automatorx.ai/mcp"
```

Then sign in:

```bash
codex mcp login linkloopx
```

A browser window opens on LinkLoopX: sign in and approve the permissions. Codex never sees your password.
The permissions are the same as listed in [claude.md](claude.md).


### First connection

Choose Create account on the sign-in page if needed. Open the verification email, accept the required policies
and review the client permissions. After approval, the client completes OAuth and can call `get_account`.
If the authorization expires during verification, start the connection again using your verified account.
Never paste tokens or passwords into chat.
