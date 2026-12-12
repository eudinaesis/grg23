# Scratch Review

An unlisted, static teacher tool for inspecting local `.sb3` files. Drop a class set onto the opening page or choose multiple files. Use the sidebar or shortcuts to move between projects.

## Working with projects

- Code is read-only and the toolbox is hidden by default. Choose a sprite or the stage, inspect scripts, zoom or fit code, and browse costumes/backdrops and sounds.
- The preview runs the complete project. Click it to send ordinary keyboard/game controls to the project. Run uses the green flag; Stop stops scripts and sounds.
- **Edit** enables temporary block changes, including the block palette. Media remains browse-only. Edits are kept in RAM for the session, including when a project leaves the prepared cache. **Reset original** discards that project's changes.
- The current project, next two and previous one have prepared runtimes in RAM (where those neighbors exist). Other files are retained as local File references, not decompressed runtimes. Only the active project can run; leaving it stops playback.
- German blocks are the default; English is available. The tool interface is English.

## Shortcuts

Hold **Alt** (Option on Mac) with:

| Key | Action |
|---|---|
| Left / Right | Previous / next file |
| Up / Down | Previous / next sprite or stage |
| `[` / `]` | Previous / next backdrop asset |
| G / S | Green flag / stop |
| Enter | Expand / restore preview |

Escape restores the preview. Typing in fields is not intercepted. Some OS shortcuts may take priority; buttons remain available.

## Privacy and limitations

No projects, filenames, edits or settings are uploaded or written to localStorage, IndexedDB, a service worker, or another persistent app store. No analytics, accounts, cloud connection or download/export feature. Everything is held in this tab's RAM. Clear session or reload to discard it. Original files are never overwritten. Normal browser caching of the static application assets is separate from project data; browser/OS memory management is outside this app's control.

Unlisted does not mean password-protected: anyone with the URL can use the tool, but cannot see your local projects. Both app documents carry `noindex`; no navigation link is added elsewhere in the site.

Custom/hardware extensions are rejected. Camera, microphone, clipboard access, external network requests and cloud services are disabled. Translation and speech/network-dependent blocks cannot provide their online services. This is not a hard security boundary for arbitrary hostile code: the trusted renderer requires a same-origin runtime frame to access its own internally sandboxed SVG document. Imported SVG rendering uses the renderer's sandbox and sanitization. Do not treat unknown files as inherently safe.

Safety limits: 80 MiB compressed per project, 200 MiB declared expanded data, 4,000 ZIP entries and 100,000 blocks. Large media-heavy projects can consume considerable RAM across four prepared runtimes. A failed file does not prevent reviewing other files. Best suited to a modern desktop browser with WebGL and a keyboard. Managed-school-device compatibility is not claimed without testing on that device.

## Build and source

Requires Bun. Run `bun install`, `bun run build`, `bun test`, then `bun run serve` from this directory. Deployment consists only of static files. Sources, licenses and pinned vendor rebuild recipes: [THIRD-PARTY.md](THIRD-PARTY.md), [SOURCE-BUILD.md](SOURCE-BUILD.md). `bun rebuild-vendor.mjs` checks distributed asset/source hashes.
