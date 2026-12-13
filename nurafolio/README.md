# NuraFolio — The Minds Behind The Magic

Interactive RTL (Egyptian Arabic) team showcase. React 18 + Vite + Framer Motion + Lucide.

## Run
```bash
npm install
npm run dev       # development
npm run build     # production build -> dist/
npm run preview   # serve the build
```

## Edit things (all in `src/data/`)
| File | What |
|---|---|
| `team.js` | Names, **roles** (temporary), taglines, bios, skills, **photos**, product screenshot |
| `content.js` | Nav, hero stats, Behind-the-Scenes, journey steps, product features |
| `links.js` | External project URL (`PROJECT_URL`) used by the final CTA |

### Replacing demo photos with real ones
1. Put the file in `public/team/` (e.g. `fatma.jpg`, portrait ~4:5, face in the upper half).
2. In `team.js` set `image: asset('team/fatma.jpg')`.
If `image` fails to load, the illustrated `fallbackImage` (`public/team/*.svg`) is used automatically.

## Structure
`src/components` reusable pieces · `src/sections` page sections · `src/hooks` · `src/context` (team modal) · `src/styles` (tokens → base → components → sections)

## Accessibility / motion
`MotionConfig reducedMotion="user"` + CSS `prefers-reduced-motion` handling; keyboard-accessible modal, drawer, tabs and hero orbs; skip link.
