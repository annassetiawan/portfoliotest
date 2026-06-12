import { W, H, WALL_BOTTOM, PALETTE as P } from './constants.js'

// ---------------------------------------------------------------------------
// Interactable objects. `solid` blocks movement, `zone` (derived) triggers the
// interact prompt, `anchor` is where the floating prompt bubble appears.
// ---------------------------------------------------------------------------
export const ITEMS = [
  {
    id: 'projects',
    quest: 'Snoop on the desk monitor',
    title: 'Annas’ Desk',
    subtitle: 'Projects',
    solid: { x: 30, y: 88, w: 60, h: 28 },
    anchor: { x: 60, y: 60 },
    sortY: 120,
  },
  {
    id: 'cases',
    quest: 'Browse the bookshelf',
    title: 'Bookshelf',
    subtitle: 'Case Studies',
    solid: { x: 94, y: 44, w: 44, h: 18 },
    anchor: { x: 116, y: 0 },
    sortY: 62,
  },
  {
    id: 'skills',
    quest: 'Peek at the work table',
    title: 'Work Table',
    subtitle: 'Skills',
    solid: { x: 140, y: 104, w: 76, h: 30 },
    anchor: { x: 178, y: 92 },
    sortY: 136,
  },
  {
    id: 'about',
    quest: 'Flop onto the comfy sofa',
    title: 'Comfy Sofa',
    subtitle: 'About Annas',
    solid: { x: 262, y: 94, w: 68, h: 26 },
    anchor: { x: 296, y: 76 },
    sortY: 124,
  },
  {
    id: 'resume',
    quest: 'Open the cabinet drawers',
    title: 'Cabinet',
    subtitle: 'Resume',
    solid: { x: 288, y: 44, w: 40, h: 18 },
    anchor: { x: 308, y: 4 },
    sortY: 62,
  },
  {
    id: 'contact',
    quest: 'Check the mailbox',
    title: 'Mailbox',
    subtitle: 'Contact',
    solid: { x: 38, y: 166, w: 20, h: 10 },
    anchor: { x: 47, y: 138 },
    sortY: 178,
  },
  {
    id: 'cat',
    title: 'Pixel the Cat',
    subtitle: '???',
    solid: { x: 164, y: 174, w: 22, h: 8 },
    anchor: { x: 175, y: 158 },
    sortY: 184,
    secret: true,
  },
]

const DECOR_SOLIDS = [
  { x: 12, y: 72, w: 16, h: 8 }, // plant top-left
  { x: 14, y: 206, w: 16, h: 8 }, // plant bottom-left
  { x: 326, y: 206, w: 16, h: 8 }, // plant bottom-right
  { x: 276, y: 136, w: 40, h: 14 }, // coffee table
]

export const SOLIDS = [...ITEMS.map((i) => i.solid), ...DECOR_SOLIDS]

const ZONE_PAD = 22
export function itemZone(item) {
  const s = item.solid
  return { x: s.x - ZONE_PAD, y: s.y - ZONE_PAD, w: s.w + ZONE_PAD * 2, h: s.h + ZONE_PAD * 2 }
}

// ---------------------------------------------------------------------------
// drawing helpers
// ---------------------------------------------------------------------------
function rect(ctx, x, y, w, h, c) {
  ctx.fillStyle = c
  ctx.fillRect(x, y, w, h)
}

const LIGHT_COLORS = ['#ffd166', '#ef767a', '#6fe3a0', '#7cc2ff', '#f4a0e0']

// deterministic pseudo-random for static speckles
function hash(x, y) {
  let n = x * 374761393 + y * 668265263
  n = (n ^ (n >> 13)) * 1274126177
  return ((n ^ (n >> 16)) >>> 0) / 4294967295
}

// ---------------------------------------------------------------------------
// static room: floor, walls, rug, wall decor
// ---------------------------------------------------------------------------
export function drawBase(ctx, t) {
  // --- floor: long warm wood planks ---
  rect(ctx, 0, WALL_BOTTOM, W, H - WALL_BOTTOM, P.floor)
  for (let y = WALL_BOTTOM; y < H; y += 8) {
    const row = (y - WALL_BOTTOM) / 8
    // subtle per-plank tint variation
    ctx.globalAlpha = 0.16
    for (let x = (row % 3) * 24 - 72; x < W; x += 72) {
      const v = hash(x + 7, y)
      if (v > 0.55) rect(ctx, x, y, 72, 8, v > 0.78 ? '#d9a468' : '#8a5f38')
    }
    ctx.globalAlpha = 0.3
    rect(ctx, 0, y + 7, W, 1, P.floorLine)
    for (let x = (row % 3) * 24; x < W; x += 72) {
      rect(ctx, x, y, 1, 8, P.floorLine)
      if (hash(x, y) > 0.85) rect(ctx, x + 30, y + 3, 3, 1, P.floorDark)
    }
    ctx.globalAlpha = 1
  }

  // --- back wall: bricks ---
  rect(ctx, 0, 0, W, WALL_BOTTOM - 6, P.wall)
  for (let y = 0; y < WALL_BOTTOM - 6; y += 8) {
    rect(ctx, 0, y + 7, W, 1, P.wallMortar)
    const off = ((y / 8) % 2) * 12
    for (let x = off; x < W; x += 24) {
      rect(ctx, x, y, 1, 8, P.wallMortar)
      if (hash(x, y) > 0.8) rect(ctx, x + 4, y + 2, 6, 2, P.wallDark)
    }
  }
  // baseboard
  rect(ctx, 0, WALL_BOTTOM - 6, W, 6, P.baseboard)
  rect(ctx, 0, WALL_BOTTOM - 6, W, 1, P.baseboardHi)

  // --- string lights along the top ---
  ctx.strokeStyle = '#3a2417'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(0, 3)
  for (let x = 0; x <= W; x += 8) ctx.lineTo(x, 3 + Math.sin(x * 0.12) * 1.5 + 1.5)
  ctx.stroke()
  for (let i = 0, x = 10; x < W; x += 22, i++) {
    const c = LIGHT_COLORS[i % LIGHT_COLORS.length]
    const on = Math.sin(t * 2.4 + i * 1.7) > -0.4
    const y = 5 + Math.sin(x * 0.12) * 1.5
    ctx.globalAlpha = on ? 1 : 0.35
    rect(ctx, x, y, 2, 3, c)
    if (on) {
      ctx.globalAlpha = 0.22
      rect(ctx, x - 1, y - 1, 4, 5, c)
    }
    ctx.globalAlpha = 1
  }

  drawWindow(ctx, 24, 8)
  drawWallShelves(ctx, 148, 12)
  drawNeonSign(ctx, 204, 8, t)
  drawRug(ctx, 120, 150, 104, 66)
  drawDoormat(ctx, 158, 222)
}

function drawWindow(ctx, x, y) {
  rect(ctx, x - 3, y - 3, 58, 36, '#5e3a22') // frame
  rect(ctx, x, y, 52, 30, '#9bd1e8') // sky
  rect(ctx, x, y + 18, 52, 12, '#79b95f') // grass
  rect(ctx, x + 38, y + 4, 7, 7, '#ffe08a') // sun
  rect(ctx, x + 6, y + 21, 3, 3, '#e96a8d') // flowers
  rect(ctx, x + 20, y + 24, 3, 3, '#f4c34f')
  rect(ctx, x + 40, y + 22, 3, 3, '#e96a8d')
  rect(ctx, x + 25, y, 2, 30, '#5e3a22') // cross bars
  rect(ctx, x, y + 14, 52, 2, '#5e3a22')
  // sill with tiny pot
  rect(ctx, x - 4, y + 30, 60, 4, '#6e4327')
  rect(ctx, x + 8, y + 26, 6, 4, '#c4633e')
  rect(ctx, x + 9, y + 23, 4, 3, '#4fae6d')
}

function drawWallShelves(ctx, x, y) {
  const pots = ['#c4633e', '#5a8fd1', '#caa84e']
  for (let s = 0; s < 2; s++) {
    const sy = y + s * 16
    rect(ctx, x, sy + 10, 48, 3, '#6e4327')
    rect(ctx, x, sy + 10, 48, 1, '#8a5733')
    for (let i = 0; i < 3; i++) {
      const px = x + 4 + i * 16
      rect(ctx, px + 1, sy + 6, 6, 4, pots[(i + s) % 3])
      rect(ctx, px + 2, sy + 2, 4, 4, '#4fae6d')
      rect(ctx, px + 3, sy, 2, 2, '#6fd38a')
    }
  }
}

function drawNeonSign(ctx, x, y, t) {
  rect(ctx, x - 2, y - 2, 76, 30, '#1b3526')
  rect(ctx, x - 2, y - 2, 76, 2, '#caa84e')
  rect(ctx, x - 2, y + 26, 76, 2, '#caa84e')
  rect(ctx, x - 2, y - 2, 2, 30, '#caa84e')
  rect(ctx, x + 72, y - 2, 2, 30, '#caa84e')
  const pulse = 0.75 + Math.sin(t * 3) * 0.25
  ctx.save()
  ctx.textAlign = 'center'
  ctx.font = 'bold 9px monospace'
  ctx.shadowColor = '#6fe3a0'
  ctx.shadowBlur = 4 * pulse
  ctx.fillStyle = '#8dffbe'
  ctx.fillText('ANNAS', x + 36, y + 10)
  ctx.shadowColor = '#f4a0e0'
  ctx.fillStyle = '#ffb8ec'
  ctx.font = 'bold 7px monospace'
  ctx.fillText('UI · UX STUDIO', x + 36, y + 21)
  ctx.restore()
}

function drawRug(ctx, x, y, w, h) {
  rect(ctx, x, y, w, h, P.rugTrim)
  rect(ctx, x + 3, y + 3, w - 6, h - 6, P.rug)
  for (let i = 0; i < 5; i++) {
    rect(ctx, x + 12 + i * 18, y + h / 2 - 2, 4, 4, P.rugDark)
    rect(ctx, x + 20 + i * 18, y + 12, 3, 3, P.rugTrim)
    rect(ctx, x + 16 + i * 18, y + h - 16, 3, 3, P.rugTrim)
  }
}

function drawDoormat(ctx, x, y) {
  rect(ctx, x, y, 44, 14, '#a4774a')
  rect(ctx, x + 2, y + 2, 40, 10, '#c2925e')
  ctx.fillStyle = '#7a5430'
  ctx.font = 'bold 6px monospace'
  ctx.textAlign = 'center'
  ctx.fillText('HELLO', x + 22, y + 9)
}

// ---------------------------------------------------------------------------
// furniture (depth-sorted with the player)
// ---------------------------------------------------------------------------
function drawDesk(ctx, t) {
  // legs
  rect(ctx, 33, 110, 5, 9, P.woodDark)
  rect(ctx, 82, 110, 5, 9, P.woodDark)
  // body
  rect(ctx, 30, 86, 60, 26, P.wood)
  rect(ctx, 30, 86, 60, 5, P.woodHi)
  rect(ctx, 30, 110, 60, 2, P.woodDark)
  // monitor
  rect(ctx, 52, 84, 16, 3, '#2c2c34') // stand base
  rect(ctx, 58, 80, 4, 5, '#2c2c34')
  rect(ctx, 46, 60, 28, 21, '#2c2c34')
  rect(ctx, 48, 62, 24, 16, '#10243a')
  // little "design tool" UI on screen, with a blinking cursor
  rect(ctx, 49, 63, 24 - 2, 3, '#1d3d5e')
  rect(ctx, 50, 68, 8, 8, '#7c6cf0')
  rect(ctx, 60, 68, 10, 3, '#4cc2a8')
  rect(ctx, 60, 73, 7, 3, '#f0a35c')
  if (Math.sin(t * 4) > 0) rect(ctx, 68, 73, 2, 3, '#e9ecf5')
  // keyboard + mug + tablet
  rect(ctx, 50, 92, 20, 6, '#3a3a44')
  rect(ctx, 52, 93, 16, 2, '#5a5a68')
  rect(ctx, 78, 90, 7, 7, '#d96a4f')
  rect(ctx, 85, 92, 2, 3, '#d96a4f')
  rect(ctx, 34, 92, 10, 12, '#e9e4d6')
  rect(ctx, 35, 93, 8, 10, '#c9d6e8')
}

function drawBookshelf(ctx) {
  rect(ctx, 94, 2, 44, 60, P.woodDark)
  rect(ctx, 96, 4, 40, 56, P.wood)
  const spines = ['#e06c9f', '#7c6cf0', '#4cc2a8', '#f0c75e', '#e8985a', '#7cc2ff']
  for (let s = 0; s < 3; s++) {
    const sy = 8 + s * 17
    rect(ctx, 96, sy + 13, 40, 3, P.woodDark)
    for (let b = 0; b < 7; b++) {
      const bh = 9 + ((b * 7 + s * 3) % 4)
      rect(ctx, 99 + b * 5, sy + 13 - bh, 4, bh, spines[(b + s * 2) % spines.length])
    }
  }
  rect(ctx, 94, 0, 44, 3, P.woodHi)
}

function drawWorkTable(ctx) {
  rect(ctx, 143, 128, 5, 8, P.woodDark)
  rect(ctx, 208, 128, 5, 8, P.woodDark)
  rect(ctx, 140, 102, 76, 28, P.wood)
  rect(ctx, 140, 102, 76, 5, P.woodHi)
  rect(ctx, 140, 128, 76, 2, P.woodDark)
  // succulents being potted
  const pots = ['#c4633e', '#5a8fd1', '#caa84e']
  for (let i = 0; i < 3; i++) {
    const px = 146 + i * 18
    rect(ctx, px, 96, 10, 8, pots[i])
    rect(ctx, px + 2, 90, 6, 6, '#4fae6d')
    rect(ctx, px + 3, 87, 4, 4, '#6fd38a')
  }
  // color swatches + sketchbook
  rect(ctx, 200, 108, 12, 9, '#f1ead7')
  rect(ctx, 201, 109, 4, 3, '#e06c9f')
  rect(ctx, 206, 109, 4, 3, '#4cc2a8')
  rect(ctx, 201, 113, 4, 3, '#7c6cf0')
  rect(ctx, 168, 110, 16, 12, '#f1ead7')
  rect(ctx, 170, 112, 12, 1, '#9aa4b5')
  rect(ctx, 170, 115, 9, 1, '#9aa4b5')
  rect(ctx, 170, 118, 11, 1, '#9aa4b5')
}

function drawSofa(ctx) {
  // back
  rect(ctx, 262, 84, 68, 16, '#2f7d5b')
  rect(ctx, 262, 84, 68, 3, '#3e966f')
  // arms
  rect(ctx, 258, 92, 8, 26, '#2f7d5b')
  rect(ctx, 326, 92, 8, 26, '#2f7d5b')
  rect(ctx, 258, 92, 8, 3, '#3e966f')
  rect(ctx, 326, 92, 8, 3, '#3e966f')
  // seat cushions
  rect(ctx, 266, 100, 30, 16, '#3e966f')
  rect(ctx, 297, 100, 30, 16, '#3e966f')
  rect(ctx, 266, 113, 61, 5, '#266a4c')
  // pillow
  rect(ctx, 270, 92, 12, 10, '#e9c462')
  rect(ctx, 272, 94, 8, 6, '#f4d685')
  // feet
  rect(ctx, 262, 118, 4, 4, P.woodDark)
  rect(ctx, 326, 118, 4, 4, P.woodDark)
}

function drawCoffeeTable(ctx) {
  rect(ctx, 278, 146, 4, 6, P.woodDark)
  rect(ctx, 310, 146, 4, 6, P.woodDark)
  rect(ctx, 276, 132, 40, 16, P.wood)
  rect(ctx, 276, 132, 40, 4, P.woodHi)
  rect(ctx, 282, 136, 10, 8, '#f1ead7') // open book
  rect(ctx, 287, 136, 1, 8, '#9aa4b5')
  rect(ctx, 300, 137, 6, 6, '#d96a4f') // mug
}

function drawCabinet(ctx) {
  rect(ctx, 288, 12, 40, 50, P.woodDark)
  rect(ctx, 290, 14, 36, 46, P.wood)
  for (let d = 0; d < 3; d++) {
    const dy = 18 + d * 14
    rect(ctx, 292, dy, 32, 11, P.woodHi)
    rect(ctx, 292, dy + 10, 32, 1, P.woodDark)
    rect(ctx, 305, dy + 4, 6, 3, '#e9c462')
  }
  // trophy on top
  rect(ctx, 296, 4, 8, 6, '#e9c462')
  rect(ctx, 298, 10, 4, 3, '#caa84e')
  // tiny plant on top
  rect(ctx, 314, 6, 7, 6, '#c4633e')
  rect(ctx, 316, 2, 4, 4, '#4fae6d')
}

function drawMailbox(ctx, t) {
  rect(ctx, 46, 156, 4, 22, P.woodDark) // post
  rect(ctx, 36, 144, 24, 14, '#d14b4b') // box
  rect(ctx, 36, 144, 24, 3, '#e87070')
  rect(ctx, 40, 149, 14, 6, '#f1ead7') // envelope slot
  rect(ctx, 40, 149, 14, 1, '#c9b89a')
  // flag waves when you're nearby? keep it up, it's cute
  rect(ctx, 58, 138, 2, 8, '#e9c462')
  rect(ctx, 60, 138, 5, 4, '#e9c462')
  if (Math.sin(t * 3) > 0.3) rect(ctx, 60, 137, 5, 1, '#f4d685')
}

function drawCat(ctx, t) {
  const breathe = Math.sin(t * 2.2) > 0 ? 1 : 0
  const y = 174 - breathe
  // curled sleeping cat
  rect(ctx, 166, y, 20, 8 + breathe, '#e8985a')
  rect(ctx, 168, y - 2, 16, 3, '#e8985a')
  rect(ctx, 170, y - 1, 3, 2, '#c97a3e') // stripes
  rect(ctx, 176, y + 1, 3, 2, '#c97a3e')
  rect(ctx, 181, y - 1, 3, 2, '#c97a3e')
  // head
  rect(ctx, 162, y, 7, 7, '#e8985a')
  rect(ctx, 162, y - 2, 2, 3, '#e8985a') // ears
  rect(ctx, 166, y - 2, 2, 3, '#e8985a')
  rect(ctx, 163, y + 3, 4, 1, '#3a2417') // closed eyes
  // tail wrapped around
  rect(ctx, 184, y + 5, 4, 3, '#c97a3e')
  // zzz
  if (Math.sin(t * 1.5) > -0.2) {
    ctx.fillStyle = '#fff6da'
    ctx.font = 'bold 6px monospace'
    ctx.textAlign = 'left'
    ctx.fillText('z', 188, y - 4 - Math.sin(t * 1.5) * 2)
    ctx.fillText('z', 192, y - 9 - Math.sin(t * 1.5) * 2)
  }
}

function drawPlant(ctx, x, y, big) {
  const s = big ? 1.3 : 1
  rect(ctx, x, y, 16 * s, 10 * s, '#c4633e')
  rect(ctx, x + 1, y, 14 * s, 2, '#da7a52')
  const cx = x + 8 * s
  rect(ctx, cx - 7, y - 8, 6, 7, '#3e966f')
  rect(ctx, cx + 1, y - 9, 6, 8, '#4fae6d')
  rect(ctx, cx - 3, y - 14, 6, 9, '#6fd38a')
  rect(ctx, cx - 1, y - 17, 3, 5, '#4fae6d')
}

// ---------------------------------------------------------------------------
export function getSortables() {
  return [
    { sortY: 120, draw: drawDesk },
    { sortY: 62, draw: drawBookshelf },
    { sortY: 136, draw: drawWorkTable },
    { sortY: 124, draw: drawSofa },
    { sortY: 150, draw: drawCoffeeTable },
    { sortY: 62, draw: drawCabinet },
    { sortY: 178, draw: drawMailbox },
    { sortY: 184, draw: drawCat },
    { sortY: 82, draw: (ctx) => drawPlant(ctx, 12, 70, true) },
    { sortY: 216, draw: (ctx) => drawPlant(ctx, 14, 204, false) },
    { sortY: 216, draw: (ctx) => drawPlant(ctx, 326, 204, false) },
  ]
}

// warm vignette overlay for the cozy feel
export function drawVignette(ctx) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05)
  g.addColorStop(0, 'rgba(0,0,0,0)')
  g.addColorStop(1, 'rgba(20,12,6,0.42)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)
}
