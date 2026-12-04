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

## ✅ Phase 4 — Build data model

- Research of official sources (dev diaries, official guides) → [docs/game-mechanics.md](docs/game-mechanics.md), including the list of unknowns.
- TypeScript types in `src/types/`: classes, damage types, stats, talent tree (4 node types, cross-class links), Active Skills, equipment (2 weapon sets, 5 armor slots, 4 rings, enchants) and the `Build` itself (ids only, versioned for save/share).
- Provenance on every piece of data: `confirmed` / `official-preview` / `placeholder`.
- First data: the six classes, known game rules (unknown values left `null`), source list.

## ✅ Phase 5 — Vanguard data (partial)

- From official dev diary text and in-game screenshots: Starting Node, 11 of 16 Talents, 8 Active Skills (names), likely class order around the tree.
- Text quality tracked per node (in-game / dev diary / summary only).
- Not available from official sources: 5 Talents, all Attribute and Choice Nodes, the tree layout.
- Data integrity check (unique ids, valid sources, talent count) run before commit.

## 🔜 Next candidates (to be validated)

### Complete game data

- Missing data (Vanguard layout and nodes, other classes, items) cannot come from official sources: needs in-game checks / screenshots from the released game, or a reliable community source.

### Art direction

- Gothic fantasy / grimoire look: color palette, fonts (free, e.g. Google Fonts), subtle ornaments.
- Temporary logo and favicon.
- Must stay readable and uncluttered, especially in the planner.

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
