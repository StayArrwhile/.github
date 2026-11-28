# The profile's artwork

`profile/assets/*.svg` are built by `build.cjs`: `cd src && npm install && node build.cjs` (Node 18+). Every letter is an outline, so the SVGs need no fonts, and every animation is CSS: a reader who asks for reduced motion sees the finished still.

| File | Shows |
|---|---|
| `hero.svg` | The stacked lockup with its tagline, the sofa bobbing and the sea drifting |
| `private.svg` | Zero packets out of your server, and the release checks |
| `voyage.svg` | The ports from today to v1.0 |

The brand is F28, the anchored sofa. `stayarrwhile-mark.svg` and `stayarrwhile-lockup-stacked-tagline.svg` are copies of the masters from the app's `docs/brand/` (made by its `masters.cjs`); update them there and copy them here. The letters come from Fraunces (© 2020 The Fraunces Project Authors) and IBM Plex Mono (© 2017 IBM Corp.), both under the SIL Open Font License (`fonts/OFL-*.txt`).

`autopilot.webp` comes from the app's showcase mode: well-known titles with their real posters, an invented household, an example indexer and fake downloads.
