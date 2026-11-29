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
// The flat ink panel every card sits on.
const card = (w, h, id) => `<defs>
  <clipPath id="${id}-clip"><rect width="${w}" height="${h}" rx="24"/></clipPath>
  <linearGradient id="${id}-edge" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".15" stop-color="#fff"/><stop offset=".85" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="${id}-fade"><rect width="${w}" height="${h}" fill="url(#${id}-edge)"/></mask>
</defs>
<rect width="${w}" height="${h}" rx="24" fill="${C.ink}"/>`
const frame = (w, h) => `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="23.5" fill="none" stroke="${C.cream}" stroke-opacity=".12"/>`
const baseCss = `.bob{transform-box:fill-box;transform-origin:50% 100%;animation:bob 6s ease-in-out infinite}
@keyframes bob{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-1px) rotate(-1.2deg)}50%{transform:translateY(-2px) rotate(0)}75%{transform:translateY(-1px) rotate(1.2deg)}}
.drift{animation:drift 4.2s linear infinite}
@keyframes drift{to{transform:translateX(-40px)}}`

// The sofa on its wave, from the mark master, with the sofa bobbing and the sea
// drifting under it. Drawn in the master's 130 × 66 units; place it with `at`.
const markSrc = fs.readFileSync(path.join(here, 'stayarrwhile-mark.svg'), 'utf8')
const sofaD = markSrc.match(/<path stroke="#ece7da" d="([^"]+)"/)[1]
const sofa = (id, at, stroke = 3, bob = true) => `<g transform="${at}">
  <defs><linearGradient id="${id}-w" gradientUnits="userSpaceOnUse" x1="2" x2="128"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".1" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="${id}-m" maskUnits="userSpaceOnUse" x="0" y="40" width="130" height="30"><rect x="0" y="40" width="130" height="30" fill="url(#${id}-w)"/></mask></defs>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${stroke}">
    <g${bob ? ' class="bob"' : ''}><path stroke="${C.cream}" d="${sofaD}"/></g>
    <g mask="url(#${id}-m)"><path class="drift" stroke="${C.sea}" d="${swell(-35, 205, 59, 3.5, 40)}"/></g>
  </g>
</g>`

// ---------------------------------------------------------------------------
// 1. The hero: the stacked lockup with its tagline, on a flat ink panel.
// ---------------------------------------------------------------------------
function hero() {
  const W = 1000, H = 500
  const src = fs.readFileSync(path.join(here, 'stayarrwhile-lockup-stacked-tagline.svg'), 'utf8')
  const [, lw, lh] = src.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number)
  let inner = src.replace(/^[\s\S]*?<\/title>/, '').replace(/<\/svg>\s*$/, '')
  // The master's sofa and wave become the animated ones.
  const sofaGroup = inner.match(/<g transform="(translate\([^)]*\) scale\([^)]*\))"><g fill="none"[\s\S]*?<\/g><\/g>/)
  if (!sofaGroup) throw new Error('the lockup master changed: no sofa group found')
  inner = inner.replace(sofaGroup[0], sofa('hs', sofaGroup[1], 3, false))
  const s = 1.1, x = (W - lw * s) / 2, y = (H - lh * s) / 2
  const body = `${card(W, H, 'h')}
<g clip-path="url(#h-clip)">
  <g transform="translate(${f2(x)} ${f2(y)}) scale(${s})">${inner}</g>
</g>
${frame(W, H)}`
  const css = baseCss
  return svg({
    w: W, h: H, css, body,
    title: 'StayArrwhile. Drop anchor. Stay a while.',
    desc: 'A line-drawn sofa floats on a teal wave above the name stayarrwhile, with "arr" in brass italic and the i drawn as a brass anchor. Below: Drop anchor. Stay a while.',
  })
}

// ---------------------------------------------------------------------------
// 2. The voyage: four ports from today to v1.0.
// ---------------------------------------------------------------------------
function voyage() {
  const W = 1280, H = 392, sea = 158
  const ports = [
    { x: 190, st: '● DOCKED', col: C.sea, v: 'v0.4.1', t: 'Many at once' },
    { x: 490, st: '○ NEXT', col: C.brass, v: 'v0.4.2 – v0.6', t: 'Follow a person' },
    { x: 790, st: '○ AHEAD', col: C.muted, v: 'v0.7', t: 'Public beta' },
    { x: 1090, st: '○ LANDFALL', col: C.brass, v: 'v1.0', t: 'Stable release' },
  ]
  const labels = ports.map((p, i) =>
    status(p.st[0], p.st.slice(2), 22, p.x, sea + 70, { fill: p.col, anchor: 'middle' }).el +
    text(F.serif, p.v, i === 1 ? 44 : 52, p.x, sea + 132, { fill: C.cream, anchor: 'middle' }).el +
    text(F.italic, p.t, 34, p.x, sea + 180, { fill: C.muted, anchor: 'middle' }).el).join('')
  const dots = ports.map((p, i) => i === 0
    ? '' // the sofa itself marks the port it's docked at
    : i === 3
      ? `<circle cx="${p.x}" cy="${sea}" r="11" fill="${C.ink}" stroke="${C.brass}" stroke-width="3.2"/><circle cx="${p.x}" cy="${sea}" r="4" fill="${C.brass}"/>`
      : `<circle cx="${p.x}" cy="${sea}" r="9" fill="${C.ink}" stroke="${C.brass}" stroke-opacity=".8" stroke-width="3"/>`).join('')
  const body = `${card(W, H, 'v')}
<g clip-path="url(#v-clip)">
  <line x1="40" y1="${sea}" x2="${ports[0].x - 70}" y2="${sea}" stroke="${C.sea}" stroke-width="4" stroke-linecap="round" stroke-opacity=".9"/>
  <line class="route" x1="${ports[0].x + 74}" y1="${sea}" x2="${ports[3].x}" y2="${sea}" stroke="${C.brass}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 14" stroke-opacity=".85"/>
  ${dots}
  ${sofa('vs', `translate(${ports[0].x - 78} ${sea - 73}) scale(1.2)`, 2.8)}
  ${labels}
</g>
${frame(W, H)}`
  const css = `${baseCss}
.route{animation:route 1.6s linear infinite}@keyframes route{to{stroke-dashoffset:-16}}`
  return svg({
    w: W, h: H, css, body,
    title: 'The voyage to v1.0',
    desc: 'The sofa on its wave at the first port. Docked: v0.4.1, many at once. Next: v0.4.2 to v0.6, follow a person. Ahead: v0.7, the public beta, code open. Landfall: v1.0, the stable release.',
  })
}

const jobs = { 'hero.svg': hero, 'voyage.svg': voyage }
const only = process.argv.slice(2)
for (const [name, make] of Object.entries(jobs)) {
  if (only.length && !only.some((o) => name.startsWith(o))) continue
  const s = make()
  fs.writeFileSync(path.join(out, name), s)
  console.log(`${name} ${Math.round(Buffer.byteLength(s) / 1024)} KB`)
}
