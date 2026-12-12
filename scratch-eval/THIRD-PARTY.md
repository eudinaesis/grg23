# Open-source software and source

This application uses TurboWarp's Scratch-compatible runtime and block editor. It is not an official Scratch or TurboWarp product.

| Component | Source | License |
|---|---|---|
| `vendor/scaffolding.js` | Locally built TurboWarp packager `0ca82399f90c5e5a7e8c29a91aca904f5a33a66c`, with lockfile-pinned VM, renderer and audio sources | MPL-2.0 for packager/VM/render; BSD and other embedded dependency notices retained |
| `vendor/blocks.js`, block media | TurboWarp scratch-blocks `6ea4e33f72cff4f25c69b014e59d091a8619a33e` | GPL-3.0 and upstream notices |
| `src/block-menus.js` | [TurboWarp scratch-gui adapter](https://github.com/TurboWarp/scratch-gui/blob/4dfc88243d751c8cb9cd824f386b224ec8b944ee/src/lib/blocks.js); first import replaced by a local global accessor | GPL-3.0 |

Matching packager/VM/render/audio source archives are provided in [vendor/source/](vendor/manifest.json). Matching blocks source is [vendor/blocks-source.tar.gz](vendor/blocks-source.tar.gz). Build recipes and revisions are in [SOURCE-BUILD.md](SOURCE-BUILD.md); integrity hashes are in [vendor/manifest.json](vendor/manifest.json). Each archive contains its upstream license and notices. Preserve them on redistribution.

The application-specific source is distributed under GPL-3.0-or-later; see [LICENSE.txt](LICENSE.txt). Third-party files retain their own licenses. Additional attributions are in `vendor/scaffolding.js.LICENSE.txt` and `vendor/blocks.LICENSE.txt`, as well as the runtime bundle's retained source comments.
