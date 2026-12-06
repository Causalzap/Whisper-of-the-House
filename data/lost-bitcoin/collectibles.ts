// Lost Bitcoin — wrecks, trophies and shelter V1.0 (2026-12-06).
// Owner Map LB45–46/LB50; achievement names and requirements from uploaded S-A.
// Reference-only location/bonus details: https://wikily.gg/lost-bitcoin/wrecks,
// /trophies and /cat (2026-12-06). Never turn procedural ranges into fixed coordinates.
import type { FactoryFactStatus } from "./factory-products";
import { getLostBitcoinUpgrade } from "./upgrades";

export const lostBitcoinWrecks = [
  { id: "sailing-ship", name: "Sailing ship", referenceName: "Sailing ship", achievementId: "wreck_ship", referenceVisibleAboveHeap: true },
  { id: "rocket", name: "Rocket", referenceName: "Rocket", achievementId: "wreck_rocket", referenceVisibleAboveHeap: false },
  { id: "submarine", name: "Submarine", referenceName: "Submarine", achievementId: "wreck_submarine", referenceVisibleAboveHeap: false },
  { id: "tank", name: "Tank", referenceName: "Tank", achievementId: "wreck_tank", referenceVisibleAboveHeap: false },
  { id: "plane", name: "Plane", referenceName: "Aircraft", achievementId: "wreck_plane", referenceVisibleAboveHeap: false },
].map((wreck) => ({ ...wreck, entryCondition: "Set foot inside the wreck.", conditionStatus: "confirmed" as const, locationStatus: "supported" as const, fixedDepthMeters: null, fixedCoordinates: null }));
export const wreckFinderUpgradeIds = ["wreck-finder", "cutting-torch", "torch-speed", "wreck-vacuum"] as const;
export function getWreckFinderUpgrades() { return wreckFinderUpgradeIds.map(getLostBitcoinUpgrade).filter((upgrade) => upgrade !== undefined); }

export type TrophyEffect = "usb-income" | "crate-safe-income" | "drone-speed" | "carry-strength" | "furnace-income";
export interface LostBitcoinTrophy {
  readonly id: string;
  readonly name: string;
  readonly referenceLayer: number;
  readonly effect: TrophyEffect;
  readonly bonusPercent: number | null;
  readonly bonusStatus: FactoryFactStatus;
  readonly referenceBonusPercent: number;
  readonly spokenBonusPercent: number | null;
}
// The first bonus conflicts with the co-op recording at 2:17:21. Do not apply
// either value in a calculator until a current cabinet screenshot settles it.
export const lostBitcoinTrophies: readonly LostBitcoinTrophy[] = [
  { id: "golden-bitcoin-coin", name: "Golden Bitcoin coin", referenceLayer: 1, effect: "usb-income", bonusPercent: null, bonusStatus: "conflict", referenceBonusPercent: 15, spokenBonusPercent: 50 },
  { id: "golden-crown", name: "Golden crown", referenceLayer: 2, effect: "crate-safe-income", bonusPercent: 15, bonusStatus: "supported", referenceBonusPercent: 15, spokenBonusPercent: null },
  { id: "ufo-saucer", name: "UFO saucer", referenceLayer: 3, effect: "drone-speed", bonusPercent: 15, bonusStatus: "supported", referenceBonusPercent: 15, spokenBonusPercent: null },
  { id: "t-rex-skull", name: "T. rex skull", referenceLayer: 4, effect: "carry-strength", bonusPercent: 10, bonusStatus: "supported", referenceBonusPercent: 10, spokenBonusPercent: 10 },
  { id: "meteorite", name: "Meteorite", referenceLayer: 8, effect: "furnace-income", bonusPercent: 5, bonusStatus: "supported", referenceBonusPercent: 5, spokenBonusPercent: null },
];
export const trophyCollection = {
  requiredCount: 5,
  achievementId: "all_trophies",
  furnaceReturnsTrophy: true,
  furnaceAchievementId: "fireproof",
  referenceOneTrophyInSailingShip: true,
  referenceSetBonusPercent: 5,
  referenceStatus: "supported",
  setBonusPercent: 5,
  setBonusStatus: "confirmed",
  // Which trophy occupies the ship must not be treated as a fixed location.
  fixedShipTrophyId: null,
} as const;

// S-C 5:17:00 and 10:17:48 give the shelter part list; wiki clarifies Tin, not Tent.
export const lostBitcoinCatShelterParts = [
  { id: "old-fruit-crate", name: "Old fruit crate" },
  { id: "cushion", name: "Cushion" },
  { id: "wool-blanket", name: "Wool blanket" },
  { id: "food-bowl", name: "Food bowl" },
  { id: "corrugated-tin", name: "Corrugated tin" },
].map((part) => ({ ...part, referenceSource: "Safes", status: "supported" as const }));
export const lostBitcoinCat = {
  friendAchievementId: "cat_friend",
  kittenAchievementId: "kitten",
  friendCondition: "The stray cat trusts you and has moved in.",
  kittenCondition: "The cat brought her kitten.",
  conditionStatus: "confirmed",
  reference: { shelterPartCount: 5, catIncomeBonusPercent: 5, kittenIncomeBonusPercent: 5, kittenDelayMinutes: 40, catFoodTrust: 9, tunaTrust: 22, status: "supported" },
  currentTrustThreshold: null,
  currentExactKittenDelayMinutes: null,
  // Official patch 27166350: owning Inferno drones allows burning cat food,
  // even with the drone burning option switched off.
  infernoDronesCanBurnCatFood: { value: true, build: 27166350 },
} as const;
export function getLostBitcoinWreck(id: string) { return lostBitcoinWrecks.find((wreck) => wreck.id === id); }
export function getLostBitcoinTrophy(id: string) { return lostBitcoinTrophies.find((trophy) => trophy.id === id); }
