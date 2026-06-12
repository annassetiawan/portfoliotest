import { useEffect, useRef, useState } from 'react'
import { W, H, BOUNDS, PLAYER_SPEED } from './constants.js'
import { buildCharacter, drawPlayer } from './sprites.js'
import { ITEMS, SOLIDS, itemZone, drawBase, getSortables, drawVignette } from './world.js'
import { sfx } from './audio.js'

const KEY_DIRS = {
  arrowup: [0, -1], w: [0, -1],
  arrowdown: [0, 1], s: [0, 1],
  arrowleft: [-1, 0], a: [-1, 0],
  arrowright: [1, 0], d: [1, 0],
}

function rectHit(r, x, y, w, h) {
  return x < r.x + r.w && x + w > r.x && y < r.y + r.h && y + h > r.y
}

// player collision box around the feet point
function collides(x, y) {
  const bx = x - 6
  const by = y - 8
  if (x < BOUNDS.minX || x > BOUNDS.maxX || y < BOUNDS.minY || y > BOUNDS.maxY) return true
  for (const s of SOLIDS) if (rectHit(s, bx, by, 12, 8)) return true
  return false
}

export default function Game({ paused, visited, onInteract }) {
  const canvasRef = useRef(null)
  const stickRef = useRef(null)
  const thumbRef = useRef(null)

  const pausedRef = useRef(paused)
  pausedRef.current = paused
  const visitedRef = useRef(visited)
  visitedRef.current = visited
  const interactRef = useRef(onInteract)
  interactRef.current = onInteract

  const [touchUI] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches,
  )

  // shared mutable state between event handlers and the loop
  const ctl = useRef({ keys: {}, joy: { x: 0, y: 0 }, near: null }).current

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.imageSmoothingEnabled = false

    const sprites = buildCharacter()
    const sortables = getSortables()
    const player = { x: 248, y: 200, dir: 'down', moving: false, frame: 1, walkT: 0 }

    const fit = () => {
      const scale = Math.min(window.innerWidth / W, (window.innerHeight - 8) / H)
      const s = scale >= 1 ? Math.floor(scale) : scale
      canvas.style.width = `${W * s}px`
      canvas.style.height = `${H * s}px`
    }
    fit()
    window.addEventListener('resize', fit)

    const tryInteract = () => {
      if (pausedRef.current) return
      if (ctl.near) {
        sfx.open()
        interactRef.current(ctl.near)
      }
    }

    const onKeyDown = (e) => {
      const k = e.key.toLowerCase()
      if (k in KEY_DIRS) {
        ctl.keys[k] = true
        e.preventDefault()
      }
      if ((k === 'e' || k === 'enter' || k === ' ') && !e.repeat) {
        tryInteract()
        if (k === ' ') e.preventDefault()
      }
    }
    const onKeyUp = (e) => {
      ctl.keys[e.key.toLowerCase()] = false
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)

    // --- virtual joystick (touch) ---
    const stick = stickRef.current
    const thumb = thumbRef.current
    let stickId = null
    const setJoy = (e) => {
      const r = stick.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      let dx = (e.clientX - cx) / (r.width / 2)
      let dy = (e.clientY - cy) / (r.height / 2)
      const len = Math.hypot(dx, dy)
      if (len > 1) {
        dx /= len
        dy /= len
      }
      ctl.joy.x = Math.abs(dx) > 0.25 ? dx : 0
      ctl.joy.y = Math.abs(dy) > 0.25 ? dy : 0
      thumb.style.transform = `translate(${dx * 26}px, ${dy * 26}px)`
    }
    const stickDown = (e) => {
      stickId = e.pointerId
      stick.setPointerCapture(e.pointerId)
      setJoy(e)
    }
    const stickMove = (e) => {
      if (e.pointerId === stickId) setJoy(e)
    }
    const stickUp = (e) => {
      if (e.pointerId !== stickId) return
      stickId = null
      ctl.joy.x = 0
      ctl.joy.y = 0
      thumb.style.transform = 'translate(0,0)'
    }
    if (stick) {
      stick.addEventListener('pointerdown', stickDown)
      stick.addEventListener('pointermove', stickMove)
      stick.addEventListener('pointerup', stickUp)
      stick.addEventListener('pointercancel', stickUp)
    }
    const actionBtn = document.getElementById('game-action-btn')
    const onAction = (e) => {
      e.preventDefault()
      tryInteract()
    }
    if (actionBtn) actionBtn.addEventListener('pointerdown', onAction)

    // --- main loop ---
    let raf
    let last = performance.now()
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const t = now / 1000

      // input vector
      let vx = ctl.joy.x
      let vy = ctl.joy.y
      for (const [k, [dx, dy]] of Object.entries(KEY_DIRS)) {
        if (ctl.keys[k]) {
          vx += dx
          vy += dy
        }
      }
      const len = Math.hypot(vx, vy)
      if (len > 1) {
        vx /= len
        vy /= len
      }
      const moving = len > 0.01 && !pausedRef.current

      if (moving) {
        // facing
        if (Math.abs(vx) >= Math.abs(vy)) player.dir = vx < 0 ? 'left' : 'right'
        else player.dir = vy < 0 ? 'up' : 'down'
        // axis-separated movement so we slide along furniture
        const nx = player.x + vx * PLAYER_SPEED * dt
        if (!collides(nx, player.y)) player.x = nx
        const ny = player.y + vy * PLAYER_SPEED * dt
        if (!collides(player.x, ny)) player.y = ny
        player.walkT += dt
        player.frame = Math.floor(player.walkT / 0.14) % 4
      } else {
        player.walkT = 0
        player.frame = 1
      }
      player.moving = moving

      // nearest interactable
      let near = null
      let best = Infinity
      for (const item of ITEMS) {
        const z = itemZone(item)
        if (player.x >= z.x && player.x <= z.x + z.w && player.y >= z.y && player.y <= z.y + z.h) {
          const cx = item.solid.x + item.solid.w / 2
          const cy = item.solid.y + item.solid.h / 2
          const d = Math.hypot(player.x - cx, player.y - cy)
          if (d < best) {
            best = d
            near = item
          }
        }
      }
      ctl.near = near

      // ---- render ----
      drawBase(ctx, t)

      const drawList = [
        ...sortables,
        { sortY: player.y, draw: (c, tt) => drawPlayer(c, sprites, player, tt) },
      ]
      drawList.sort((a, b) => a.sortY - b.sortY)
      for (const d of drawList) d.draw(ctx, t)

      // sparkles over unexplored objects
      for (const item of ITEMS) {
        if (item.secret || visitedRef.current.has(item.id)) continue
        const a = item.anchor
        const pulse = (Math.sin(t * 3 + a.x) + 1) / 2
        ctx.globalAlpha = 0.4 + pulse * 0.6
        ctx.fillStyle = '#ffe08a'
        const sx = a.x + 14
        const sy = a.y + 16 + Math.sin(t * 2 + a.x) * 1.5
        ctx.fillRect(sx - 1, sy - 3, 2, 7)
        ctx.fillRect(sx - 3, sy - 1, 7, 2)
        ctx.globalAlpha = 1
      }

      // interact prompt bubble
      if (near && !pausedRef.current) {
        const bob = Math.sin(t * 5) * 1.5
        const bx = near.anchor.x
        const by = near.anchor.y + bob
        const label = `${near.subtitle}`
        ctx.font = 'bold 7px monospace'
        const tw = Math.max(ctx.measureText(label).width + 18, 30)
        ctx.fillStyle = 'rgba(16,30,22,0.92)'
        ctx.fillRect(bx - tw / 2, by, tw, 13)
        ctx.strokeStyle = '#e9c462'
        ctx.lineWidth = 1
        ctx.strokeRect(bx - tw / 2 + 0.5, by + 0.5, tw - 1, 12)
        // key cap
        ctx.fillStyle = '#e9c462'
        ctx.fillRect(bx - tw / 2 + 3, by + 3, 8, 8)
        ctx.fillStyle = '#1b3526'
        ctx.font = 'bold 7px monospace'
        ctx.textAlign = 'center'
        ctx.fillText(touchUI ? '✦' : 'E', bx - tw / 2 + 7, by + 9.5)
        ctx.fillStyle = '#fdf6e3'
        ctx.textAlign = 'left'
        ctx.fillText(label, bx - tw / 2 + 14, by + 9.5)
        ctx.textAlign = 'left'
      }

      drawVignette(ctx)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', fit)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      if (stick) {
        stick.removeEventListener('pointerdown', stickDown)
        stick.removeEventListener('pointermove', stickMove)
        stick.removeEventListener('pointerup', stickUp)
        stick.removeEventListener('pointercancel', stickUp)
      }
      if (actionBtn) actionBtn.removeEventListener('pointerdown', onAction)
    }
  }, [ctl, touchUI])

  return (
    <div className="game-stage">
      <canvas ref={canvasRef} width={W} height={H} className="game-canvas" />
      <div className={`touch-controls ${touchUI ? '' : 'touch-controls--hidden'}`}>
        <div ref={stickRef} className="joystick">
          <div ref={thumbRef} className="joystick-thumb" />
        </div>
        <button id="game-action-btn" className="action-btn" aria-label="Interact">
          ✦
        </button>
      </div>
    </div>
  )
}
