// Builds the profile's animated SVGs into profile/assets/:
//   cd src && npm install && node build.cjs
// The brand is F28, the anchored sofa: the masters (stayarrwhile-*.svg here) come
// from the app repo's docs/brand/masters.cjs. Every other letter is outlined here
// with fontkit from Fraunces and IBM Plex Mono (SIL OFL, licences in fonts/), so
// the SVGs need no fonts and render the same everywhere. Every animation is CSS,
// and each element's resting style is its final pose: a reader who asks for
// reduced motion gets a finished still.
'use strict'
const fs = require('fs')
const path = require('path')
const fontkit = require('fontkit')

const here = __dirname
const out = path.join(here, '..', 'profile', 'assets')
fs.mkdirSync(out, { recursive: true })

// The four brand colours on dark (docs/brand/README.md), plus the tagline's cream.
const C = { ink: '#0b100f', cream: '#ece7da', brass: '#e8b04b', sea: '#6fd6c8', muted: '#b8b2a4' }

// ─── Letters as outlines ──────────────────────────────────────────────────────
const font = (f) => fontkit.openSync(path.join(here, 'fonts', f))
const roman = font('fraunces-latin-full-normal.woff2')
const italic = font('fraunces-latin-full-italic.woff2')
const F = {
  serif: roman.getVariation({ opsz: 48, wght: 400, SOFT: 0, WONK: 0 }),
  big: roman.getVariation({ opsz: 144, wght: 400, SOFT: 0, WONK: 0 }),
  italic: italic.getVariation({ opsz: 24, wght: 400, SOFT: 0, WONK: 0 }),
  mono: font('ibm-plex-mono-latin-500-normal.woff2'),
}
const r2 = (n) => String(Math.round(n * 100) / 100)
const pathData = (commands, s, x, y) => {
  const P = (px, py) => `${r2(x + px * s)} ${r2(y - py * s)}`
  return commands.map((c) => {
    const a = c.args
    switch (c.command) {
      case 'moveTo': return 'M' + P(a[0], a[1])
      case 'lineTo': return 'L' + P(a[0], a[1])
      case 'quadraticCurveTo': return 'Q' + P(a[0], a[1]) + ' ' + P(a[2], a[3])
      case 'bezierCurveTo': return 'C' + P(a[0], a[1]) + ' ' + P(a[2], a[3]) + ' ' + P(a[4], a[5])
      case 'closePath': return 'Z'
      default: throw new Error('unknown path command ' + c.command)
    }
  }).join('')
}
/** Text as one <path>: size in px, tracking in em, anchor start | middle | end. */
function text(f, str, size, x, y, { fill = C.cream, anchor = 'start', tracking = 0 } = {}) {
  const run = f.layout(str)
  const s = size / f.unitsPerEm
  const tr = tracking * f.unitsPerEm
  let w = 0
  run.positions.forEach((p, i) => { w += p.xAdvance + (i < run.positions.length - 1 ? tr : 0) })
  const x0 = x - (anchor === 'middle' ? (w * s) / 2 : anchor === 'end' ? w * s : 0)
  let d = ''
  let pen = 0
  run.glyphs.forEach((g, i) => {
    const p = run.positions[i]
    d += pathData(g.path.commands, s, x0 + (pen + p.xOffset) * s, y - p.yOffset * s)
    pen += p.xAdvance + tr
  })
  return { el: `<path fill="${fill}" d="${d}"/>`, width: w * s }
}

// A status symbol and its word: '●' filled, '○' open, '■' square, at text size.
function status(sym, word, size, x, y, { fill, anchor = 'start', tracking = 0.12 } = {}) {
  const t0 = text(F.mono, word, size, 0, 0, { tracking })
  const gap = size * 0.55, r = size * 0.27, w = r * 2 + gap + t0.width
  const x0 = anchor === 'middle' ? x - w / 2 : x
  const cy = y - size * 0.36, cx = x0 + r
  const shape = sym === '●' ? `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r)}" fill="${fill}"/>`
    : sym === '■' ? `<rect x="${f2(cx - r)}" y="${f2(cy - r)}" width="${f2(2 * r)}" height="${f2(2 * r)}" fill="${fill}"/>`
      : `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r - size * 0.05)}" fill="none" stroke="${fill}" stroke-width="${f2(size * 0.1)}"/>`
  return { el: shape + text(F.mono, word, size, x0 + 2 * r + gap, y, { fill, tracking }).el, width: w }
}

// ─── Shared pieces ────────────────────────────────────────────────────────────
const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
const f2 = (n) => Math.round(n * 100) / 100
// A swell from x0 to x1 (quadratic curves), period `len`.
const swell = (x0, x1, y, amp, len) => {
  let d = `M ${x0} ${y} q ${len / 4} ${-2 * amp} ${len / 2} 0`
  for (let x = x0 + len / 2; x < x1; x += len / 2) d += ` t ${len / 2} 0`
  return d
}
const svg = ({ w, h, title, desc, css, body }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
<title id="t">${title}</title><desc id="d">${desc}</desc>
<style>${css}
@media (prefers-reduced-motion: reduce){*{animation:none!important}}</style>
${body}
</svg>
`
// The night sea every card sits on.
const card = (w, h, id) => `<defs>
  <radialGradient id="${id}-bg" cx="50%" cy="0%" r="115%"><stop offset="0" stop-color="#0f2b29"/><stop offset=".5" stop-color="#0c1817"/><stop offset=".85" stop-color="${C.ink}"/></radialGradient>
  <clipPath id="${id}-clip"><rect width="${w}" height="${h}" rx="24"/></clipPath>
  <linearGradient id="${id}-edge" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".15" stop-color="#fff"/><stop offset=".85" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="${id}-fade"><rect width="${w}" height="${h}" fill="url(#${id}-edge)"/></mask>
</defs>
<rect width="${w}" height="${h}" rx="24" fill="url(#${id}-bg)"/>`
const frame = (w, h) => `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="23.5" fill="none" stroke="${C.cream}" stroke-opacity=".12"/>`
// Stars in four groups that twinkle out of step.
const stars = (w, h, n, seed, avoid) => {
  const r = rng(seed), groups = [[], [], [], []]
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, rr = r() < 0.08 ? 1.5 : 0.5 + r() * 0.7
    const gold = r() < 0.12, a = gold ? 0.45 + r() * 0.4 : 0.15 + r() * 0.45
    if (avoid && avoid(x, y)) continue
    groups[i % 4].push(`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(rr)}" fill="${gold ? C.brass : C.cream}" fill-opacity="${f2(a)}"/>`)
  }
  return groups.map((g, i) => `<g class="tw tw${i}">${g.join('')}</g>`).join('')
}
const baseCss = `.tw{animation:twinkle 4s ease-in-out infinite}
.tw0{animation-duration:3.7s}.tw1{animation-duration:5.3s;animation-delay:-1.2s}.tw2{animation-duration:6.1s;animation-delay:-2.9s}.tw3{animation-duration:4.6s;animation-delay:-.7s}
@keyframes twinkle{0%,100%{opacity:1}50%{opacity:.35}}
.bob{transform-box:fill-box;transform-origin:50% 100%;animation:bob 6s ease-in-out infinite}
@keyframes bob{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-1px) rotate(-1.2deg)}50%{transform:translateY(-2px) rotate(0)}75%{transform:translateY(-1px) rotate(1.2deg)}}
.drift{animation:drift 4.2s linear infinite}
@keyframes drift{to{transform:translateX(-40px)}}`

// The sofa on its wave, from the mark master, with the sofa bobbing and the sea
// drifting under it. Drawn in the master's 130 × 66 units; place it with `at`.
const markSrc = fs.readFileSync(path.join(here, 'stayarrwhile-mark.svg'), 'utf8')
const sofaD = markSrc.match(/<path stroke="#ece7da" d="([^"]+)"/)[1]
const sofa = (id, at, stroke = 3) => `<g transform="${at}">
  <defs><linearGradient id="${id}-w" gradientUnits="userSpaceOnUse" x1="2" x2="128"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".1" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="${id}-m" maskUnits="userSpaceOnUse" x="0" y="40" width="130" height="30"><rect x="0" y="40" width="130" height="30" fill="url(#${id}-w)"/></mask></defs>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${stroke}">
    <g class="bob"><path stroke="${C.cream}" d="${sofaD}"/></g>
    <g mask="url(#${id}-m)"><path class="drift" stroke="${C.sea}" d="${swell(-35, 205, 59, 3.5, 40)}"/></g>
  </g>
</g>`

// ---------------------------------------------------------------------------
// 1. The hero: the stacked lockup with its tagline, on a night sea.
// ---------------------------------------------------------------------------
function hero() {
  const W = 1280, H = 560
  const src = fs.readFileSync(path.join(here, 'stayarrwhile-lockup-stacked-tagline.svg'), 'utf8')
  const [, lw, lh] = src.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number)
  let inner = src.replace(/^[\s\S]*?<\/title>/, '').replace(/<\/svg>\s*$/, '')
  // The master's sofa and wave become the animated ones.
  const sofaGroup = inner.match(/<g transform="(translate\([^)]*\) scale\([^)]*\))"><g fill="none"[\s\S]*?<\/g><\/g>/)
  if (!sofaGroup) throw new Error('the lockup master changed: no sofa group found')
  inner = inner.replace(sofaGroup[0], sofa('hs', sofaGroup[1]))
  const s = 1.22, x = (W - lw * s) / 2, y = (H - lh * s) / 2 - 6
  const body = `${card(W, H, 'h')}
<defs><radialGradient id="glow" cx="50%" cy="42%" r="38%"><stop offset="0" stop-color="${C.sea}" stop-opacity=".09"/><stop offset="1" stop-color="${C.sea}" stop-opacity="0"/></radialGradient></defs>
<g clip-path="url(#h-clip)">
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  ${stars(W, H * 0.8, 190, 7, (px, py) => Math.abs(px - W / 2) < 380 && py > 40 && py < 500)}
  <g mask="url(#h-fade)" fill="none" stroke="${C.sea}" stroke-linecap="round">
    <path class="s1" d="${swell(-240, W + 240, 500, 5, 120)}" stroke-width="2.4" stroke-opacity=".32"/>
    <path class="s2" d="${swell(-300, W + 300, 518, 4, 150)}" stroke-width="1.6" stroke-opacity=".18"/>
    <path class="s3" d="${swell(-380, W + 380, 534, 3, 190)}" stroke-width="1.2" stroke-opacity=".1"/>
  </g>
  <g transform="translate(${f2(x)} ${f2(y)}) scale(${s})">${inner}</g>
</g>
${frame(W, H)}`
  const css = `${baseCss}
.s1{animation:d120 9s linear infinite}.s2{animation:d150 13s linear infinite}.s3{animation:d190 18s linear infinite}
@keyframes d120{to{transform:translateX(-120px)}}@keyframes d150{to{transform:translateX(-150px)}}@keyframes d190{to{transform:translateX(-190px)}}`
  return svg({
    w: W, h: H, css, body,
    title: 'StayArrwhile. Drop anchor. Stay a while.',
    desc: 'A line-drawn sofa floats on a teal wave under a starry sky, above the name stayarrwhile, with "arr" in brass italic and the i drawn as a brass anchor. Below: Drop anchor. Stay a while.',
  })
}

// ---------------------------------------------------------------------------
// 2. Private by design: sonar from the sofa stops at the walls of your server.
// ---------------------------------------------------------------------------
function privacy() {
  const W = 1280, H = 560
  const bx = 70, by = 64, bw = 540, bh = 432, scx = bx + bw / 2, scy = by + bh / 2 + 10
  const rings = [0, 1, 2, 3].map((i) => `<circle class="ring r${i}" cx="${scx}" cy="${scy}" r="300" fill="none" stroke="${C.sea}" stroke-width="2.2"/>`).join('')
  const label = status('■', 'YOUR SERVER', 22, bx + 44, by + 8, { fill: C.brass })
  const chip = (x, y, word) => {
    const t = status('●', word, 24, x + 22, y + 34, { fill: C.sea, tracking: 0.06 })
    const w = t.width + 44
    return { w, el: `<rect x="${x}" y="${y}" width="${f2(w)}" height="50" rx="25" fill="${C.sea}" fill-opacity=".07" stroke="${C.sea}" stroke-opacity=".5"/>${t.el}` }
  }
  const rx = 680
  const c1 = chip(rx, 396, 'SIGNED CHECKSUMS'), c2 = chip(rx + c1.w + 12, 396, 'SBOM')
  const c3 = chip(rx, 458, 'NO TELEMETRY'), c4 = chip(rx + c3.w + 12, 458, 'NON-ROOT')
  const zero = text(F.big, '0', 250, rx - 6, 262, { fill: C.cream })
  const body = `${card(W, H, 'p')}
<defs>
  <clipPath id="box"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="22"/></clipPath>
  <radialGradient id="pglow"><stop offset="0" stop-color="${C.sea}" stop-opacity=".14"/><stop offset="1" stop-color="${C.sea}" stop-opacity="0"/></radialGradient>
</defs>
<g clip-path="url(#p-clip)">
  ${stars(W, H, 60, 23, (px) => px < 650)}
  <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="22" fill="${C.ink}" fill-opacity=".55"/>
  <g clip-path="url(#box)"><circle cx="${scx}" cy="${scy}" r="250" fill="url(#pglow)"/>${rings}</g>
  <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="22" fill="none" stroke="${C.brass}" stroke-width="2.2" stroke-dasharray="12 9" stroke-opacity=".7"/>
  <rect x="${bx + 30}" y="${by - 16}" width="${f2(label.width + 28)}" height="32" fill="#0d1d1c"/>
  ${label.el}
  ${sofa('ps', `translate(${scx - 117} ${scy - 66}) scale(1.8)`, 2.6)}
  ${zero.el}
  ${text(F.italic, 'packets out', 46, rx + zero.width + 14, 262, { fill: C.brass }).el}
  ${text(F.serif, 'A fresh install sends nothing,', 34, rx, 324, { fill: C.cream }).el}
  ${text(F.serif, 'not even a DNS lookup.', 34, rx, 366, { fill: C.muted }).el}
  ${c1.el}${c2.el}${c3.el}${c4.el}
</g>
${frame(W, H)}`
  const css = `${baseCss}
.ring{transform-box:view-box;transform-origin:${scx}px ${scy}px;opacity:0;animation:ping 6s cubic-bezier(.2,.6,.4,1) infinite}
.r0{transform:scale(.42);opacity:.5}.r1{animation-delay:1.5s;transform:scale(.72);opacity:.3}.r2{animation-delay:3s;transform:scale(1.02);opacity:.15}.r3{animation-delay:4.5s}
@keyframes ping{0%{transform:scale(.2);opacity:.9}70%{opacity:.3}100%{transform:scale(1.25);opacity:0}}`
  return svg({
    w: W, h: H, css, body,
    title: 'Private by design',
    desc: 'The sofa on its wave inside a box marked Your server, its sonar rings stopping at the walls. Zero packets out: a fresh install sends nothing, not even a DNS lookup. Signed checksums, SBOM, no telemetry, non-root.',
  })
}

// ---------------------------------------------------------------------------
// 3. The voyage: four ports from today to v1.0.
// ---------------------------------------------------------------------------
function voyage() {
  const W = 1280, H = 392, sea = 158
  const ports = [
    { x: 190, st: '● DOCKED', col: C.sea, v: 'v0.4.0', t: 'The autopilot' },
    { x: 490, st: '○ NEXT', col: C.brass, v: 'v0.4.1 – v0.6', t: 'More hands-off' },
    { x: 790, st: '○ AHEAD', col: C.muted, v: 'v0.7.0', t: 'Friends aboard' },
    { x: 1090, st: '○ LANDFALL', col: C.brass, v: 'v1.0', t: 'Open to all' },
  ]
  const labels = ports.map((p, i) =>
    status(p.st[0], p.st.slice(2), 22, p.x, sea + 70, { fill: p.col, anchor: 'middle' }).el +
    text(F.serif, p.v, i === 1 ? 44 : 52, p.x, sea + 132, { fill: C.cream, anchor: 'middle' }).el +
    text(F.italic, p.t, 34, p.x, sea + 180, { fill: C.muted, anchor: 'middle' }).el).join('')
  const dots = ports.map((p, i) => i === 0
    ? '' // the sofa itself marks the port it's docked at
    : i === 3
      ? `<circle class="beacon" cx="${p.x}" cy="${sea}" r="34" fill="url(#bglow)"/><circle cx="${p.x}" cy="${sea}" r="11" fill="${C.ink}" stroke="${C.brass}" stroke-width="3.2"/><circle cx="${p.x}" cy="${sea}" r="4" fill="${C.brass}"/>`
      : `<circle cx="${p.x}" cy="${sea}" r="9" fill="${C.ink}" stroke="${C.brass}" stroke-opacity=".8" stroke-width="3"/>`).join('')
  const body = `${card(W, H, 'v')}
<defs><radialGradient id="bglow"><stop offset="0" stop-color="${C.brass}" stop-opacity=".5"/><stop offset="1" stop-color="${C.brass}" stop-opacity="0"/></radialGradient></defs>
<g clip-path="url(#v-clip)">
  ${stars(W, 130, 80, 41, (px, py) => Math.abs(px - 190) < 110 && py > 50)}
  <g mask="url(#v-fade)" fill="none" stroke="${C.sea}" stroke-linecap="round">
    <path class="vs1" d="${swell(-200, W + 200, sea + 18, 4, 100)}" stroke-width="2" stroke-opacity=".24"/>
  </g>
  <line x1="40" y1="${sea}" x2="${ports[0].x - 70}" y2="${sea}" stroke="${C.sea}" stroke-width="4" stroke-linecap="round" stroke-opacity=".9"/>
  <line class="route" x1="${ports[0].x + 74}" y1="${sea}" x2="${ports[3].x}" y2="${sea}" stroke="${C.brass}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 14" stroke-opacity=".85"/>
  ${dots}
  ${sofa('vs', `translate(${ports[0].x - 78} ${sea - 73}) scale(1.2)`, 2.8)}
  ${labels}
</g>
${frame(W, H)}`
  const css = `${baseCss}
.route{animation:route 1.6s linear infinite}@keyframes route{to{stroke-dashoffset:-16}}
.beacon{transform-box:view-box;transform-origin:${ports[3].x}px ${sea}px;animation:beacon 3.2s ease-in-out infinite}
@keyframes beacon{0%,100%{transform:scale(.8);opacity:.5}50%{transform:scale(1.3);opacity:1}}
.vs1{animation:d100 8s linear infinite}@keyframes d100{to{transform:translateX(-100px)}}`
  return svg({
    w: W, h: H, css, body,
    title: 'The voyage to v1.0',
    desc: 'The sofa on its wave at the first port. Docked: v0.4.0, the autopilot. Next: v0.4.1 to v0.6, more hands-off. Ahead: v0.7.0, friends aboard. Landfall: v1.0, open to all.',
  })
}

const jobs = { 'hero.svg': hero, 'private.svg': privacy, 'voyage.svg': voyage }
const only = process.argv.slice(2)
for (const [name, make] of Object.entries(jobs)) {
  if (only.length && !only.some((o) => name.startsWith(o))) continue
  const s = make()
  fs.writeFileSync(path.join(out, name), s)
  console.log(`${name} ${Math.round(Buffer.byteLength(s) / 1024)} KB`)
}
