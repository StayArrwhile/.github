<p align="center">
  <img src="assets/hero.svg" width="100%" alt="StayArrwhile. A line-drawn sofa floats on a teal wave above the name stayarrwhile, with arr in brass italic and the i drawn as a brass anchor. Drop anchor. Stay a while.">
</p>

<h2 align="center">Six apps. One ship. It mostly sails itself.</h2>

<p align="center">
  Radarr, Sonarr, Lidarr, Prowlarr, Bazarr and Seerr, replaced by one self-hosted app.<br>
  One binary, one Docker image: a 68.5 MB download that idles at 52 MiB of memory.
</p>

<p align="center">
  <b>Not released yet.</b> StayArrwhile is in private testing on a real homelab.<br>
  A public beta, with the code open, is planned from v0.7, around the new year.
</p>

<p align="center"><sub>Autopilot · Security you can check · 559 indexers built in · Your library, in bulk · Automation profiles <i>(coming in v0.6)</i></sub></p>

<br>

<h3 align="center">Browse it like a cinema</h3>

<p align="center">Rows with real artwork, a preview card on every poster, and a full page for every title. The household browses and asks; you approve.</p>

<p align="center">
  <img src="assets/discover.webp" width="100%" alt="Discover's Trending this week row: the pointer rests on Severance, then Shōgun, and a preview card opens under each with its year, rating and summary. Then a click on Dune: Part Two opens its title page over the row, with its backdrop, tagline, details and tabs.">
</p>

<br>

<h3 align="center">Home knows what's happening</h3>

<p align="center">The latest arrival first, then only what needs you, then every download on one harbour board, updating live.</p>

<p align="center">
  <img src="assets/home.webp" width="100%" alt="Home: Dune: Part Two, docked two minutes ago, fills the top with its backdrop, and a line says this week 21 films and 100 episodes docked, 747 GB in all. A smooth scroll down passes Needs you to the harbour board, where downloads show ● Docked, ◐ At sea with a progress bar such as 27.4 GB of 47.9 GB, or ▲ Delayed, and then the Just docked row of posters.">
</p>

<br>

<h3 align="center">Kick back. It sails itself.</h3>

<p align="center"><b>The autopilot</b> rescues stuck downloads, retries held-up imports and pauses torrents the moment the VPN drops. Each one is Off, Ask me or Automatic, and every move is written down with its reason.</p>

<p align="center">
  <img src="assets/autopilot.webp" width="100%" alt="Home's Needs you: ▲ Conclave (2024) is stuck, no seeders for 5 minutes, with Rescue now and Keep waiting. Rescue now takes the card away. Then Activity's Autopilot list: ● Rescued and ▲ Asked you for Conclave, each with its reason, and the VPN guard's ▲ Paused, 37 torrents when the VPN dropped, then ● Resumed. Last, The bridge · Autopilot, where Stuck downloads switches from Ask me to Automatic.">
</p>

<br>

<h3 align="center">Don't take our word for it.</h3>

<p align="center">Every release is checked sixteen ways before it ships, and nothing ships if one check fails. The report comes in the box. This is v0.4.1's.</p>

<p align="center">
  <img src="assets/security.webp" width="100%" alt="An excerpt of the StayArrwhile v0.4.1 security report, commit 04753cfa70b6, checked 28 November 2026: ● passed, 0 open findings, 10 allowlisted, 16 of 16 checks passed. Each check is listed as ● passed, including govulncheck, OSV-Scanner, npm audit, gitleaks, Trivy on the source and the image, hadolint, an OWASP ZAP baseline, egress to only the services it was given, a web app that loads nothing from outside the server, SBOMs of the image and the binary, a non-root user, a read-only root filesystem with every capability dropped, and a new install that contacts nothing at all: no name looked up, no connection tried.">
</p>

<p align="center">
  ● <b>No telemetry.</b> A new install contacts nothing, not even a DNS lookup.<br>
  ● <b>Secrets locked down.</b> API keys and passwords are encrypted at rest and kept out of logs.<br>
  ● <b>Signed and listed.</b> Every release has a signed checksum file and a full bill of materials.
</p>

<br>

<h3 align="center">559 sites built in. No Prowlarr needed.</h3>

<p align="center">558 Cardigann definitions from Prowlarr's indexer library, plus EXT, in a searchable picker. Sites behind a browser challenge go through FlareSolverr, and your other apps can still use the feeds.</p>

<p align="center">
  <img src="assets/indexers.webp" width="100%" alt="The bridge · Indexers, with the example indexer's health. Add indexer opens the picker, already searched for ext.to. A click on EXT opens its form: public, no account needed, behind a browser challenge, ● FlareSolverr is answering, and Route through FlareSolverr ticked.">
</p>

<br>

<h3 align="center">Your whole library, in one go.</h3>

<p align="center">Pick a run of films and change them together. The confirm says exactly what will happen, and Undo is there if it wasn't what you meant. Films already on disk but in no app are found and matched, and they stay where they are unless you ask.</p>

<p align="center">
  <img src="assets/library.webp" width="100%" alt="Films as a poster grid. Select, a tick on the first poster and a shift-click on the sixth picks a run of six. Quality profile… asks where to move them: HD-1080p. The confirm says Move 2 films from UHD-2160p to HD-1080p, what happens next, ▲ upgrades those searches find are downloaded, and ○ 4 already on HD-1080p. Move 2 films, and a line with Undo. Then Found on disk: 3 titles in the root folders but not in the library, each a ● Sure match. Move it into a folder of its own is switched on for a loose Amélie file, Add as Amélie (2001), and it's added and moved.">
</p>

<br>

<h3 align="center">Follow a person. Never miss their next film.</h3>

<p align="center"><b>Coming in v0.6 · concept.</b> Follow an actor, director or writer, or set a rule like "rated 8 and up with 10,000 votes". See exactly what it finds before it's on, set a pace, and nothing you removed ever comes back.</p>

<p align="center">
  <img src="assets/profiles.webp" width="100%" alt="A concept, under a band that says: Concept · coming in v0.6, a planned feature drawn into the real v0.4.1 app, not in the app yet. Denis Villeneuve's person page, with a new Follow button. Follow opens Follow Denis Villeneuve: his director credits, the back catalogue too, HD-1080p, 2 a day, Ask me. 13 films: ● 4 here, ◐ 7 to add at 2 a day, all in by Wednesday, ○ 2 not out yet. Follow · Ask me becomes Following. Below, what following finds, as posters: Arrival, Blade Runner 2049, Dune and Dune: Part Two in library; Prisoners and Sicario added today, Incendies and Enemy Monday, Polytechnique and Maelström Tuesday, August 32nd on Earth Wednesday; Dune: Part Three out 15 December; an untitled Bond film with no date yet. Then a rule on Discover: films rated 8 and up on TMDB, at least 10,000 votes, 5 a day, Automatic. 81 films: ● 10 here, ◐ 71 to add, all in by 13 December. Make this a profile, then the first 14 it finds, most voted first, from Interstellar and Inception to Joker.">
</p>

<br>

<h3 align="center">Every page, designed</h3>

<p align="center">Not only the cinema. The pages you set up once and check now and then get the same care.</p>

<p align="center">
  <img src="assets/pages.webp" width="100%" alt="A slideshow of seven pages, each captioned. Activity: everything in flight, live. Requests: the household asks, you approve. Indexers: 559 sites, searchable, with the Add indexer picker showing EXT and FlareSolverr answering. Profiles: nine quality profiles, ready to use. Autopilot: Off, Ask me or Automatic, rule by rule. System: every health check, in plain words. People: accounts, allowances and kids profiles.">
</p>

<br>

<h3 align="center">In your hand, too</h3>

<p align="center">Every page is built for a phone as well: Home, Discover and each title, with the tabs where your thumb is.</p>

<p align="center">
  <img src="assets/phone.webp" width="320" alt="On a phone: Home scrolls past the latest arrival and Needs you, a tap on Discover opens Trending this week, a tap on Dune: Part Two opens its card, and Details opens the full title page.">
</p>

<br>

<h3 align="center">Also on the chart</h3>

<p align="center">
  ○ <b>v0.4.2</b> Quality that falls back, then upgrades, and grabs that watch your free space<br>
  ○ <b>v0.4.3</b> A weekly autopilot report, and download windows<br>
  ○ <b>v0.5</b> Clean-up rules for what's been watched and done with<br>
  ○ <b>v0.6</b> Import lists, smarter auto-approve and a Discord bot for the household<br>
  ○ <b>v0.6.1</b> Collections and franchises, completed<br>
  ○ <b>v0.7</b> "When this happens, do that" rules, and the public beta
</p>

<br>

<h3 align="center">Setting sail</h3>

<p align="center">
  <img src="assets/voyage.svg" width="100%" alt="The voyage. ● Docked: v0.4.1, many at once. ○ Next: v0.4.2 to v0.6, follow a person (automation profiles). ○ Ahead: v0.7, the public beta, code open. ○ Landfall: v1.0, the stable release.">
</p>

<p align="center">
  Tested release by release on a real homelab. The public beta opens around v0.7, near the new year, with the code open too; v1.0 is the stable release.<br>
  <b>Follow this organisation to know when it sets sail.</b>
</p>

<br>

<p align="center"><sub>The clips come from a showcase instance: well-known titles with their real posters, an invented household, an example indexer and fake downloads. The automation-profiles clip is a concept: a planned feature drawn into the real v0.4.1 app, with TMDB's real credits and ratings as of 29 November 2026.<br>This product uses the TMDB API but is not endorsed or certified by TMDB.</sub></p>
