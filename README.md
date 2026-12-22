# AdSense Architecture Blueprint & Engineering Tools Hub (`tools.gix-notes.example`)

## Overview
This repository implements the AdSense Property Architecture & Route Isolation Matrix specified in the **AdSense Architecture Blueprint for Technical Publishing**.

## Route Boundary Matrix

| Route Group | AdSense Status | Script Isolation Policy |
|---|---|---|
| `/` & `/guides/*` | Enabled | Controlled Auto Ads |
| `/tools/*` | Enabled (1–2 Slots) | Manual Slots Only (`enable_page_level_ads: false`) |
| `/sprints/*` | Disabled | AdSense script completely excluded |
| `/about`, `/privacy`, `/terms` | Disabled | Compliance hygiene routes |
| `/console/*`, `/lti/*`, `/mcp/*` | Blocked | `X-Robots-Tag: noindex`, CSP header isolation |

---

## Cloudflare / OpenNext Build Error Fix

If you encounter the OpenNext Cloudflare build error:
```text
ERROR Next.js version 14.2.35 is not supported by the Next.js team.
If you want to proceed anyway, use the --dangerouslyUseUnsupportedNextVersion flag.
```

### Fix Option 1 (Recommended): Upgrade to Next.js 15+
`package.json` in v3 has been updated to Next.js `^15.1.0` and React `19`.
Run:
```bash
bun install
bun run build:cloudflare
```

### Fix Option 2: Use the Override Flag for Next.js 14
If you must remain on Next.js 14.x, add the flag to your build script:
```bash
bunx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion
```
or run the package script:
```bash
bun run build:cloudflare:override
```

---

## Local Verification & Testing

Run the automated route boundary isolation test suite:
```bash
npm run verify:isolation
```
