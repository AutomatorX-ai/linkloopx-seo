import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { auditHtml, isPrivateHost } from "../skills/linkloopx-seo/scripts/page-audit.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));

test("SKILL.md has valid frontmatter", async () => {
  const text = await readFile(join(root, "skills/linkloopx-seo/SKILL.md"), "utf8");
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(fm, "frontmatter block");
  const fields = Object.fromEntries(
    fm[1].split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]),
  );
  assert.match(fields.name, /^[a-z0-9-]{1,64}$/);
  assert.ok(fields.description.length > 50 && fields.description.length <= 1024, "description length");
});

test("relative links in the skill resolve", async () => {
  const text = await readFile(join(root, "skills/linkloopx-seo/SKILL.md"), "utf8");
  for (const [, href] of text.matchAll(/\]\(((?:references|scripts)\/[^)]+)\)/g)) {
    await readFile(join(root, "skills/linkloopx-seo", href));
  }
});

async function* files(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".git") continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else yield p;
  }
}

test("no secrets in the repository", async () => {
  const patterns = [/sk_live_[0-9a-zA-Z]{10,}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /AKIA[0-9A-Z]{16}/, /ghp_[0-9A-Za-z]{30,}/, /xox[bp]-[0-9A-Za-z-]{10,}/];
  for await (const f of files(root)) {
    if (f.endsWith("skill.test.mjs")) continue;
    const text = await readFile(f, "utf8");
    for (const p of patterns) assert.doesNotMatch(text, p, `${f} looks like it contains a secret`);
  }
});

test("page-audit extracts on-page facts and ignores instructions in content", async () => {
  const html = await readFile(join(root, "tests/fixtures/page.html"), "utf8");
  const f = auditHtml(html, "https://garden.example/compost");
  assert.equal(f.title, "Composting at home: a beginner's guide");
  assert.equal(f.meta_description, "How to start a compost heap in a small garden.");
  assert.equal(f.canonical, "https://garden.example/compost");
  assert.equal(f.lang, "en-GB");
  assert.deepEqual(f.h1, ["Composting at home"]);
  assert.equal(f.outline.length, 3);
  assert.deepEqual(f.links, { internal: 1, external: 1, nofollow_or_sponsored: 1 });
  assert.deepEqual(f.images.missing_alt_sources, ["/b.jpg"]);
  assert.deepEqual(f.structured_data.types, ["Article"]);
  assert.equal(f.structured_data.parse_errors.length, 1);
  assert.ok(!JSON.stringify(f).includes("attacker@example.com"), "comments are not surfaced as content");
});

test("page-audit refuses private hosts", () => {
  for (const h of ["localhost", "127.0.0.1", "10.0.0.5", "192.168.1.1", "169.254.169.254", "[::1]", "printer.local"]) {
    assert.equal(isPrivateHost(h), true, h);
  }
  assert.equal(isPrivateHost("example.com"), false);
});

test("marketplace instructions use documented MCP tools", async () => {
  const doc = await readFile(join(root, "docs/mcp-tools.md"), "utf8");
  const names = new Set([...doc.matchAll(/^\| `(\w+)` \|/gm)].map(m => m[1]));
  for (const file of ["SKILL.md", "references/marketplace.md"]) {
    const guide = await readFile(join(root, "skills/linkloopx-seo", file), "utf8");
    for (const [, name] of guide.matchAll(/`((?:get|list|submit|register|create|check|add|cancel|request|find|reserve|release|subscribe)_\w+)`/g)) {
      assert.ok(names.has(name), name);
    }
  }
});
