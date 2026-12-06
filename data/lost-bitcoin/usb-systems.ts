// Lost Bitcoin — USB and repaired robot systems V1.0 (2026-12-06).
// Owner Map LB40–44, LB49. S-A achievement source; S-C/S-D launch transcripts.
// Supplementary reference: https://wikily.gg/lost-bitcoin/usb-sticks,
// /robot and /upgrades (2026-12-06). Reference-only rules are not guaranteed.
import { factoryMachineFacts, getFactoryMachine } from "./factory-machines";
import { getLostBitcoinUpgrade } from "./upgrades";
import { getLostBitcoinLayer, type HeapLayerNumber } from "./layers";
import type { FactoryFactStatus } from "./factory-products";

export interface LostBitcoinUsbMechanism {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly status: "confirmed" | "supported";
  readonly upgradeIds: readonly string[];
  readonly achievementIds: readonly string[];
}
export const lostBitcoinUsbSystems: readonly LostBitcoinUsbMechanism[] = [
  { id: "read-stick", name: "USB reader", description: "Read USB sticks at the computer. Ordinary sticks can pay coins or be empty.", status: "supported", upgradeIds: ["multi-reader", "stick-bundle", "stick-refill", "stick-luck", "scan-streak"], achievementIds: ["sticks_25", "lucky_hit"] },
  { id: "encrypted-stick", name: "Encrypted USB stick", description: "Encrypted sticks can be cracked at the computer. A reader without sufficient decryption capability may reject a stick.", status: "supported", upgradeIds: [], achievementIds: ["cracked"] },
  { id: "furnace-protection", name: "Stick guard", description: "Protect USB sticks from burning by having the furnace eject them.", status: "supported", upgradeIds: ["stick-guard"], achievementIds: ["burned_stick"] },
  { id: "search-sticks", name: "Stick finder", description: "Use the X-ray system to search for USB sticks.", status: "supported", upgradeIds: ["x-ray-pulse", "pulse-range", "pulse-battery", "stick-finder"], achievementIds: [] },
  { id: "vault-protection", name: "Vault", description: "Store the crane's valuable finds rather than sending them to the loading dock. Empty the vault if its belt has stopped.", status: "confirmed", upgradeIds: ["vault", "bigger-vault"], achievementIds: [] },
  { id: "miner-sticks", name: "Stick collector", description: "Collect USB sticks in a scrap miner's dedicated compartment.", status: "supported", upgradeIds: ["scrap-miner", "stick-collector", "big-stick-compartment"], achievementIds: [] },
  { id: "stick-storage", name: "Stick station", description: "Use a station to store collected USB sticks.", status: "supported", upgradeIds: ["stick-station", "stick-dispatch"], achievementIds: [] },
  { id: "robot-sticks", name: "Stick scanner", description: "Upgrade the repaired robot to process USB sticks automatically.", status: "supported", upgradeIds: ["stick-scanner", "turbo-scan"], achievementIds: ["buddy_built"] },
  { id: "crates", name: "Crates", description: "Open crates to obtain finds, which can include keys and robot parts.", status: "supported", upgradeIds: ["x-ray-pulse", "crate-cracker"], achievementIds: ["treasure_hunter", "jackpot", "crate_burned"] },
  { id: "safes", name: "Safes", description: "Open a safe with a key or cut it open with the cutting torch.", status: "supported", upgradeIds: ["safe-finder", "cutting-torch", "crate-cracker"], achievementIds: ["safe_cut", "jackpot"] },
  { id: "wallet", name: "Bitcoin stick", description: "Read the real Bitcoin stick at the computer to unlock Wallet Found.", status: "confirmed", upgradeIds: ["stick-finder", "wreck-finder"], achievementIds: ["wallet", "no_elevator", "burned_stick"] },
];
export function getUsbVault() { return { machine: getFactoryMachine("vault"), facts: factoryMachineFacts.vault }; }
export function getUsbSystem(id: string) { return lostBitcoinUsbSystems.find((entry) => entry.id === id); }
export function getUsbSystemUpgrades(entry: LostBitcoinUsbMechanism) { return entry.upgradeIds.map((id) => getLostBitcoinUpgrade(id)).filter((upgrade) => upgrade !== undefined); }
export function getReferenceUsbBaseCoins(layer: HeapLayerNumber): number | null { return getLostBitcoinLayer(layer)?.referenceFindBaseCoins.usb ?? null; }

// These are scavenged repair parts, not the factory Body/Head/Tracks products.
// Names and weights are from the robot reference, partly corroborated by S-D 11:26–17:12.
export const lostBitcoinRobotParts = [
  { id: "robot-battery", name: "Robot battery", referenceWeightKg: 16 },
  { id: "robot-gripper-arm", name: "Robot gripper arm", referenceWeightKg: 11 },
  { id: "robot-head", name: "Robot head", referenceWeightKg: 9 },
  { id: "robot-scoop-arm", name: "Robot scoop arm", referenceWeightKg: 10 },
  { id: "robot-tracks", name: "Robot tracks", referenceWeightKg: 24 },
].map((part) => ({ ...part, status: "supported" as const }));

export const lostBitcoinRobotReferenceStats = { binPieces: 6, findsMatPlaces: 4, liftKg: 60, status: "supported" } as const;

export const lostBitcoinRobotScanPriority = {
  mode: "Scans sticks",
  priority: [
    "USB sticks collected by the robot",
    "Loose USB sticks beside the Stick station",
    "USB sticks stored inside the Stick station",
  ],
  status: "confirmed",
} as const;

// The uploaded achievement establishes success, not the entire generation rule.
// Keep candidate location and respawn information separate from confirmed facts.
export const lostBitcoinWallet = {
  achievementId: "wallet",
  completionCondition: "Read the real Bitcoin stick at the computer.",
  conditionStatus: "confirmed",
  fixedRewardCoins: null,
  rewardStatus: "conflict" as FactoryFactStatus,
  observedRewardCoins: [50000000, 15000000], // S-D 4:13:31–42, S-C 11:39:49; spoken amounts.
  referenceRewardCoins: 50000000,
  locationStatus: "supported",
  referenceWreckIds: ["plane", "submarine", "tank", "rocket"],
  referenceLooseStickLocations: 6,
  referenceNotIn: ["sailing-ship", "crate", "safe"],
  referenceDistinctScanMark: true,
distinctScanMarkStatus: "confirmed",

referenceRespawnAfterBurning: true,
  currentRespawnConfirmed: null,
  fixedCoordinates: null,
} as const;

// Current official update corrects the launch recording's handling of cat food.
// https://steamdb.info/patchnotes/27168217/ (Dec 5 2026)
export const findsVacuumPatchFacts = {
  build: 27168217,
  catFoodDestination: "tank",
  status: "confirmed",
} as const;
