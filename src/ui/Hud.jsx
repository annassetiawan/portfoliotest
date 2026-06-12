import { designer } from '../data/portfolio.js'
import { ITEMS } from '../game/world.js'

const QUEST_ITEMS = ITEMS.filter((i) => !i.secret)

export default function Hud({ visited, touchUI }) {
  const total = QUEST_ITEMS.length
  const found = QUEST_ITEMS.filter((i) => visited.has(i.id)).length
  const next = QUEST_ITEMS.find((i) => !visited.has(i.id))
  const done = found === total

  return (
    <>
      <div className="hud hud-player pixel-panel">
        <div className="hud-avatar">A</div>
        <div className="hud-player-info">
          <div className="hud-name">{designer.name}</div>
          <div className="hud-role">Lv. 8 · {designer.role}</div>
          <div className="hud-xp">
            <div className="hud-xp-fill" style={{ width: `${(found / total) * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="hud hud-quest pixel-panel">
        <div className="hud-quest-title">Current Task</div>
        <div className="hud-quest-text">
          {done ? 'Studio fully explored! ✦' : next.quest}
        </div>
        <div className="hud-quest-dots">
          {QUEST_ITEMS.map((i) => (
            <span key={i.id} className={`dot ${visited.has(i.id) ? 'dot--on' : ''}`} title={i.subtitle} />
          ))}
          <span className="hud-quest-count">
            {found}/{total}
          </span>
        </div>
      </div>

      <div className="hud hud-hint pixel-panel">
        {touchUI ? 'Drag the joystick to walk · tap ✦ to interact' : 'WASD / arrows to walk · E to interact'}
      </div>
    </>
  )
}
