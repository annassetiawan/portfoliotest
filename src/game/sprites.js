// Procedural pixel-art character sprites. Each frame is described as rows of
// characters mapped to palette colors, baked into an offscreen canvas once.

const CHAR_PALETTE = {
  h: '#6b4226', // hair
  H: '#54331c', // hair shade
  s: '#f6cfa2', // skin
  e: '#33241a', // eyes
  b: '#3d76b4', // shirt
  B: '#2e5d92', // shirt shade
  p: '#39455f', // pants
  o: '#4f3422', // shoes
}

// 10 x 14 pixel frames
const DOWN_STAND = [
  '...hhhh...',
  '..hhhhhh..',
  '.hhhhhhhh.',
  '.hhhhhhhh.',
  '.hssssssh.',
  '.hsessesh.',
  '..ssssss..',
  '..bbbbbb..',
  '.sbbbbbbs.',
  '.sbBbbBbs.',
  '..bbbbbb..',
  '..pppppp..',
  '..pp..pp..',
  '..oo..oo..',
]
const DOWN_A = DOWN_STAND.slice(0, 12).concat(['..pp..p...', '..oo...o..'])
const DOWN_B = DOWN_STAND.slice(0, 12).concat(['...p..pp..', '..o...oo..'])

const UP_STAND = [
  '...hhhh...',
  '..hhhhhh..',
  '.hhhhhhhh.',
  '.hhhhhhhh.',
  '.hhhhhhhh.',
  '.hHhhhhHh.',
  '..hhhhhh..',
  '..bbbbbb..',
  '.sbbbbbbs.',
  '.sbbbbbbs.',
  '..bbbbbb..',
  '..pppppp..',
  '..pp..pp..',
  '..oo..oo..',
]
const UP_A = UP_STAND.slice(0, 12).concat(['..pp..p...', '..oo...o..'])
const UP_B = UP_STAND.slice(0, 12).concat(['...p..pp..', '..o...oo..'])

const SIDE_STAND = [
  '...hhhh...',
  '..hhhhhh..',
  '..hhhhhh..',
  '..hhhhhhh.',
  '..sshhhhh.',
  '..sesshhh.',
  '...ssshh..',
  '..bbbbbb..',
  '..bbbbbB..',
  '..sbbbbB..',
  '..bbbbbb..',
  '..pppppp..',
  '...pppp...',
  '...o..o...',
]
const SIDE_A = SIDE_STAND.slice(0, 12).concat(['..pp.pp...', '..o....o..'])
const SIDE_B = SIDE_STAND.slice(0, 12).concat(['...pppp...', '....oo....'])

function bake(rows, palette) {
  const w = rows[0].length
  const h = rows.length
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const col = palette[row[x]]
      if (!col) continue
      ctx.fillStyle = col
      ctx.fillRect(x, y, 1, 1)
    }
  })
  return c
}

export const SPRITE_W = 10
export const SPRITE_H = 14
export const DRAW_SCALE = 2 // character drawn at 20x28 virtual px

export function buildCharacter() {
  const p = CHAR_PALETTE
  return {
    down: [bake(DOWN_A, p), bake(DOWN_STAND, p), bake(DOWN_B, p), bake(DOWN_STAND, p)],
    up: [bake(UP_A, p), bake(UP_STAND, p), bake(UP_B, p), bake(UP_STAND, p)],
    side: [bake(SIDE_A, p), bake(SIDE_STAND, p), bake(SIDE_B, p), bake(SIDE_STAND, p)],
  }
}

export function drawPlayer(ctx, sprites, player, t) {
  const { x, y, dir, moving, frame } = player
  const w = SPRITE_W * DRAW_SCALE
  const h = SPRITE_H * DRAW_SCALE

  // soft shadow
  ctx.fillStyle = 'rgba(30,18,10,0.28)'
  ctx.beginPath()
  ctx.ellipse(x, y - 1, 9, 3.5, 0, 0, Math.PI * 2)
  ctx.fill()

  const set = dir === 'up' ? sprites.up : dir === 'down' ? sprites.down : sprites.side
  const img = moving ? set[frame % 4] : set[1]
  const bob = moving && frame % 2 === 0 ? -1 : 0
  const idle = !moving ? Math.round(Math.sin(t * 2.2)) * 0 : 0

  ctx.save()
  ctx.imageSmoothingEnabled = false
  if (dir === 'right') {
    ctx.translate(x + w / 2, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(img, 0, y - h + bob + idle, w, h)
  } else {
    ctx.drawImage(img, x - w / 2, y - h + bob + idle, w, h)
  }
  ctx.restore()
}
