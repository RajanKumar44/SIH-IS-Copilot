# Contributing to IS Copilot

Use public or synthetic procurement examples. Keep private tender drafts, credentials, personal details and licensed standards text out of issues, fixtures and logs.

## Run a local demo

Fork the repository, clone your fork and open a terminal in the repository root. Use Node.js 24 with npm. No provider keys are needed for the demo.

```sh
git switch -c fix/describe-the-change
npm ci
npm run dev
```

Open the URL printed by Vite. Try "120 W outdoor LED street light, IP66" and check the recommendations, evidence and gaps. Stop Vite with Ctrl+C.

## Make a focused change

- Search existing issues first. Include a reproducible example for a bug and explain the user need for a feature.
- For a catalog correction, cite a public BIS reference and the edition. Keep IDs lowercase and unique. Update relationships and certification mappings together. Demo metadata cannot establish compliance.
- Add a regression test in `tests/engine`, `tests/server` or `tests/ui` as appropriate. Check English and Hindi for visible UI changes.

## Check before opening a pull request

```sh
npm run lint -- --max-warnings=0
npm run typecheck
npm test
node --test scripts/check-catalog.mjs
npm run build
node --import tsx scripts/smoke.ts
```

Review `git diff` after building because the API bundle is generated. Avoid unrelated generated changes. Push your branch and open a pull request against `main`. Describe what changed, the issue it resolves, how to reproduce the result and which checks passed. Include redacted screenshots for UI changes and before/after counts for dataset changes.
