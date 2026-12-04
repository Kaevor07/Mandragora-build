# Mandragora Build

Unofficial community build planner for **Mandragora: Whispers of the Witch Tree**: create, save and share builds (classes, talents and equipment).

**Live site:** https://kaevor07.github.io/Mandragora-build/

> Work in progress — see the [roadmap](ROADMAP.md).

## Tech stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) (dev server and build)
- [React Router](https://reactrouter.com/) (navigation, hash mode: URLs look like `/#/builds` so they work on GitHub Pages)
- [Oxlint](https://oxc.rs/) (linting)
- Hosted on GitHub Pages, deployed automatically by GitHub Actions on every push to `main`

## Commands

| Command           | Purpose                                              |
| ----------------- | ---------------------------------------------------- |
| `npm install`     | Install dependencies                                 |
| `npm run dev`     | Start the local dev server (hot reload)              |
| `npm run build`   | Type-check, then build the site into `dist/`         |
| `npm run preview` | Serve the built `dist/` folder locally               |
| `npm run lint`    | Lint the code                                        |

> On Windows, if PowerShell blocks `npm` scripts, use `npm.cmd` instead (e.g. `npm.cmd run dev`).

## Project structure

```
public/            Static files served as-is
  images/  icons/  logo/
src/
  components/      Reusable UI components
    navigation/  common/  layout/
  pages/           One folder per site section
    Home/  Builds/  NotFound/
  features/        Feature modules (logic + dedicated components)
    build-planner/  talent-tree/  equipment/
  data/            Game data (verified, or explicitly marked as placeholder)
    classes/  talents/  skills/  equipment/
  services/        Data access, share URLs, storage…
  styles/          Global styles
  types/           Shared TypeScript types
  App.tsx          Root component
  main.tsx         Entry point
.github/workflows/ GitHub Pages deployment
```

`.gitkeep` files only exist so Git tracks empty folders; remove them once a folder contains real files.

## Game data

No game data is made up. Any unverified data must be explicitly marked as a **placeholder**.
