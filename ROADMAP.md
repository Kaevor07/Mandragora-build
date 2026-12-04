# Roadmap

Development happens one phase at a time; each phase is validated before the next one starts.

Legend: ✅ done · 🔜 next candidates · ⏳ later

## ✅ Phase 0 — Environment audit

- Checked Node.js, npm, Git, VS Code, GitHub CLI and the project folder.
- Repository made public (required for free GitHub Pages hosting).
- Git identity set to the GitHub account (`Kaevor07`, no-reply email).

## ✅ Phase 1 — Project setup

- Vite + React + TypeScript project, Oxlint.
- Modular folder structure (`components`, `pages`, `features`, `data`, `services`, `styles`, `types`).
- Temporary home page and neutral dark base styles.
- Site, README and code comments in English.

## ✅ Phase 2 — Deployment

- GitHub Actions workflow: lint → build → publish on every push to `main`.
- Live at https://kaevor07.github.io/Mandragora-build/

## ✅ Phase 3 — Site structure

- React Router (hash mode) with a shared layout (header, footer with fan-site disclaimer) and a 404 page.
- Per-page browser tab titles.
- **Scope change:** the site focuses only on creating, saving and sharing builds.
  - Classes, talents and equipment are part of the Builds page (builds can be hybrid across classes; equipment is part of a build).
  - Compendium, Guides, and standalone Classes / Equipment pages were removed.
- Builds page with placeholder panels: *Classes & talents*, *Equipment*.

## 🔜 Next candidates (to be validated)

### Art direction

- Gothic fantasy / grimoire look: color palette, fonts (free, e.g. Google Fonts), subtle ornaments.
- Temporary logo and favicon.
- Must stay readable and uncluttered, especially in the planner.

### Build data model

- TypeScript types for a build: classes and hybrid point allocation, talents, skills, equipment.
- Choose the source of game data (reliable source or data provided manually).
- Any missing data uses clearly marked placeholders.

## ⏳ Later

### Build planner

- Interactive talent tree: add / remove points.
- Equipment selection.
- Stats calculation.

### Save & share

- Save builds locally in the browser.
- Share builds via URL.

### Community (possibly with Supabase)

- User accounts.
- Publishing builds, favorites, votes, comments, rankings.
