# Recovery Notes

## Input

- Installer: `C:\Users\pande\Downloads\iris-ai-1.2.4-setup.exe`
- Size: 311,081,005 bytes
- SHA256: `8D727CB36E61627D7B0C19C1F1A7E245ADE54FA57E08165EDB4AC7E583C959D2`
- Signature status: not digitally signed
- Detected format: NSIS-style Windows installer with a 7z payload

## Extraction

The installer was not executed. It was unpacked with 7-Zip into:

- `C:\Users\pande\OneDrive\Documents\Codex Demo\iris-ai-extracted\installer`

The Electron ASAR package was unpacked into:

- `C:\Users\pande\OneDrive\Documents\Codex Demo\iris-ai-extracted\app-asar`

The GitHub-ready reduced repo is:

- `C:\Users\pande\OneDrive\Documents\Codex Demo\iris-ai-github-ready`

## What Was Kept

- App package metadata.
- Main/preload/renderer bundled code under `out/`.
- App assets and resources required by the recovered bundle.
- Existing license and project policy/readme files from the package.
- New recovery, architecture, and GitHub hygiene files.

## What Was Omitted

The full extraction contains runtime binaries and vendored dependencies that are not suitable for normal Git history:

- `node_modules/`
- Electron runtime binaries
- DLLs, PAK files, V8 snapshots, and the packaged EXE
- `resources/app.asar.unpacked/`

Those files remain available in `iris-ai-extracted` if needed for forensic comparison or runtime troubleshooting.

## Source Recoverability

The original source tree was not present in the installer. What is available is built JavaScript:

- Main process: readable bundled CommonJS.
- Preload: readable bundled CommonJS.
- Renderer: Vite production chunks without app source maps.

This means the project can be customized, but a clean long-term fork should recreate normal source files instead of treating the production bundle as the permanent development surface.
