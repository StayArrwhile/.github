# The profile's artwork

`hero.svg` and `voyage.svg` are built by `build.cjs`: `cd src && npm install && node build.cjs` (Node 18+). Every letter is an outline, so the SVGs need no fonts, and every animation is CSS: a reader who asks for reduced motion sees the finished still.

The brand is F28, the anchored sofa. `stayarrwhile-mark.svg` and `stayarrwhile-lockup-stacked-tagline.svg` are copies of the masters from the app's `docs/brand/` (made by its `masters.cjs`); update them there and copy them here. The letters come from Fraunces (© 2020 The Fraunces Project Authors) and IBM Plex Mono (© 2017 IBM Corp.), both under the SIL Open Font License (`fonts/OFL-*.txt`).

The clips and the slideshow (`discover`, `home`, `phone`, `autopilot`, `pages`) are recorded from the app's showcase mode: well-known titles with their real posters, an invented household, an example indexer and fake downloads. They are taken at device scale 2 (the phone at 3) with the page's animations at half speed, then played back at 30 frames a second. `security.webp` is an excerpt of the real v0.4.0 security report that ships with the release.
