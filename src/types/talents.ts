import type { ClassId, StatModifier } from './game'
import type { Provenance } from './provenance'

/**
 * Talent tree model (official, Dev Diary #2).
 *
 * Each class has its own tree; trees are joined at their sides, and the
 * Starting Node of any class can be unlocked to branch into its tree.
 * Node ids are globally unique, so a link can point into another class's tree.
 */

/** The four node types described by the developers. */
export type TalentNodeKind = 'start' | 'attribute' | 'choice' | 'talent'

/** Categories of Choice Nodes (official). */
export type ChoiceCategory = 'offensive' | 'defensive' | 'utility' | 'critical'

interface TalentNodeBase {
  id: string
  kind: TalentNodeKind
  /** Class tree this node belongs to. */
  classId: ClassId
  /** Position in the tree drawing. Absent while the real layout is unknown. */
  position?: { x: number; y: number }
  /**
   * Ids of directly connected nodes (may belong to another class's tree).
   * Empty while the real layout is unknown.
   */
  links: string[]
  /** Talent Points needed to unlock the node (in-game tooltip shows it). */
  cost?: number
  provenance: Provenance
}

/** Entry point of a class tree; unlocks an item type for that class (e.g. Tower Shields). */
export interface StartNode extends TalentNodeBase {
  kind: 'start'
  name: string
  description: string
}

/** Small fixed node: 1 point, fixed bonus. */
export interface AttributeNode extends TalentNodeBase {
  kind: 'attribute'
  modifiers: StatModifier[]
}

/** Medium node: pick 1 option, up to 3 points; the 3rd point grants an extra bonus. */
export interface ChoiceNode extends TalentNodeBase {
  kind: 'choice'
  category: ChoiceCategory
  /** Selectable options; each option is the bonus granted per point. */
  options: StatModifier[]
  /** Extra bonus granted when the node is fully unlocked. */
  completionBonus: StatModifier[]
}

/** Big node: a unique passive ability (16 per class, official). */
export interface TalentNode extends TalentNodeBase {
  kind: 'talent'
  name: string
  description: string
}

export type TreeNode = StartNode | AttributeNode | ChoiceNode | TalentNode

/** One class's talent tree. */
export interface TalentTree {
  classId: ClassId
  nodes: TreeNode[]
}
