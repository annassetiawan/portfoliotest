// Tiny WebAudio chiptune blips — no audio files needed.
let ctx = null
function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone(freq, dur = 0.09, type = 'square', vol = 0.04, when = 0) {
  try {
    const a = ac()
    if (!a) return
    const o = a.createOscillator()
    const g = a.createGain()
    o.type = type
    o.frequency.value = freq
    g.gain.setValueAtTime(vol, a.currentTime + when)
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + when + dur)
    o.connect(g).connect(a.destination)
    o.start(a.currentTime + when)
    o.stop(a.currentTime + when + dur + 0.02)
  } catch {
    /* audio is a garnish — never break the game over it */
  }
}

export const sfx = {
  open() {
    tone(523, 0.08)
    tone(784, 0.1, 'square', 0.04, 0.07)
  },
  close() {
    tone(392, 0.09)
  },
  meow() {
    tone(880, 0.12, 'triangle', 0.06)
    tone(660, 0.16, 'triangle', 0.05, 0.1)
  },
  complete() {
    ;[523, 659, 784, 1047].forEach((f, i) => tone(f, 0.14, 'square', 0.045, i * 0.11))
  },
}
