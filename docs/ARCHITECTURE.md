# Architecture

## Current Framework

- Desktop shell: Electron.
- Main process: bundled CommonJS in `out/main/index.js`.
- Preload bridge: Electron Toolkit IPC bridge in `out/preload/index.js`.
- Renderer: `out/renderer/index.html` loads modular Phase 1 source from `src/dashboard/app.js`.
- UI style: plain browser modules and CSS for speed, stability, and easy inspection.
- Persistence: offline-first browser local storage for Phase 1 emergency sessions.

## Existing Reused Architecture

The recovered app already included an Electron main process with desktop, filesystem, AI, and automation integrations. Phase 1 keeps that host structure:

```mermaid
flowchart LR
  Main["out/main/index.js Electron main"] --> Preload["out/preload/index.js IPC bridge"]
  Preload --> Renderer["out/renderer/index.html"]
  Renderer --> App["src/dashboard/app.js"]
  App --> Vitals["src/vitals"]
  App --> Workflows["src/emergency + src/prompts"]
  App --> Notifications["src/notifications"]
  App --> Store["src/store + localStorage"]
```

## New Modular Source

- `src/ambulance/` - ambulance profile, active emergency, hospital mock data.
- `src/dashboard/` - app bootstrap and event wiring.
- `src/emergency/` - workflow registry and protocol logic.
- `src/prompts/` - JSON prompt definitions for emergency types.
- `src/vitals/` - simulated live vitals.
- `src/notifications/` - notification service and integration placeholders.
- `src/services/` - summary generation, ETA, and session storage.
- `src/components/` - vital cards, timeline, workflow, hospital panels.
- `src/layouts/` - dashboard composition.
- `src/telemetry/` - alert classification.
- `src/store/` - lightweight state container.
- `backend/` - future API, notification, and persistence adapters.

## AI Integration Points

Phase 1 implements deterministic local summary generation for reliability and offline operation. Future cloud AI calls should attach at:

- `src/services/summaryService.js`
- `src/emergency/workflows.js`
- `src/prompts/*.json`

The recovered Electron main process still contains provider integrations for Gemini, Groq, Tavily, Google, and Hugging Face. Those should be wrapped behind explicit healthcare-safe services before production use.

## Safest Modification Strategy

1. Build new healthcare features in `src/`.
2. Keep `out/main/index.js` changes minimal because it is bundled recovered code.
3. Keep `out/renderer/index.html` as the renderer handoff into modular source.
4. Move production backend work into `backend/` adapters.
5. Add SQLite/encrypted storage in Phase 2 instead of expanding local storage.

## Packaging

`npm run pack:asar` creates a replacement ASAR payload for experimentation. Production packaging still needs Electron Builder/Forge setup, code signing, update channels, and CI.
