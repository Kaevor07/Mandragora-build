import { BUILD_FORMAT_VERSION, type Build } from '../../types/build'
import type { ClassId } from '../../types/game'

/** Returns a new, empty build for the given starting class. */
export function createEmptyBuild(startingClass: ClassId): Build {
  return {
    formatVersion: BUILD_FORMAT_VERSION,
    name: 'New build',
    startingClass,
    level: 1,
    talents: {},
    skillSets: [[], []],
    equipment: {
      weaponSets: [{}, {}],
      armor: {},
      rings: [undefined, undefined, undefined, undefined],
    },
  }
}
