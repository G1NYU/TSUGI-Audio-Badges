# TSUGI Original — extracted from v0.1.9

The original shipping badge system, preserved before designing community themes. Not a new theme or a new audio detector.

The React mark component and technical badge classifier are copied directly. `original.css` is the exact badge-specific excerpt (lines 60–81 of lyrics-focus.css); `original-renderer.tsx.txt` preserves the rendering block (lines 125–135 of junction-player.tsx). Original palette-dependent variables and typeface references remain intact. No font files are copied.

The eight SVGs in `marks/` preserve the existing paths, viewBox, stroke geometry, and opacity. JSX fragments have only been converted to standalone SVG syntax; currentColor remains intentional. There are 17 named codec/quality labels using those eight glyphs, plus dynamic numerical/channel details. See `inventory.json` for the label mapping.

The source classifier determines what is true. Keep codec, quality, detail and decoder/provider provenance independent of styling, and preserve the visible “Provider-reported” disclosure. Do not infer Atmos or Hi-Res merely from a filename or chosen theme.

## Exact source

- [`packages/web/src/app/music/audio-badge-mark.tsx`](https://github.com/G1NYU/TSUGI/blob/29cc53e948c06fa7fcd1ea0217f76bee06f828c1/packages/web/src/app/music/audio-badge-mark.tsx) — blob `4e2efb840470901657e09d0690e8125c1a3afe74`
- [`packages/web/src/lib/music/audio-format.ts`](https://github.com/G1NYU/TSUGI/blob/29cc53e948c06fa7fcd1ea0217f76bee06f828c1/packages/web/src/lib/music/audio-format.ts) — blob `ff66d82fdec11c59c6e501c52f8890149d927873`
- [`packages/web/src/app/music/lyrics-focus.css`](https://github.com/G1NYU/TSUGI/blob/29cc53e948c06fa7fcd1ea0217f76bee06f828c1/packages/web/src/app/music/lyrics-focus.css) — blob `f1936b35804a37facbab0fa4b56dc03d3c6997c0`
- [`packages/web/src/app/music/junction-player.tsx`](https://github.com/G1NYU/TSUGI/blob/29cc53e948c06fa7fcd1ea0217f76bee06f828c1/packages/web/src/app/music/junction-player.tsx) — blob `1b66ecb39a903dd5f1e85b0c014c9b757eded532`
- [`LICENSE`](https://github.com/G1NYU/TSUGI/blob/29cc53e948c06fa7fcd1ea0217f76bee06f828c1/LICENSE) — blob `0ad25db4bd1d86c452db3f9602ccdbe172438f52`

## Attribution

The TSUGI source is AGPL-3.0; see the repository LICENSE, copied from the original release. Dolby and DTS paths are the existing Simple Icons CC0 marks; trademarks belong to their owners. Their original source blob identifiers are retained in audio-badge-mark.tsx. Other original TSUGI glyphs are reused unchanged.

This is a source snapshot and visual reference, not yet an importable community pack. TSUGI v0.1.9 does not read this external music badge inventory. New pack format and an in-app importer need separate implementation and testing. No application or release changes are included.
