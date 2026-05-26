# Contributing

## Development Principles

- Keep emergency workflow changes auditable and easy to review.
- Do not hard-code patient identifiers, secrets, API keys, or real hospital credentials.
- Keep offline behavior working before adding network dependencies.
- Prefer small modules in `src/` over edits to bundled legacy code.
- Treat clinical recommendations as configurable decision support, not diagnosis.

## Local Workflow

```powershell
npm install
npm run validate
npm start
```

## Pull Request Checklist

- Explain the emergency workflow or UI behavior changed.
- Include screenshots for dashboard changes.
- Note any new data storage or network behavior.
- Run `npm run validate`.
- Avoid committing generated installers, ASAR files, binaries, logs, or secrets.
