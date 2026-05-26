# Smart Ambulance Emergency Intelligence Platform

Phase 1 MVP for ambulance, air ambulance, emergency care, and ER coordination.

This project transforms a recovered Electron desktop AI application into a production-oriented emergency intelligence dashboard. It keeps the existing Electron main/preload architecture and adds a modular healthcare-focused renderer under `src/`.

## MVP Features

- Ambulance command dashboard with active emergencies, ambulance status, GPS, connection, ETA, and ER destination.
- Live simulated vitals: heart rate, BP, SpO2, respiration, and temperature.
- Waveform-style telemetry widgets with warning and critical alert colors.
- Emergency AI workflow modules for chest pain, trauma, stroke, sepsis, and cardiac arrest.
- Ambulance-to-hospital AI handoff summary generator.
- Hospital notification feature with email, webhook, Firebase, and WhatsApp placeholders.
- Mock GPS/ETA and nearest-ready-hospital routing.
- Offline-first emergency session persistence using local storage.

## Architecture

```text
out/main/index.js       Existing Electron main process and desktop integrations
out/preload/index.js    Existing Electron preload IPC bridge
out/renderer/index.html Renderer entry file, now loading the Smart Ambulance source
src/                   Modular Phase 1 MVP source
backend/               Future backend/API adapter boundaries
docs/                  Architecture, customization, and recovery notes
```

Important: the original app was recovered from a packaged Electron installer. The main process is still bundled JavaScript, but the new ambulance MVP renderer is clean modular source.

## Setup

```powershell
cd "C:\Users\pande\OneDrive\Documents\Codex Demo\iris-ai-github-ready"
npm install
npm start
```

## Validate

```powershell
npm run validate
```

## Preview Renderer In Browser

```powershell
npm run preview
```

Open `http://127.0.0.1:4173/`.

## Package ASAR

```powershell
npm run pack:asar
```

Full Windows installer packaging should be added in Phase 2 with signing, release channels, and CI.

## Screenshots

Place screenshots in `screenshots/`.

Suggested captures:

- Main ambulance command dashboard
- Live vitals panel
- Emergency AI workflow panel
- Hospital notification panel

## Environment

Copy `env.example` to `.env` for future integrations. Phase 1 works offline with mock data.

## Roadmap

- Phase 1: Desktop MVP with simulated vitals, workflows, summaries, notifications, offline sessions.
- Phase 2: SQLite persistence, authenticated hospital APIs, real telemetry ingestion, secure notification adapters.
- Phase 3: FHIR/EHR integration, ambulance fleet monitoring, role-based access control, audit logs.
- Phase 4: Clinical governance, medical director protocol configuration, deployment hardening.

## Clinical Safety Notice

This MVP provides workflow and handoff support only. It must not replace licensed clinician judgment, local emergency protocols, medical direction, or regulated medical devices.
