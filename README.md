# Annas' Studio — A Cozy Game Portfolio

The UI/UX portfolio of **Annas Setiawan**, playable as a cozy pixel-art room.

Walk a tiny Annas around his colorful studio — brick walls, string lights, a
neon sign, succulents everywhere and a sleeping cat — and interact with the
furniture to open each portfolio section, RPG style:

| Object        | Section      |
| ------------- | ------------ |
| Desk monitor  | Projects     |
| Bookshelf     | Case Studies |
| Work table    | Skills       |
| Comfy sofa    | About Annas  |
| Cabinet       | Resume       |
| Mailbox       | Contact      |
| The cat       | 🤫           |

A quest HUD tracks which sections you've explored; find all six to complete
the quest.

## Controls

- **Desktop:** WASD / arrow keys to walk, **E** (or Enter/Space) to interact, Esc to close panels
- **Touch:** virtual joystick to walk, ✦ button to interact

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  App.jsx               # title screen, quest/visited state, dialog routing
  data/portfolio.js     # all portfolio content (edit this to make it yours)
  game/
    constants.js        # virtual resolution, palette, movement tuning
    sprites.js          # procedural pixel-art character (4 directions, walk cycle)
    world.js            # the room: floor/walls/decor, furniture, collision, interactables
    Game.jsx            # canvas game loop, input (keyboard + joystick), depth sorting
    audio.js            # tiny WebAudio chiptune blips (no audio files)
  ui/
    Hud.jsx             # player card, current-task quest panel, controls hint
    Dialog.jsx          # game-style dialog panels for each portfolio section
  styles/global.css     # pixel-panel chrome, dialogs, HUD, touch controls
```

## Notes

- Everything is procedural — no sprite sheets, fonts, models or sounds are
  fetched at runtime. The whole room is drawn with `fillRect` on a 352×240
  canvas scaled up with `image-rendering: pixelated`.
- All portfolio content lives in `src/data/portfolio.js`.
- Works on desktop and mobile (touch controls appear automatically on
  coarse-pointer devices).
