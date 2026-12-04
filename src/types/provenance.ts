/**
 * Every piece of game data records where it comes from, so that
 * nothing invented can silently end up on the site.
 */

/**
 * - `confirmed`: checked against the released game.
 * - `official-preview`: stated by the developers (dev diaries, official guides),
 *   possibly before release — may have changed since.
 * - `placeholder`: temporary value, must be replaced. Shown as such in the UI.
 */
export type DataStatus = 'confirmed' | 'official-preview' | 'placeholder'

/** Identifier of an entry in `src/data/sources.ts`. */
export type SourceId = string

export interface Provenance {
  status: DataStatus
  /** Where the data comes from (required unless status is `placeholder`). */
  sources?: SourceId[]
  /** Free-form remark (e.g. "number not final", "inferred from total"). */
  note?: string
}
