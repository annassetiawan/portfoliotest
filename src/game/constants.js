// Virtual pixel resolution of the room. The canvas is rendered at this size
// and scaled up with image-rendering: pixelated for the crisp retro look.
export const TILE = 16
export const COLS = 22
export const ROWS = 15
export const W = COLS * TILE // 352
export const H = ROWS * TILE // 240

export const WALL_BOTTOM = 48 // wall band occupies y: 0..48

// Walkable area (player feet must stay inside)
export const BOUNDS = { minX: 10, maxX: W - 10, minY: WALL_BOTTOM + 8, maxY: H - 8 }

export const PLAYER_SPEED = 92 // px/s in virtual pixels

export const PALETTE = {
  // room
  floor: '#b3814f',
  floorDark: '#9c6e41',
  floorLine: '#8a5f38',
  wall: '#b25a39',
  wallDark: '#94452b',
  wallMortar: '#7e3a24',
  baseboard: '#6e4327',
  baseboardHi: '#8a5733',
  rug: '#2f7d5b',
  rugDark: '#266a4c',
  rugTrim: '#e9c462',
  // generic furniture wood
  wood: '#8a5a33',
  woodHi: '#a06b3d',
  woodDark: '#6f4626',
  // ui-ish
  gold: '#e9c462',
  green: '#5fd38a',
}
