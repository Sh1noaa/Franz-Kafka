# Contributing to Franz Kafka Monograph Archive

Thank you for your interest in contributing. Please follow these guidelines to keep the archive consistent and reliable.

## Local Workflow

1. Fork or branch from `main` using a descriptive branch name (e.g. `feat/...`, `fix/...`, `docs/...`).
2. Install dependencies with `npm install`.
3. Make focused, atomic changes.
4. Run all verification checks before opening a Pull Request:

```bash
npm run typecheck
npm test
npm run build
```

## Design & Editorial Standards

- Follow the color contrast, typography, and dual-theme rules documented in [DESIGN.md](./DESIGN.md).
- Verify both `crimson` and `parchment` themes when editing UI components.
- Avoid em dashes in Indonesian prose; use commas, colons, semicolons, or parentheses instead.
