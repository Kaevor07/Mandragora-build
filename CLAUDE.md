# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

**Mandragora Build** — unofficial community build planner for *Mandragora: Whispers of the Witch Tree*, inspired by Darktide build sites.

- Live site: https://kaevor07.github.io/Mandragora-build/
- Repository: https://github.com/Kaevor07/Mandragora-build (public)
- Progress and next steps: [ROADMAP.md](ROADMAP.md)

### Scope

The site does **one thing: create, save and share builds**.

- Classes, talents and equipment live **inside the build planner** (Builds page), not on separate pages: builds can be hybrid across classes, and equipment is part of a build.
- No compendium, wiki, guides or standalone catalog pages. Do not propose them.
- Community features (accounts, publishing, votes, comments) are a later phase, possibly with Supabase.

## Working method (mandatory)

1. Work **one phase at a time**. Present the plan, do only the validated phase, test, report, then **wait for explicit approval** before starting the next phase.
2. **Never push** to GitHub without the user's approval for that phase.
3. Ask before changing anything on the user's system (global config, execution policy, installs).
4. Do not remove or replace existing code without a reason, and explain significant changes.
5. Update [ROADMAP.md](ROADMAP.md) at the end of each phase.

## Language

- **Everything in the repository is in English**: site UI text, code, comments, README, commit messages, docs.
- **Talk to the user in French** (plans, reports, questions).

## Game data

- **Never invent game data** (classes, talents, skills, stats, equipment, effects).
- Data must come from reliable sources or be provided by the user.
- Missing data → use placeholders that are **clearly marked as placeholders** in code and in the UI.
- Every data entry carries a `provenance` (`src/types/provenance.ts`): `confirmed`, `official-preview` (dev diaries / pre-release) or `placeholder`, plus source ids from `src/data/sources.ts`. Unknown numeric rules stay `null` in `src/data/rules.ts`.
- Research notes, sources and open questions: [docs/game-mechanics.md](docs/game-mechanics.md). Keep it updated. Do not use third-party guides that contradict official sources.

## Tech stack

- React 19 + TypeScript + Vite
- React Router in **hash mode** (`/#/builds`), required for GitHub Pages
- Oxlint for linting
- Plain CSS with custom properties (`src/styles/global.css` holds the design tokens)
- No backend unless a phase requires it. Avoid unnecessary dependencies; prefer free tools.

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build into dist/
npm run preview   # serve dist/ locally (under /Mandragora-build/)
npm run lint
```

On the user's Windows machine, PowerShell blocks `npm.ps1`: use `npm.cmd` / `npx.cmd`.

## Deployment

- Every push to `main` triggers `.github/workflows/deploy.yml`: lint → build → publish to GitHub Pages.
- `vite.config.ts` sets `base: '/Mandragora-build/'`; keep it in sync with the repository name.

## Code organization

```
src/
  components/   layout/ (Header, Footer, Layout), navigation/ (MainNav, navLinks), common/ (shared helpers, e.g. usePageTitle)
  pages/        Home/, Builds/, NotFound/
  features/     build-planner/, talent-tree/, equipment/  (planner modules)
  data/         classes/, talents/, skills/, equipment/   (game data)
  services/     data access, share URLs, storage
  styles/       global.css
  types/        shared TypeScript types (game, talents, skills, equipment, build, provenance)
docs/           game-mechanics.md (research and sources)
```

- A `Build` stores only ids and choices (never names or numbers), and has a `formatVersion` for future migrations of saved/shared builds.

- Navigation links are declared once in `src/components/navigation/navLinks.ts`; routes in `src/App.tsx`.
- Set the browser tab title with `usePageTitle()` on each page.
- `.gitkeep` files only keep empty folders in Git; remove them once a folder has real files.

## Testing

After each change: `npm run build` and `npm run lint` must pass. For UI changes, check the rendered result in a browser at desktop and mobile widths (no horizontal scroll at 390px), and verify the live site after deployment.
