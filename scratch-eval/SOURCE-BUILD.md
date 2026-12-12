# Vendor source and rebuild

The runtime was built locally from the included, pinned source archives, not from an unversioned website download.

- Packager: `0ca82399f90c5e5a7e8c29a91aca904f5a33a66c` (`vendor/source/packager-0ca82399.tar.gz`).
- VM: `fedeaee83a5c9d6cd39788232b91efa769181b3b`.
- Renderer: `32e381df6bcd0ff78bf3a8fa3b5b71f4e4e4d543`.
- Audio: `dc47bf3bc177289531ed8a4fb616fed895dc303a`.
- Blocks: `6ea4e33f72cff4f25c69b014e59d091a8619a33e` (`vendor/blocks-source.tar.gz`).

`vendor/manifest.json` pins distributed assets and source archive SHA-256 values. The package manifests and lockfiles within the archives pin registry dependencies. No upstream source files were changed for this runtime build. Build-only source maps are not required by the viewer and are not shipped.

## Runtime (Bun 1.4.5)

Extract the packager archive into an empty working directory. Install its registry dependencies with `bun install --ignore-scripts`. If Bun reports integrity mismatches for the three GitHub dependencies, replace their directories under `node_modules/` with the corresponding included `scratch-vm`, `scratch-render` and `scratch-audio` archives (strip their single leading directory). These archives are the exact revisions in the packager lockfile, not floating branch checkouts.

Run:

```sh
NODE_ENV=development bun --bun node_modules/webpack/bin/webpack.js --config webpack.config.js
```

Copy `dist/scaffolding/scaffolding-full.js` to `vendor/scaffolding.js`. This is the complete, unminified browser bundle; it includes fonts and standard runtime assets. Keep the included source archives and upstream license notices available with it. Its in-file license comments are retained. The separate notices file also preserves the upstream distributed-bundle attributions.

## Blocks

Extract the included blocks source archive. Build `vertical.js` with Bun's browser bundler, IIFE format, minification enabled. Copy the output to `vendor/blocks.js` and the archive's `media/` to `vendor/media/`. The matching GPL-3.0 source and license are included.

## Application

`bun install && bun run build && bun test` in `scratch-eval/` rebuilds the two application IIFEs and runs the dependency-free cache and ZIP validation checks. `bun rebuild-vendor.mjs` verifies the checked-in assets/source hashes. Rebuilding with a different toolchain can produce different bytes; update the manifest only after reviewing and testing those changes.
