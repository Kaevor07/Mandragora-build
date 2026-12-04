/**
 * Reference sources for game data. Referenced by id from `provenance.sources`.
 * Official dev diaries were published before release: details may have changed.
 */
export interface DataSource {
  id: string
  title: string
  url: string
  /** Publication date, if known (YYYY-MM-DD). */
  date?: string
  official: boolean
}

export const SOURCES: DataSource[] = [
  {
    id: 'dev-diary-1',
    title: 'Dev Diary #1 — Gear Progression',
    url: 'https://about.my.games/news/289',
    date: '2024-11-28',
    official: true,
  },
  {
    id: 'dev-diary-2',
    title: 'Dev Diary #2 — Talent Tree Progression',
    url: 'https://mandragoragame.com/news/dev-diary/talent-tree-progression/',
    official: true,
  },
  {
    id: 'dev-diary-2-screenshots',
    title:
      'Dev Diary #2 — Talent Tree Progression (in-game screenshots, MY.GAMES mirror)',
    url: 'https://about.my.games/news/295',
    date: '2024-12-05',
    official: true,
  },
  {
    id: 'dev-diary-3',
    title: 'Dev Diary #3 — Class Playstyles',
    url: 'https://mandragoragame.com/news/dev-diary/class-playstyles/',
    official: true,
  },
  {
    id: 'dev-diary-4',
    title: 'Dev Diary #4 — Damage Types and Effects',
    url: 'https://mandragoragame.com/news/dev-diary/damage-types-and-effects/',
    official: true,
  },
  {
    id: 'beginners-guide',
    title: "Surviving Faelduum: A Beginner's Guide",
    url: 'https://about.my.games/news/388',
    date: '2025-06-13',
    official: true,
  },
  {
    id: 'xbox-combat-guide',
    title: 'Xbox Wire — Mandragora combat guide',
    url: 'https://news.xbox.com/en-us/2025/04/17/mandragora-combat-guide/',
    date: '2025-04-17',
    official: true,
  },
]
