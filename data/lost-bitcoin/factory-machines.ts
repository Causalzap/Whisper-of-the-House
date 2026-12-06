// src/data/lost-bitcoin/factory-machines.ts
// Lost Bitcoin shared factory building data — V1.0, 2026-12-06.
// Compatible with factory-products.ts V1.0. Recipes, product timing and value
// multipliers are maintained in that file, not copied into machine records.
// Evidence/validation notes in this file are internal, not player-facing copy.

import {
  factoryProducerNames,
  getFactoryProductsByMachine,
  type FactoryFactStatus,
  type FactoryProducerId,
  type FactoryProduct,
} from "./factory-products";

export const factoryMachineIds = [
  "conveyor-belt", "sorting-gate", "splitter", "merger", "crossing",
  "conveyor-bridge", "crane", "loading-dock", "vault", "shredder",
  "smelter", "rolling-mill", "melt-press", "extruder", "3d-printer",
  "refinery", "assembly-plant", "device-plant", "tool-forge",
] as const;

export type FactoryMachineId = (typeof factoryMachineIds)[number];
export type FactoryMachineCategory =
  | "belts" | "supply" | "sales" | "finds" | "both-lines"
  | "metal" | "plastic" | "combined" | "tool";
export type FactorySide = "left" | "right" | "back" | "front";

// Shop upgrade IDs for later reuse by upgrades.ts. These describe first-level
// access, not the cost of every subsequent level or blueprint.
export const factoryUnlockIds = [
  "elevator", "vault", "smelter", "rolling-mill", "melt-press", "extruder",
  "3d-printer", "splitter", "conveyor-bridge", "refinery", "assembly-plant",
  "device-plant", "tool-forge", "deck-section", "crane-license",
] as const;
export type FactoryUnlockId = (typeof factoryUnlockIds)[number];

export interface FactoryUnlock {
  readonly id: FactoryUnlockId;
  readonly name: string;
  /** First purchase only; never the cumulative cost of all prerequisites. */
  readonly firstLevelCostCoins: number | null;
  readonly costStatus: FactoryFactStatus;
}

export interface FactoryMachineRule {
  readonly text: string;
  readonly status: "confirmed" | "supported";
}

export interface FactoryMachine {
  readonly id: FactoryMachineId;
  readonly name: string;
  readonly category: FactoryMachineCategory;
  /** Per building/placement reference, not the shop unlock fee. */
  readonly buildCostCoins: number | null;
  readonly buildCostStatus: FactoryFactStatus;
  /** All buildings require access to the factory deck. This field identifies
   * the immediate shop gate. Null means that the exact gate is unresolved. */
  readonly unlockId: FactoryUnlockId | null;
  readonly unlockStatus: FactoryFactStatus;
  readonly description: string;
  readonly rules: readonly FactoryMachineRule[];
  /** Known input sides; null means not established by current evidence. */
  readonly inputSides: readonly FactorySide[] | null;
  /** Recorded build preview, not a universal cost for every configuration. */
  readonly observedBuildCost?: {
    readonly coins: number;
    readonly context: string;
  };
}

// Internal references: Owner Map LB12–25, LB38–39; S-C (11h full playthrough),
// S-D (9h co-op), S-E (beginner factory tutorial, V0BJL_M_om0).
// Current wiki search-index references checked 2026-12-06:
// https://wikily.gg/lost-bitcoin/factory — 19 buildings and reference build costs.
// https://wikily.gg/lost-bitcoin/upgrades — shop upgrade names and first prices.
// Older demo reference https://lostbitcoin.wiki/factory/ (build 26680143) is
// corroborative only. Do not import demo machine cycle times or footprint sizes
// as current-release facts. Assembly/device prices also have S-C support.
// Direct screenshot evidence: vault-output, conveyor-bridge, machine-connections,
// arcade-machine-recipe, mini-excavator-recipe, and Tool Forge project images.

export const lostBitcoinFactoryUnlocks: readonly FactoryUnlock[] = [
  { id: "elevator", name: "Elevator", firstLevelCostCoins: 30000, costStatus: "supported" },
  { id: "vault", name: "Vault", firstLevelCostCoins: 2000, costStatus: "supported" },
  { id: "smelter", name: "Smelter", firstLevelCostCoins: 8000, costStatus: "supported" },
  { id: "rolling-mill", name: "Rolling mill", firstLevelCostCoins: 15000, costStatus: "supported" },
  { id: "melt-press", name: "Melt press", firstLevelCostCoins: 6000, costStatus: "supported" },
  { id: "extruder", name: "Extruder", firstLevelCostCoins: 12000, costStatus: "supported" },
  { id: "3d-printer", name: "3D printer", firstLevelCostCoins: 30000, costStatus: "supported" },
  { id: "splitter", name: "Splitter", firstLevelCostCoins: 4000, costStatus: "supported" },
  { id: "conveyor-bridge", name: "Conveyor bridge", firstLevelCostCoins: null, costStatus: "unknown" },
  { id: "refinery", name: "Refinery", firstLevelCostCoins: 60000, costStatus: "supported" },
  // First level only. Further designs require additional purchases.
  { id: "assembly-plant", name: "Assembly plant", firstLevelCostCoins: 55000, costStatus: "supported" },
  { id: "device-plant", name: "Device plant", firstLevelCostCoins: 60000, costStatus: "supported" },
  { id: "tool-forge", name: "Tool forge", firstLevelCostCoins: null, costStatus: "unknown" },
  { id: "deck-section", name: "Deck section", firstLevelCostCoins: 10000, costStatus: "supported" },
  // The older reference lists a first-level cost; the current recording
  // does not establish that level's price. Do not use a later license price.
  { id: "crane-license", name: "Crane license", firstLevelCostCoins: null, costStatus: "unknown" },
];

function supported(text: string): FactoryMachineRule { return { text, status: "supported" }; }
function confirmed(text: string): FactoryMachineRule { return { text, status: "confirmed" }; }

interface MachineEntry {
  readonly id: FactoryMachineId;
  readonly name: string;
  readonly category: FactoryMachineCategory;
  readonly buildCostCoins: number | null;
  readonly unlockId: FactoryUnlockId | null;
  readonly description: string;
  readonly rules: readonly FactoryMachineRule[];
  readonly inputSides?: readonly FactorySide[];
  readonly observedBuildCost?: FactoryMachine["observedBuildCost"];
}

function machine(entry: MachineEntry): FactoryMachine {
  return {
    ...entry,
    buildCostStatus: entry.buildCostCoins === null ? "unknown" : "supported",
    unlockStatus: entry.unlockId === null ? "unknown" : "supported",
    inputSides: entry.inputSides ?? null,
  };
}

export const lostBitcoinFactoryMachines: readonly FactoryMachine[] = [
  machine({
    id: "conveyor-belt", name: "Conveyor belt", category: "belts",
    buildCostCoins: 15, unlockId: "elevator",
    description: "Moves goods along a connected route between machines.",
    rules: [supported("Hold and drag when building to place a longer belt run."),
      supported("Check belt direction and align it with the receiving input.")],
  }),
  machine({
    id: "sorting-gate", name: "Sorting gate", category: "belts",
    buildCostCoins: 400, unlockId: "elevator",
    description: "Routes different material categories to separate processing or sale lines.",
    rules: [supported("Configure the metal, plastic and other routes for the actual layout."),
      confirmed("USB sticks, crates, safes and golden pieces belong to Other."),
      supported("Connect a usable belt to each required exit; an obstructed route can stop the line.")],
  }),
  machine({
    id: "splitter", name: "Splitter", category: "belts",
    buildCostCoins: 250, unlockId: "splitter",
    description: "Distributes incoming goods among connected outgoing routes in turn.",
    rules: [supported("With two working outputs, alternate goods between the two lines."),
      supported("Use a connected outlet to feed another production line or a loading dock."),
      supported("Do not assume an even split when a route is blocked.")],
  }),
  machine({
    id: "merger", name: "Merger", category: "belts",
    buildCostCoins: 250, unlockId: "splitter",
    description: "Combines several incoming lines into one outgoing belt.",
    rules: [supported("Feeds the forward output from the rear and side inputs in turn."),
      supported("A shared downstream belt or machine can become the bottleneck.")],
    inputSides: ["left", "right", "back"],
  }),
  machine({
    id: "crossing", name: "Crossing", category: "belts",
    buildCostCoins: 300, unlockId: "splitter",
    description: "Allows two conveyor routes to cross on the same grid cell without mixing their goods.",
    rules: [supported("Align both pairs of incoming and outgoing belts with the crossing.")],
    // S-E 14:14–14:47 shows placement; throughput was not measured.
  }),
  machine({
    id: "conveyor-bridge", name: "Conveyor bridge", category: "belts",
    buildCostCoins: 500, unlockId: "conveyor-bridge",
    description: "Raises one conveyor route above other belt routes.",
    observedBuildCost: { coins: 500, context: "Off-ramp spanning 2 cells in the recorded build preview" },
    rules: [supported("Place the on-ramp first and then the off-ramp on the other side."),
      supported("The bridge is described as spanning up to four intervening belt cells."),
      confirmed("A two-cell off-ramp preview is available; rotate with R in build mode.")],
  }),
  machine({
    id: "crane", name: "Crane", category: "supply",
    buildCostCoins: 3000, unlockId: "elevator",
    description: "Collects scrap from the heap and deposits it on the factory deck.",
    rules: [supported("Place near a deck edge within reach of the heap and connect the drop point to a belt."),
      supported("Additional cranes need licenses and sufficient deck space."),
      supported("After unlocking Crane filter, dedicate cranes to metal or plastic supply if useful.")],
    // Exact minimum crane spacing is unresolved (S-E 02:22–02:36).
  }),
  machine({
    id: "loading-dock", name: "Loading dock", category: "sales",
    buildCostCoins: 600, unlockId: "elevator",
    description: "Automatically sells goods delivered to it.",
    rules: [supported("Send surplus processed goods here rather than leaving a completed project line blocked."),
      confirmed("Protect crane finds with a vault before the sale route to avoid selling valuables cheaply.")],
  }),
  machine({
    id: "vault", name: "Vault", category: "finds",
    buildCostCoins: 1000, unlockId: "vault",
    description: "Stores valuable crane finds while allowing ordinary scrap to continue along the belt.",
    rules: [confirmed("Stores USB sticks, crates, safes and golden pieces."),
      confirmed("Press E at the vault to retrieve stored finds from the flap beneath its shelves."),
      confirmed("The shelf-side setting switches the belt arrangement; align the route after changing sides."),
      confirmed("A full vault stops the belt until space is freed."),
      supported("Bigger vault adds storage space.")],
  }),
  machine({
    id: "shredder", name: factoryProducerNames.shredder, category: "both-lines",
    buildCostCoins: 2000, unlockId: "elevator",
    description: "Processes scrap into metal shavings or plastic flakes.",
    rules: [supported("Set the shredder to match the material delivered to it."),
      supported("Use a sorting gate or a filtered supply route to prevent incompatible scrap from blocking the input.")],
  }),
  machine({
    id: "smelter", name: factoryProducerNames.smelter, category: "metal",
    buildCostCoins: 6000, unlockId: "smelter",
    description: "Turns metal shavings into metal ingots.",
    rules: [supported("Feed shavings from the metal shredder into the smelter and send ingots onward or to sale.")],
  }),
  machine({
    id: "rolling-mill", name: factoryProducerNames["rolling-mill"], category: "metal",
    buildCostCoins: 10000, unlockId: "rolling-mill",
    description: "Turns metal ingots into sheet metal.",
    rules: [supported("Split sheet metal between the forge and other production or sale lines when needed.")],
  }),
  machine({
    id: "melt-press", name: factoryProducerNames["melt-press"], category: "plastic",
    buildCostCoins: 5000, unlockId: "melt-press",
    description: "Converts plastic flakes into plastic plates.",
    rules: [supported("Feed plastic flakes from a shredder configured for plastic.")],
  }),
  machine({
    id: "extruder", name: factoryProducerNames.extruder, category: "plastic",
    buildCostCoins: 8000, unlockId: "extruder",
    description: "Makes filament from plastic plates.",
    rules: [supported("Keep a branch for direct plastic-plate demand before routing plates into the extruder.")],
  }),
  machine({
    id: "3d-printer", name: factoryProducerNames["3d-printer"], category: "plastic",
    buildCostCoins: 20000, unlockId: "3d-printer",
    description: "Makes a selected printed product from filament.",
    rules: [supported("Select the required design on the machine and supply filament."),
      supported("More designs become available through shop upgrades.")],
  }),
  machine({
    id: "refinery", name: factoryProducerNames.refinery, category: "plastic",
    buildCostCoins: 40000, unlockId: "refinery",
    description: "Uses full oil drums to produce plastic or fuel.",
    rules: [supported("Load full oil drums with E."),
      supported("Choose plastic or fuel output to suit the current production goal.")],
    // Plastic output's precise product ID and drum-to-goods quantities are
    // not established. Do not create a second exact plastic recipe here.
  }),
  machine({
    id: "assembly-plant", name: factoryProducerNames["assembly-plant"], category: "combined",
    buildCostCoins: 35000, unlockId: "assembly-plant",
    description: "Combines metal products and printed parts into a Body or Head.",
    inputSides: ["left", "right"],
    rules: [supported("Deliver both required ingredients to the two inputs."),
      supported("Unlock the needed blueprint before changing the production line.")],
  }),
  machine({
    id: "device-plant", name: factoryProducerNames["device-plant"], category: "combined",
    buildCostCoins: 50000, unlockId: "device-plant",
    description: "Combines three ingredients to manufacture advanced devices.",
    inputSides: ["left", "right", "back"],
    rules: [confirmed("Ingredients can arrive from any of the three inputs; their side assignment does not matter."),
      confirmed("The three displayed blueprints have the same observed production time."),
      supported("Unlock the required blueprint in the shop and keep all three ingredient routes supplied.")],
  }),
  machine({
    id: "tool-forge", name: "Tool forge", category: "tool",
    buildCostCoins: 5000, unlockId: "tool-forge",
    description: "Receives factory goods for the Maw and Scrap Colossus projects.",
    inputSides: ["left", "right", "back"],
    rules: [confirmed("Supplies arrive from the left, right and rear."),
      confirmed("Goods that the current project does not need wait at the forge."),
      confirmed("Select a required good to view its production chain."),
      confirmed("After the required materials arrive, assemble the project at the bench.")],
  }),
];

/** Additional measured/observed facts. They are not guaranteed across upgrades. */
export const factoryMachineFacts = {
  vault: {
    observedCapacity: 12,
    capacityStatus: "confirmed",
    // Current wiki describes this upgrade; exact level in screenshot unknown.
    capacityAddedPerBiggerVaultLevel: 12,
    capacityUpgradeStatus: "supported",
    stopsBeltWhenFull: true,
    findCategories: ["USB sticks", "Crates", "Safes", "Golden pieces"],
    retrievalKey: "E",
    shelfSides: ["left", "right"],
  },
  crane: {
    minimumSpacingCells: null,
    spacingStatus: "unknown",
  },
  conveyorBridge: {
    observedSpanCells: 2,
    observedSpanStatus: "confirmed",
    referenceMaxSpanCells: 4,
    maxSpanStatus: "supported",
  },
  // Recorded build-mode HUD. Normal tool controls may differ outside build mode.
  buildControls: { menu: "Q", move: "V", demolish: "G", tools: "B", rotate: "R", info: "Left Mouse Button" },
} as const;

const machinesById = new Map<FactoryMachineId, FactoryMachine>(
  lostBitcoinFactoryMachines.map((entry) => [entry.id, entry]),
);
const unlocksById = new Map<FactoryUnlockId, FactoryUnlock>(
  lostBitcoinFactoryUnlocks.map((entry) => [entry.id, entry]),
);

export function getFactoryMachine(id: FactoryMachineId): FactoryMachine;
export function getFactoryMachine(id: string): FactoryMachine | undefined;
export function getFactoryMachine(id: string): FactoryMachine | undefined {
  return machinesById.get(id as FactoryMachineId);
}

export function getFactoryMachinesByCategory(category: FactoryMachineCategory): readonly FactoryMachine[] {
  return lostBitcoinFactoryMachines.filter((entry) => entry.category === category);
}

export function getFactoryUnlock(id: FactoryUnlockId): FactoryUnlock | undefined {
  return unlocksById.get(id);
}

export function getFactoryMachineUnlock(id: FactoryMachineId): FactoryUnlock | undefined {
  const unlockId = getFactoryMachine(id)?.unlockId;
  return unlockId ? getFactoryUnlock(unlockId) : undefined;
}

export function isFactoryProducer(id: FactoryMachineId): id is FactoryProducerId {
  return Object.prototype.hasOwnProperty.call(factoryProducerNames, id);
}

/** Product list derived from the existing shared recipe data. Tool Forge projects
 * are deliberately excluded; forge-projects.ts will maintain their requirements. */
export function getFactoryMachineProducts(id: FactoryMachineId): readonly FactoryProduct[] {
  return isFactoryProducer(id) ? getFactoryProductsByMachine(id) : [];
}
