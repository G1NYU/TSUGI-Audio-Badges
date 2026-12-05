# Contributing badge packs

1. Open `index.html` in a browser and inspect both preview surfaces and the full inventory.
2. Choose an existing style and use Preview & edit to customize its palette. Export JSON, set a unique lower-case ID, name and author. The original style is reserved for the unchanged native rendering.
3. Add a JSON file to `packs/`. Follow `schema.json`. Submit the matching gallery/catalog entry and include a screenshot of representative badges. All six tone groups must contain four six-digit hex colors. Use readable foreground/background pairs. Do not include CSS, SVG markup, image URLs, scripts, custom format claims or renamed codec labels.
4. Review long labels, compact widths, light/dark surfaces and dynamic details. Run `node --test tests/packs.test.mjs`. The app uses locally trusted shape templates and TSUGI's existing playback metadata; no pack can create or suppress a quality claim.

The preview examples are illustrative, not a simultaneous real playback state. New geometric styles require a renderer change and visual acceptance in TSUGI. Preserve source/decoder provenance.
