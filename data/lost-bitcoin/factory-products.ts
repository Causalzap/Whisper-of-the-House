// src/data/lost-bitcoin/factory-products.ts
// Lost Bitcoin — shared factory product data, V1.0 (2026-12-06).
// Internal evidence references: Lost Bitcoin Owner Map LB18–23, LB25–29.
// Do not render evidence/status labels in player-facing guides.
// Unknown quantities and prices are null, never guessed as 1 or 0.

export const factoryProductIds = [
  "metal-shavings",
  "metal-ingots",
  "sheet-metal",
  "plastic-flakes",
  "plastic-plates",
  "filament",
  "rubber-duck",
  "toy-rocket",
  "piggy-bank",
  "tracks",
  "robot-eyes",
  "body",
  "head",
  "mini-excavator",
  "arcade-machine",
  "mini-bot",
  "fuel-canister",
] as const;

export type FactoryProductId = (typeof factoryProductIds)[number];
export type FactoryRawMaterialId = "metal-scrap" | "plastic-scrap" | "full-oil-drum";
export type FactoryMaterialId = FactoryProductId | FactoryRawMaterialId;

// Stable IDs to reuse in factory-machines.ts. Transport-only machines are
// intentionally outside this producer union.
export type FactoryProducerId =
  | "shredder"
  | "smelter"
  | "rolling-mill"
  | "melt-press"
  | "extruder"
  | "3d-printer"
  | "assembly-plant"
  | "device-plant"
  | "refinery";

export type FactoryProductCategory = "metal" | "plastic" | "combined" | "fuel";
export type FactoryFactStatus = "confirmed" | "supported" | "conflict" | "unknown";

export interface FactoryInput {
  readonly materialId: FactoryMaterialId;
  /** Quantity consumed per recipe operation; null if unconfirmed. */
  readonly quantity: number | null;
}

export interface FactoryRecipe {
  readonly machineId: FactoryProducerId;
  readonly inputs: readonly FactoryInput[];
  readonly outputQuantity: number | null;
  /** Confidence in the ingredient relationship, not in missing quantities. */
  readonly relationshipStatus: "confirmed" | "supported";
  /** Oil drums supply a running refinery rather than a confirmed per-item recipe. */
  readonly inputMode: "recipe" | "feed";
}

export interface FactoryProduct {
  readonly id: FactoryProductId;
  readonly name: string;
  readonly category: FactoryProductCategory;
  readonly recipe: FactoryRecipe;
  /** Fixed design/listed price; not a promise of actual sale proceeds. */
  readonly listedPriceCoins: number | null;
  readonly listedPriceStatus: FactoryFactStatus;
  /** Relative value of the input after processing; not the sale multiplier. */
  readonly processingValueMultiplier: number | null;
  readonly multiplierStatus: FactoryFactStatus;
  /** Observed seconds per finished piece in the recorded machine state. */
  readonly secondsPerPiece: number | null;
  readonly timingStatus: FactoryFactStatus;
  /** A sale-value display from a recorded save, not the default price. */
  readonly observedValueCoins: number | null;
}

export const factoryRawMaterialNames: Readonly<Record<FactoryRawMaterialId, string>> = {
  "metal-scrap": "Metal scrap",
  "plastic-scrap": "Plastic scrap",
  "full-oil-drum": "Full oil drum",
};

export const factoryProducerNames: Readonly<Record<FactoryProducerId, string>> = {
  shredder: "Shredder",
  smelter: "Smelter",
  "rolling-mill": "Rolling mill",
  "melt-press": "Melt press",
  extruder: "Extruder",
  "3d-printer": "3D printer",
  "assembly-plant": "Assembly plant",
  "device-plant": "Device plant",
  refinery: "Refinery",
};

function makeRecipe(
  machineId: FactoryProducerId,
  materialIds: readonly FactoryMaterialId[],
  relationshipStatus: FactoryRecipe["relationshipStatus"],
  exactRatio = false,
  inputMode: FactoryRecipe["inputMode"] = "recipe",
): FactoryRecipe {
  return {
    machineId,
    inputs: materialIds.map((materialId) => ({ materialId, quantity: exactRatio ? 1 : null })),
    outputQuantity: exactRatio ? 1 : null,
    relationshipStatus,
    inputMode,
  };
}

const noFixedPrice = { listedPriceCoins: null, listedPriceStatus: "unknown" } as const;
const noMultiplier = { processingValueMultiplier: null, multiplierStatus: "unknown" } as const;
const noTiming = { secondsPerPiece: null, timingStatus: "unknown" } as const;
const noObservedValue = { observedValueCoins: null } as const;

/**
 * Evidence policy:
 * - I04: image(20261206-005004).webp — in-game production-chain menu.
 * - I07/I08: arcade-machine and mini-excavator recipe screenshots —
 *   direct inputs, 8/min per input and output, 7.5s per piece, design prices.
 * - S-C: full-length I BEAT 100% OF LOST BITCOIN (Full Game) transcript.
 * - S-E: Lost Bitcoin - How To Build A Beginner Automated Factory transcript.
 * - Current reference: https://wikily.gg/lost-bitcoin/factory (index, 2026-12-06).
 * - Older demo reference: https://lostbitcoin.wiki/factory/ (build 26680143).
 *   Demo cycle times and conflicting design prices are not used as current values.
 * Wiki-supported values are not promoted to confirmed UI facts.
 */
export const lostBitcoinFactoryProducts: readonly FactoryProduct[] = [
  // Metal processing. S-E 10:42–11:05. Value factors: Wikily, corroborated by demo.
  {
    id: "metal-shavings", name: "Metal shavings", category: "metal",
    recipe: makeRecipe("shredder", ["metal-scrap"], "supported"),
    ...noFixedPrice, processingValueMultiplier: 1.5, multiplierStatus: "supported",
    ...noTiming, ...noObservedValue,
  },
  {
    id: "metal-ingots", name: "Metal ingots", category: "metal",
    recipe: makeRecipe("smelter", ["metal-shavings"], "supported"),
    ...noFixedPrice, processingValueMultiplier: 2, multiplierStatus: "supported",
    ...noTiming, ...noObservedValue,
  },
  {
    id: "sheet-metal", name: "Sheet metal", category: "metal",
    recipe: makeRecipe("rolling-mill", ["metal-ingots"], "supported"),
    ...noFixedPrice, processingValueMultiplier: 1.8, multiplierStatus: "supported",
    ...noTiming, ...noObservedValue,
  },
  // Plastic processing. S-E 07:28–09:01. No assumed batch counts.
  {
    id: "plastic-flakes", name: "Plastic flakes", category: "plastic",
    recipe: makeRecipe("shredder", ["plastic-scrap"], "supported"),
    ...noFixedPrice, processingValueMultiplier: 1.5, multiplierStatus: "supported",
    ...noTiming, ...noObservedValue,
  },
  {
    id: "plastic-plates", name: "Plastic plates", category: "plastic",
    recipe: makeRecipe("melt-press", ["plastic-flakes"], "supported"),
    ...noFixedPrice, processingValueMultiplier: 1.3, multiplierStatus: "supported",
    ...noTiming, ...noObservedValue,
  },
  {
    id: "filament", name: "Filament", category: "plastic",
    recipe: makeRecipe("extruder", ["plastic-plates"], "supported"),
    ...noFixedPrice, processingValueMultiplier: 1.2, multiplierStatus: "supported",
    ...noTiming, ...noObservedValue,
  },
  // 3D printer. S-C 2:33:52, 3:17:22, 3:24:34; S-D 2:31:06, 2:37:33; I04.
  {
    id: "rubber-duck", name: "Rubber duck", category: "plastic",
    recipe: makeRecipe("3d-printer", ["filament"], "supported"),
    listedPriceCoins: 140, listedPriceStatus: "supported", ...noMultiplier,
    secondsPerPiece: 7.5, timingStatus: "supported", ...noObservedValue,
  },
  {
    id: "toy-rocket", name: "Toy rocket", category: "plastic",
    recipe: makeRecipe("3d-printer", ["filament"], "supported"),
    // Current wiki: 170; older demo: 185. Hold fixed price until UI confirmation.
    listedPriceCoins: null, listedPriceStatus: "conflict", ...noMultiplier,
    ...noTiming, ...noObservedValue,
  },
  {
    id: "piggy-bank", name: "Piggy bank", category: "plastic",
    recipe: makeRecipe("3d-printer", ["filament"], "supported"),
    // Current wiki: 200; older demo: 250. Hold fixed price until UI confirmation.
    listedPriceCoins: null, listedPriceStatus: "conflict", ...noMultiplier,
    ...noTiming, ...noObservedValue,
  },
  {
    id: "tracks", name: "Tracks", category: "plastic",
    recipe: makeRecipe("3d-printer", ["filament"], "confirmed"),
    listedPriceCoins: 120, listedPriceStatus: "supported", ...noMultiplier,
    secondsPerPiece: 7.5, timingStatus: "supported", observedValueCoins: 318,
  },
  {
    id: "robot-eyes", name: "Robot eyes", category: "plastic",
    recipe: makeRecipe("3d-printer", ["filament"], "confirmed"),
    listedPriceCoins: 120, listedPriceStatus: "supported", ...noMultiplier,
    ...noTiming, observedValueCoins: 318,
  },
  // Factory assemblies, not the scattered parts used to repair the small robot.
  // I04 confirms ingredient relationships and save-specific displayed values.
  {
    id: "body", name: "Body", category: "combined",
    recipe: makeRecipe("assembly-plant", ["metal-ingots", "tracks"], "confirmed", true),
    listedPriceCoins: 480, listedPriceStatus: "confirmed", ...noMultiplier,
    secondsPerPiece: 7.5, timingStatus: "confirmed", observedValueCoins: 1200,
  },
  {
    id: "head", name: "Head", category: "combined",
    recipe: makeRecipe("assembly-plant", ["sheet-metal", "robot-eyes"], "confirmed"),
    listedPriceCoins: 520, listedPriceStatus: "confirmed", ...noMultiplier,
    secondsPerPiece: 7.5, timingStatus: "confirmed", observedValueCoins: 1378,
  },
  // Device plant. I07/I08 confirm 1 + 1 + 1 -> 1 for these two recipes.
  {
    id: "mini-excavator", name: "Mini excavator", category: "combined",
    recipe: makeRecipe("device-plant", ["body", "sheet-metal", "metal-ingots"], "confirmed", true),
    listedPriceCoins: 1400, listedPriceStatus: "confirmed", ...noMultiplier,
    secondsPerPiece: 7.5, timingStatus: "confirmed", observedValueCoins: 4340,
  },
  {
    id: "arcade-machine", name: "Arcade machine", category: "combined",
    recipe: makeRecipe("device-plant", ["head", "plastic-plates", "sheet-metal"], "confirmed", true),
    listedPriceCoins: 1500, listedPriceStatus: "confirmed", ...noMultiplier,
    secondsPerPiece: 7.5, timingStatus: "confirmed", observedValueCoins: 4650,
  },
  {
    id: "mini-bot", name: "Mini-Bot", category: "combined",
    recipe: makeRecipe("device-plant", ["head", "body", "sheet-metal"], "confirmed", true),
    listedPriceCoins: 2800, listedPriceStatus: "confirmed", ...noMultiplier,
    secondsPerPiece: 7.5, timingStatus: "confirmed", observedValueCoins: 7000,
  },
  // S-C 6:14:34 confirms drum-fed refinery; Wikily names the fuel output.
  // Do not model a full oil drum as consumed once per canister.
  {
    id: "fuel-canister", name: "Fuel canister", category: "fuel",
    recipe: makeRecipe("refinery", ["full-oil-drum"], "supported", false, "feed"),
    listedPriceCoins: 160, listedPriceStatus: "supported", ...noMultiplier,
    ...noTiming, ...noObservedValue,
  },
];

const productsById = new Map<FactoryProductId, FactoryProduct>(
  lostBitcoinFactoryProducts.map((product) => [product.id, product]),
);

export function getFactoryProduct(id: FactoryProductId): FactoryProduct;
export function getFactoryProduct(id: string): FactoryProduct | undefined;
export function getFactoryProduct(id: string): FactoryProduct | undefined {
  return productsById.get(id as FactoryProductId);
}

export function getFactoryMaterialName(id: FactoryMaterialId): string {
  return productsById.get(id as FactoryProductId)?.name ?? factoryRawMaterialNames[id as FactoryRawMaterialId] ?? id;
}

export function getFactoryProductsByMachine(machineId: FactoryProducerId): readonly FactoryProduct[] {
  return lostBitcoinFactoryProducts.filter((product) => product.recipe.machineId === machineId);
}

export function getFactoryProductsUsing(materialId: FactoryMaterialId): readonly FactoryProduct[] {
  return lostBitcoinFactoryProducts.filter((product) => product.recipe.inputs.some((input) => input.materialId === materialId));
}

/** Theoretical items/min at the recorded pace, not actual throughput. */
export function getFactoryProductsPerMinute(product: FactoryProduct): number | null {
  const seconds = product.secondsPerPiece;
  return seconds !== null && seconds > 0 && product.timingStatus === "confirmed" ? 60 / seconds : null;
}

/** A confirmed direct recipe can be used for direct material arithmetic only.
 * This does not establish that the entire upstream production chain is known.
 */
export function hasExactFactoryRecipe(product: FactoryProduct): boolean {
  const { recipe } = product;
  return recipe.inputMode === "recipe" &&
    recipe.relationshipStatus === "confirmed" &&
    recipe.outputQuantity !== null && Number.isInteger(recipe.outputQuantity) && recipe.outputQuantity > 0 &&
    recipe.inputs.every(({ quantity }) => quantity !== null && Number.isInteger(quantity) && quantity > 0);
}
