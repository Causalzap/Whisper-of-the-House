// Lost Bitcoin — forge projects V1.0 (2026-12-06).
// Owner Map LB25–30. The project screenshots confirm direct requirements,
// not the quantities of every upstream recipe. Recorded build IDs unknown.
import { getFactoryProduct, type FactoryProductId, type FactoryFactStatus } from "./factory-products";
import { getFactoryMachine } from "./factory-machines";

export const forgeProjectIds = ["widemouth", "giant-tank", "tube-mail", "scrap-colossus"] as const;
export type ForgeProjectId = (typeof forgeProjectIds)[number];
export interface ForgeRequirement {
  readonly productId: FactoryProductId;
  readonly quantity: number;
}
export interface ForgeProject {
  readonly id: ForgeProjectId;
  readonly name: string;
  readonly group: "maw" | "colossus";
  readonly stage: 1 | 2 | 3 | null;
  readonly previousProjectId: ForgeProjectId | null;
  readonly requirements: readonly ForgeRequirement[];
  readonly requirementStatus: "confirmed";
  readonly effect: string;
  readonly effectStatus: "confirmed";
  readonly achievementId: string | null;
}

export const lostBitcoinForgeProjects: readonly ForgeProject[] = [
  // image(20261206-005706).webp; S-C 2:26:03–2:26:24.
  { id: "widemouth", name: "Widemouth", group: "maw", stage: 1, previousProjectId: null,
    requirements: [{ productId: "sheet-metal", quantity: 240 }, { productId: "plastic-plates", quantity: 180 }, { productId: "rubber-duck", quantity: 120 }],
    requirementStatus: "confirmed", effect: "Widens the vacuum's suction cone and strengthens its pull.", effectStatus: "confirmed", achievementId: null },
  // image(20261206-005428).webp; S-D 5:13:21, 5:40:40.
  { id: "giant-tank", name: "Giant tank", group: "maw", stage: 2, previousProjectId: "widemouth",
    requirements: [{ productId: "sheet-metal", quantity: 300 }, { productId: "filament", quantity: 240 }, { productId: "body", quantity: 120 }],
    requirementStatus: "confirmed", effect: "Increases the capacity of the vacuum tank.", effectStatus: "confirmed", achievementId: null },
  // image(20261206-004853).webp; finished notification image(20261206-005119).webp.
  { id: "tube-mail", name: "Tube mail", group: "maw", stage: 3, previousProjectId: "giant-tank",
    requirements: [{ productId: "plastic-plates", quantity: 240 }, { productId: "mini-bot", quantity: 90 }, { productId: "head", quantity: 120 }],
    requirementStatus: "confirmed", effect: "Sends the contents of a full tank straight to the furnace.", effectStatus: "confirmed", achievementId: "the_maw" },
  // lost-bitcoin-scrap-colossus-recipe.webp; S-C 6:14:08.
  { id: "scrap-colossus", name: "Scrap Colossus", group: "colossus", stage: null, previousProjectId: null,
    requirements: [{ productId: "sheet-metal", quantity: 1500 }, { productId: "plastic-plates", quantity: 600 }, { productId: "mini-excavator", quantity: 160 }, { productId: "arcade-machine", quantity: 160 }, { productId: "mini-bot", quantity: 240 }],
    requirementStatus: "confirmed", effect: "Collects scrap autonomously, transforms into a jet, and launches full loads to the furnace.", effectStatus: "confirmed", achievementId: "colossus" },
];

// Keep conflicting version-sensitive numbers out of current calculations.
// Uploaded Giant tank UI says five times (German); Wikily 2026-12-06 says three.
export const giantTankCapacity = {
  currentMultiplier: null,
  status: "conflict" as FactoryFactStatus,
  recordedUiMultiplier: 5,
  referenceMultiplier: 3,
} as const;

// Wikily /lost-bitcoin/scrap-colossus, 2026-12-06. Not confirmed by our UI.
export const scrapColossusReferenceStats = {
  tankPieces: 2000,
  tankStatus: "confirmed",
  findCapacity: 500,
  findCapacityStatus: "confirmed",
  robotReachMeters: 10,
  robotReachStatus: "confirmed",
  jetCooldownSeconds: 75,
  jetCooldownStatus: "supported",
  status: "supported" as FactoryFactStatus,
} as const;

export const forgeAssembly = {
  machineId: "tool-forge",
  manualAssemblyRequired: true,
  actions: ["Fit parts", "Drive screws", "Weld", "Switch on"],
  // Exact per-stage interaction sequence is not established.
  status: "confirmed",
} as const;

export function getForgeMachine() { return getFactoryMachine(forgeAssembly.machineId); }
export function getForgeProject(id: string): ForgeProject | undefined {
  return lostBitcoinForgeProjects.find((project) => project.id === id);
}
export function getForgeProjectRequirements(id: ForgeProjectId) {
  const project = getForgeProject(id);
  if (!project) throw new RangeError(`Unknown forge project: ${id}`);
  return project.requirements.map((requirement) => ({ ...requirement, product: getFactoryProduct(requirement.productId) }));
}
/** Direct deliveries only. Does not expand intermediate products or recipes. */
export function getForgeProjectTotal(project: ForgeProject): number {
  return project.requirements.reduce((sum, requirement) => sum + requirement.quantity, 0);
}
export function getCombinedForgeRequirements(ids: readonly ForgeProjectId[]): readonly ForgeRequirement[] {
  const totals = new Map<FactoryProductId, number>();
  for (const id of new Set(ids)) {
    const project = getForgeProject(id);
    if (!project) throw new RangeError(`Unknown forge project: ${id}`);
    for (const { productId, quantity } of project.requirements) totals.set(productId, (totals.get(productId) ?? 0) + quantity);
  }
  return Array.from(totals, ([productId, quantity]) => ({ productId, quantity }));
}
/** `delivered` means goods already accepted by the selected Tool Forge project,
 * not backpack stock or inventory shared across multiple projects. */
export function getForgeRemainingRequirements(project: ForgeProject, delivered: Readonly<Partial<Record<FactoryProductId, number>>> = {}) {
  return project.requirements.map(({ productId, quantity }) => {
    const raw = delivered[productId] ?? 0;
    const accepted = Number.isFinite(raw) ? Math.min(quantity, Math.max(0, Math.floor(raw))) : 0;
    return { productId, required: quantity, delivered: accepted, remaining: quantity - accepted };
  });
}
/** No timing estimate for unconfirmed product times, unknown products or invalid
 * machine counts. Parallel machines, continuous feed, no transport/assembly. */
export function estimateForgeProductMinutes(productId: FactoryProductId, quantity: number, machines: number): number | null {
  if (!Number.isSafeInteger(quantity) || quantity < 0 || !Number.isSafeInteger(machines) || machines < 1) return null;
  const product = getFactoryProduct(productId);
  if (product.timingStatus !== "confirmed" || product.secondsPerPiece === null || product.secondsPerPiece <= 0) return null;
  return Math.ceil(quantity / machines) * product.secondsPerPiece / 60;
}
