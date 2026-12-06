// Lost Bitcoin — heap layers V1.0 (2026-12-06).
// Owner Map LB03/LB31–33/LB47–48. Depth bands and find-base values are
// reference data from https://wikily.gg/lost-bitcoin/layers (2026-12-06).
// Rock Bottom, Digging Deeper and Through the Graveyard use uploaded Steam data.
// No fixed wreck coordinates or mandatory purchase route is inferred.
import type { FactoryFactStatus } from "./factory-products";
import { getLostBitcoinUpgrade } from "./upgrades";

export type HeapLayerNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export interface LostBitcoinLayer {
  readonly number: HeapLayerNumber;
  readonly name: string;
  readonly fromMeters: number;
  readonly toMeters: number;
  readonly depthStatus: FactoryFactStatus;
  readonly environment: string;
  readonly environmentStatus: "supported" | "confirmed";
  /** Reference base before prize multipliers. A null safe value in layer 1
   * means the reference lists no safe there, not a free or zero-value safe. */
  readonly referenceFindBaseCoins: { readonly crate: number; readonly safe: number | null; readonly usb: number };
  /** Suggested tools, not mandatory unlock prerequisites. */
  readonly suggestedUpgradeIds: readonly string[];
  readonly achievementIds: readonly string[];
}
export const lostBitcoinHeapBottomMeters = 98; // Rock Bottom achievement.
export const layerReferenceFindBaseStatus = "supported" as const;
export const lostBitcoinLayers: readonly LostBitcoinLayer[] = [
  { number: 1, name: "Layer 1", fromMeters: 0, toMeters: 6, depthStatus: "supported", environment: "Light surface scrap", environmentStatus: "supported", referenceFindBaseCoins: {crate: 6, safe: null, usb: 12}, suggestedUpgradeIds: ["backpack", "scrap-vacuum", "furnace-efficiency"], achievementIds: [] },
  { number: 2, name: "Layer 2", fromMeters: 6, toMeters: 16, depthStatus: "supported", environment: "Heavier household scrap", environmentStatus: "supported", referenceFindBaseCoins: {crate: 40, safe: 60, usb: 75}, suggestedUpgradeIds: ["muscles", "suction-power", "magnet"], achievementIds: [] },
  { number: 3, name: "Layer 3", fromMeters: 16, toMeters: 28, depthStatus: "supported", environment: "Heavy metal pieces", environmentStatus: "supported", referenceFindBaseCoins: {crate: 180, safe: 260, usb: 300}, suggestedUpgradeIds: ["magnet", "magnet-strength", "magnet-capacity"], achievementIds: ["layer_3"] },
  { number: 4, name: "Layer 4", fromMeters: 28, toMeters: 40, depthStatus: "supported", environment: "Heavy rubble, including nonmagnetic pieces", environmentStatus: "supported", referenceFindBaseCoins: {crate: 600, safe: 600, usb: 400}, suggestedUpgradeIds: ["hydraulic-muscles", "turbo-vacuum"], achievementIds: [] },
  { number: 5, name: "Layer 5", fromMeters: 40, toMeters: 52, depthStatus: "supported", environment: "Heavy non-ferrous scrap", environmentStatus: "supported", referenceFindBaseCoins: {crate: 1000, safe: 1000, usb: 550}, suggestedUpgradeIds: ["eddy-current-coil"], achievementIds: [] },
  { number: 6, name: "Vehicle graveyard", fromMeters: 52, toMeters: 64, depthStatus: "supported", environment: "Whole vehicles and vehicle parts", environmentStatus: "supported", referenceFindBaseCoins: {crate: 1000, safe: 1000, usb: 700}, suggestedUpgradeIds: ["explosive-charge", "vehicle-vacuum"], achievementIds: ["plane_taken_apart", "kaboom"] },
  { number: 7, name: "Oil layer", fromMeters: 64, toMeters: 76, depthStatus: "supported", environment: "Oil and buried scrap", environmentStatus: "supported", referenceFindBaseCoins: {crate: 1000, safe: 1000, usb: 850}, suggestedUpgradeIds: ["oil-pump", "refinery"], achievementIds: ["layer_7"] },
  { number: 8, name: "Layer 8", fromMeters: 76, toMeters: lostBitcoinHeapBottomMeters, depthStatus: "supported", environment: "Deep scrap and buried wrecks", environmentStatus: "supported", referenceFindBaseCoins: {crate: 1000, safe: 1000, usb: 1000}, suggestedUpgradeIds: ["cutting-torch", "wreck-finder", "stick-finder", "black-hole-shot"], achievementIds: ["bottom"] },
];

export function getLostBitcoinLayer(number: number): LostBitcoinLayer | undefined { return lostBitcoinLayers.find((layer) => layer.number === number); }
/** Reference depth bands: lower bound inclusive, upper bound exclusive except at the floor. */
export function getReferenceLayerAtDepth(meters: number): LostBitcoinLayer | undefined {
  if (!Number.isFinite(meters) || meters < 0 || meters > lostBitcoinHeapBottomMeters) return undefined;
  return lostBitcoinLayers.find((layer) => meters >= layer.fromMeters && (meters < layer.toMeters || (layer.number === 8 && meters === lostBitcoinHeapBottomMeters)));
}
export function getLayerSuggestedUpgrades(layer: LostBitcoinLayer) { return layer.suggestedUpgradeIds.map((id) => getLostBitcoinUpgrade(id)).filter((upgrade) => upgrade !== undefined); }

// Dated official fixes, not a guarantee that every old save can reach zero.
// https://steamdb.info/patchnotes/27166350/ and /27170227/ (Dec 5).
export const lostBitcoinCleanupPatchFacts = {
  colossusCollectionCountsImmediately: { value: true, build: 27166350 },
  factoryProducedGoodsMayRemainAtZero: { value: true, condition: "Once the junkyard is empty", build: 27166350 },
  dronesCollectLooseFactoryDeckScrapBelow: { value: 2000, exclusive: true, build: 27170227 },
  suspendedScrapFallsAfterLoading: { value: true, build: 27170227 },
} as const;
