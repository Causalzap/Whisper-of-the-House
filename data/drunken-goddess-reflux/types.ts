export type Tier = 1 | 2 | 3 | 4;
export type Requirement = { mode: "fixed"; value: number } | { mode: "relative"; belowMax: number } | { mode: "passive" };
export interface CardLevel {
  tier: Tier; requirement: Requirement; effect: string;
  multiplier?: number; currentReduction?: number; maxReduction?: number;
  extraRevealChancePercent?: number; halveChancePercent?: number;
  successPercent?: number; gainReduction?: number; gainChange?: number;
  flipSpeedPercent?: number; nextHandChecks?: number;
}
export interface CardRecord {
  id: string; name: string; kind: "playable" | "effect"; role: string;
  summary: string; bestUse: string; levels: CardLevel[];
  upgradeGroup: string | null; liquorId: string | null;
  endsPreparation: boolean; durationTurns: number | null;
}
export interface LiquorRecord {
  id: string; name: string; baseAbv: number | null; kind: string;
  availability: string; cardId: string | null; soulId: string | null;
}
export interface SoulRecord {
  id: string; name: string; group: "sin" | "virtue" | "lost" | "cursed" | "temporary" | "key";
  cost: number; effect: string; acquisition: string; family?: string; rank?: number;
  prerequisiteId?: string | null; cardIds?: string[]; liquorId?: string;
  unlocksTier?: Tier | null; duration?: "next-round" | null; maxGain?: number;
  minStoryLevel?: number | null; freeChanges?: number; startingHandGain?: number;
  maxHandGain?: number; thresholdDelta?: number; coinGainMultiplier?: number;
}
export interface DeceptionRecord {
  id: string; name: string; kind: "rules" | "drinks" | "cards"; storyLevels: number[];
  changeCost: number; effect: string; response: string; thresholdDelta?: number;
  availabilityNote?: string;
}
