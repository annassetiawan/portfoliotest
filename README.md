# Annas Setiawan — Interactive Portfolio

An interactive UI/UX designer portfolio built with React, Three.js and React Three Fiber.

The experience starts at a first-person view of a designer's desk. Click the monitor to zoom in, watch **lumenOS** (a fictional desktop OS) boot, then explore the portfolio through a functional mini desktop: draggable windows, desktop icons, a dock, a menu bar and a power button that returns you to the desk.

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
  App.jsx                 # phase state machine: desk → zooming → boot → os
  data/portfolio.js       # all portfolio content (edit this to make it yours)
  scene/
    DeskScene.jsx         # R3F canvas, lighting, camera rig with smooth zoom
    Desk.jsx              # desk, keyboard, mouse, lamp, PC tower, plant, mug
    Monitor.jsx           # monitor with hover glow + click-to-enter screen
  os/
    BootSequence.jsx      # lumenOS boot animation
    Desktop.jsx           # wallpaper, menubar, desktop icons, dock, window manager
    OSWindow.jsx          # draggable / focusable / closable window
    windowContent.jsx     # Profile, Projects, Case Studies, Skills, Resume, Contact
    icons.jsx             # inline SVG glyph set
  styles/                 # global + OS styling
```

## Notes

- All content lives in `src/data/portfolio.js` — swap in your own bio, projects and links.
- No external 3D models, textures, fonts or icon libraries are fetched at runtime; everything is procedural, so it loads fast and works offline.
- Responsive: on small screens the OS windows go near-fullscreen and the icon grid reflows.
