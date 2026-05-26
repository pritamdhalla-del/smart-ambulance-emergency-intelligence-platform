# Customization Guide

## Fast Edits

Use these when you only need small changes:

- App metadata: edit `package.json`.
- App icon: replace `resources/icon.png`.
- Browser title/CSP: edit `out/renderer/index.html`.
- Styles: edit `out/renderer/assets/index-H5O9alcM.css` or chunk-specific CSS.
- Renderer text/UI behavior: search in `out/renderer/assets/*.js`.
- Main-process desktop behavior: edit `out/main/index.js`.

Because the renderer is bundled, use search-first edits:

```powershell
rg -n "text to change" .\out\renderer\assets
```

## Safer Main-Process Changes

Most privileged features live in `out/main/index.js`. Before changing a handler, search both the handler and all renderer callers:

```powershell
rg -n "handler-name" .\out
```

Pay extra attention to handlers that touch:

- `child_process.exec`
- filesystem write/move/delete operations
- credential storage
- desktop automation
- ADB/mobile automation

## Repacking After Changes

For local experimentation, install dependencies and Electron:

```powershell
npm install
npm install --save-dev electron @electron/asar
npm start
```

To produce a replacement ASAR after customization:

```powershell
npx @electron/asar pack . .\dist\app.asar --unpack "**/*.node"
```

Then compare it against the original extracted runtime under `..\iris-ai-extracted\installer\resources`. A production installer also needs native unpacked modules, Electron runtime files, installer metadata, and signing/release setup.

## Clean Fork Recommendation

For long-term customization, rebuild the app as normal source:

- `src/main` for Electron main-process modules.
- `src/preload` for an explicit IPC bridge.
- `src/renderer` for React routes/components.
- `shared` for IPC channel names and payload schemas.

Use this recovered bundle as the reference implementation while porting features.
