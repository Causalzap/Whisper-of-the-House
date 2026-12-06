// Lost Bitcoin — selected progression upgrades V1.0 (2026-12-06).
// Owner Map LB05–12, LB31–33, LB40–43. Not the complete shop or level-price tree.
// Reference: https://wikily.gg/lost-bitcoin/upgrades and /upgrade-planner (2026-12-06).
// Launch transcripts and third-party prices are supported, not current UI confirmation.
// Daylight and Head lamp prerequisite: https://steamdb.info/patchnotes/27166350/.
// All prices are first-level references. Multiplayer host price settings may differ.
import { lostBitcoinFactoryUnlocks } from "./factory-machines";
import type { FactoryFactStatus } from "./factory-products";
import type { ForgeProjectId } from "./forge-projects";

export type UpgradeBranch = "player" | "tools" | "furnace" | "automation" | "search" | "factory";
export interface LostBitcoinUpgrade {
  readonly id: string;
  readonly name: string;
  /** Browsing group for the guide; not a certified copy of the full in-game tree. */
  readonly branch: UpgradeBranch;
  readonly firstLevelCostCoins: number | null;
  readonly costStatus: FactoryFactStatus;
  readonly maxLevel: number | null;
  readonly maxLevelStatus: FactoryFactStatus;
  readonly effect: string;
  readonly effectStatus: "supported" | "confirmed";
  readonly knownPrerequisites: readonly { readonly upgradeId: string; readonly level: number }[];
  /** Null / an empty list does not mean this upgrade has no prerequisites. */
  readonly prerequisitesComplete: false;
  readonly requiredProjectId: ForgeProjectId | null;
}

type Seed = readonly [id: string, name: string, branch: UpgradeBranch, price: number | null, effect: string, maxLevel?: number];
// Source-backed selection for player decisions, not copied from an entire wiki.
const seeds: readonly Seed[] = [
  ["backpack", "Backpack", "player", 40, "Carry small items in inventory; use F to stash them and double-tap F to unload.", 10],
  ["appraisers-eye", "Appraiser's eye", "player", 30, "Inspect the coin value of a piece before burning it."],
  ["quick-stash", "Quick stash", "player", 1500, "Stash the targeted piece directly with F."],
  ["carry-strength", "Carry strength", "player", 15, "Increase how much weight you can lift."],
  ["throw-magnet-shot", "Throw & magnet shot", "player", 95, "Increase throw distance and magnet discharge distance."],
  ["walk-speed", "Walk speed", "player", 75, "Move faster between the heap and platform."],
  ["jump-power", "Jump power", "player", 40, "Jump higher."],
  ["head-lamp", "Head lamp", "player", null, "Improve visibility in the heap.", 5],
  ["daylight", "Daylight", "player", null, "Illuminate the heap at depth; can be toggled in the shop."],
  ["jetpack", "Jetpack", "player", null, "Use upward thrust in the air."],
  ["grappling-hook", "Grappling hook", "tools", 1500, "Hold R to pull yourself toward the targeted point."],
  ["grappling-hook-speed", "Grappling hook speed", "tools", 1000, "Travel faster with the hook."],
  ["grappling-hook-reach", "Grappling hook reach", "tools", 3000, "Extend the hook's range."],
  ["pit-lift", "Pit lift", "tools", 12000, "Place a lift by a pit to help return to the surface."],
  ["hook-grip", "Hook grip", "tools", 70000, "Target a lift grip with the grappling hook."],
  ["more-ropes", "More ropes", "tools", 30000, "Add ropes to the pit lift."],
  ["muscles", "Muscles", "tools", 2000, "Improve lifting ability and reach."],
  ["hydraulic-muscles", "Hydraulic muscles", "tools", 150000, "Handle heavier rubble."],
  ["scrap-vacuum", "Scrap vacuum", "tools", 200, "Gather loose light pieces in its tank; discharge with right mouse button."],
  ["vacuum-tank", "Vacuum tank", "tools", 200, "Increase the tank capacity."],
  ["suction-power", "Suction power", "tools", null, "Collect heavier pieces with the vacuum."],
  ["blowout-speed", "Blowout speed", "tools", null, "Discharge the tank faster."],
  ["multi-nozzle", "Multi-nozzle", "tools", null, "Discharge more pieces at once."],
  ["golden-vacuum", "Gold vacuum", "tools", 8000, "Enable vacuum collection of golden pieces."],
  ["finds-vacuum", "Finds vacuum", "tools", 6000, "Automatically stash robot repair parts and cat shelter components in the backpack, but not USB sticks. Can be toggled in the shop.", 1],
  ["magnet", "Magnet", "tools", 15000, "Collect magnetic scrap and discharge it toward the furnace."],
  ["magnet-capacity", "Magnet capacity", "tools", null, "Increase the number of pieces held by the magnet."],
  ["magnet-strength", "Magnet strength", "tools", null, "Increase the weight the magnet can lift."],
  ["magnet-radius", "Magnet radius", "tools", null, "Extend the collection area."],
  ["eddy-current-coil", "Eddy current coil", "tools", 500000, "Collect non-ferrous metals and lift heavier magnetic pieces."],
  ["turbo-vacuum", "Turbo vacuum", "tools", 760000, "Extend vacuum collection to heavier materials."],
  ["cutting-torch", "Cutting torch", "tools", 450000, "Cut into wrecks and open safes without a key."],
  ["torch-speed", "Torch speed", "tools", 232000, "Reduce the time needed to cut."],
  ["explosive-charge", "Explosive charge", "tools", 1000000, "Left-click to attach a charge to a vehicle, then right-click to detonate it into collectible pieces.", 1],
  ["vehicle-vacuum", "Vehicle vacuum", "tools", 12000000, "Collect vehicles with the vacuum."],
  ["wreck-vacuum", "Wreck vacuum", "tools", 40000000, "Collect wreck material with the vacuum."],
  ["black-hole-shot", "Black hole shot", "tools", 24000000, "Use a charged shot to remove scrap across a large area."],
  ["black-hole", "Black hole", "tools", 60000000, "Increase the vacuum's collection capability after completing the Maw."],
  ["tube-mail-turbo", "Tube mail turbo", "tools", 40000000, "Transfer the full vacuum tank at once so suction can continue."],
  ["triple-shot", "Triple shot", "tools", 80000000, "Expand the black-hole shot capability."],
  ["giant-holes", "Giant holes", "tools", 200000000, "Enlarge the black holes."],
  ["sky-beam", "Sky beam", "tools", 800000000, "Press C to aim, then press C again to clear a large area of scrap.", 1],
  ["furnace-efficiency", "Furnace efficiency", "furnace", 60, "Increase the coins earned by burning scrap.", 15],
  ["furnace-mouth", "Furnace mouth", "furnace", 80, "Enlarge the furnace opening."],
  ["auto-hopper", "Auto hopper", "furnace", 3000, "Pull in loose scrap near the furnace."],
  ["hopper-range", "Hopper range", "furnace", 2500, "Expand the hopper's collection area."],
  ["ember-streak", "Ember streak", "furnace", null, "Improve the bonus for continuous burning."],
  ["stick-guard", "Stick guard", "furnace", 15000, "Prevent USB sticks from burning; the furnace ejects them instead.", 1],
  ["collector-drone", "Collector drone", "automation", 3000, "Transport scrap out of the heap.", 8],
  ["drone-load", "Drone load", "automation", 30000, "Increase the amount a drone carries per trip.", 3],
  ["inferno-drones", "Inferno drones", "automation", null, "Enable drone burning; the December 5 patch also affects cat-food collection."],
  ["scrap-miner", "Scrap miner", "automation", 3000, "Compress nearby collected scrap into cubes."],
  ["miner-hydraulics", "Miner hydraulics", "automation", 40000, "Handle heavier pieces with the scrap miner."],
  ["miner-reach", "Miner reach", "automation", null, "Increase the scrap miner's reach."],
  ["miner-speed", "Miner speed", "automation", null, "Increase miner processing speed."],
  ["press-chamber", "Press chamber", "automation", null, "Increase the scrap included in each cube."],
  ["cube-store", "Cube store", "automation", null, "Keep finished cubes inside a miner while it continues operating."],
  ["stick-collector", "Stick collector", "automation", 4000, "Reserve a compartment in a miner for USB sticks."],
  ["big-stick-compartment", "Big stick compartment", "automation", 12000, "Expand the miner's stick storage."],
  ["stick-station", "Stick station", "automation", null, "Place a USB storage station."],
  ["stick-dispatch", "Stick dispatch", "automation", 25000, "Send collected sticks to a Stick station."],
  ["bigger-bin", "Bigger bin", "automation", null, "Increase the repaired robot's scrap capacity."],
  ["robot-hydraulics", "Robot hydraulics", "automation", null, "Increase the weight the small robot can lift."],
  ["finds-mat", "Finds mat", "automation", null, "Increase the storage area for the robot's finds."],
  ["stick-scanner", "Stick scanner", "automation", 25000, "Let the repaired robot read USB sticks at the computer."],
  ["turbo-scan", "Turbo scan", "automation", 30000000, "Scan USB sticks four times as fast and crack encrypted sticks."],
  ["oil-pump", "Oil pump", "automation", 1200000, "Collect oil for transport or processing."],
  ["drum-launcher", "Drum launcher", "automation", 50000, "Allow oil pumps to launch full drums to relays or directly into the furnace.", 1],
  ["scrap-colossus", "Scrap Colossus", "automation", 10000000, "Unlock the Colossus manufacturing project; purchase alone does not build it."],
  ["x-ray-pulse", "X-ray pulse", "search", 4000, "Highlight hidden crates during a scan."],
  ["pulse-range", "Pulse range", "search", 34800, "Extend scan range."],
  ["pulse-battery", "Pulse battery", "search", 15000, "Shorten the interval between scans."],
  ["stick-finder", "Stick finder", "search", 1000000, "Reveal USB sticks with the X-ray pulse. The genuine Bitcoin stick stands out from ordinary sticks.", 1],
  ["wreck-finder", "Wreck finder", "search", 120000, "Reveal wrecks during a scan."],
  ["trophy-finder", "Trophy finder", "search", 40000, "Reveal trophies during a scan."],
  ["safe-finder", "Safe finder", "search", 360000, "Reveal safes during a scan."],
  ["gold-finder", "Gold finder", "search", 600000, "Reveal golden pieces during a scan."],
  ["multi-reader", "Multi-reader", "search", 4000, "Add one computer socket per level, increasing the total from one to four.", 3],
  ["stick-bundle", "Stick bundle", "search", 3000, "Insert multiple held sticks together."],
  ["stick-refill", "Stick refill", "search", 8000, "Supply the reader from your backpack."],
  ["stick-luck", "Stick luck", "search", 5000, "Reduce empty-stick outcomes and improve the chance of higher prizes."],
  ["scan-streak", "Scan streak", "search", null, "Reward consecutive USB readings."],
  ["crate-cracker", "Crate cracker", "search", null, "Automate opening nearby crates and safes."],
  ["bigger-vault", "Bigger vault", "factory", 6000, "Increase storage in each vault.", 3],
  ["crane-filter", "Crane filter", "factory", null, "Restrict a crane's collection to selected material types."],
  ["crane-speed", "Crane speed", "factory", null, "Increase crane throughput."],
  ["factory-belts", "Factory belts", "factory", null, "Increase belt throughput."],
  ["print-designs", "Print designs", "factory", 40000, "Unlock additional printer blueprints."],
  ["machine-speed", "Machine speed", "factory", null, "Increase manufacturing throughput."],
  ["drum-feed", "Drum feed", "factory", 50000, "Route oil drums to the refinery using compatible transport upgrades."],
];

const effectByFactoryUnlock: Readonly<Record<string, string>> = {
  elevator: "Open access to the factory deck.", vault: "Unlock find-protection storage.", smelter: "Unlock metal ingot production.",
  "rolling-mill": "Unlock sheet metal production.", "melt-press": "Unlock plastic plate production.", extruder: "Unlock filament production.",
  "3d-printer": "Unlock filament-based manufacturing.", splitter: "Unlock additional belt-routing buildings.", "conveyor-bridge": "Unlock raised belt crossings.",
  refinery: "Unlock oil processing.", "assembly-plant": "Unlock assembly production.", "device-plant": "Unlock advanced device manufacturing.",
  "tool-forge": "Unlock manufacturing of the Maw and later projects.", "deck-section": "Expand the factory floor.", "crane-license": "Allow more cranes.",
};

export const lostBitcoinUpgrades: readonly LostBitcoinUpgrade[] = [
  ...seeds.map(([id, name, branch, price, effect, maxLevel]): LostBitcoinUpgrade => ({
    id, name, branch, firstLevelCostCoins: price,
    costStatus: id === "jetpack" ? "conflict" : price === null ? "unknown" : "supported",
    maxLevel: maxLevel ?? null, maxLevelStatus: maxLevel === undefined ? "unknown" : id === "head-lamp" ? "confirmed" : "supported", effect, effectStatus: id === "daylight" ? "confirmed" : "supported",
    knownPrerequisites:
    id === "daylight"
      ? [{ upgradeId: "head-lamp", level: 5 }]
      : id === "drone-load"
        ? [{ upgradeId: "collector-drone", level: 2 }]
        : id === "tube-mail-turbo"
          ? [{ upgradeId: "black-hole-shot", level: 1 }]
          : [],    prerequisitesComplete: false,
    requiredProjectId: id === "black-hole" || id === "tube-mail-turbo" ? "tube-mail" : null,
  })),
  // Reuse the machine module's unlock records so the shop price is maintained once.
  ...lostBitcoinFactoryUnlocks.map((u): LostBitcoinUpgrade => ({
    id: u.id, name: u.name, branch: "factory", firstLevelCostCoins: u.firstLevelCostCoins, costStatus: u.costStatus,
    maxLevel: null, maxLevelStatus: "unknown", effect: effectByFactoryUnlock[u.id], effectStatus: "supported",
    knownPrerequisites: [], prerequisitesComplete: false, requiredProjectId: null,
  })),
];

// Known reference levels only. Do not extrapolate a rounding or price formula.
export const lostBitcoinReferenceLevels = {
  backpack: { status: "supported", levels: [{ level: 1, costCoins: 40, slots: 4 }, { level: 2, costCoins: 100, slots: 8 }, { level: 3, costCoins: 250, slots: 12 }, { level: 4, costCoins: 625, slots: 16 }, { level: 5, costCoins: 1560, slots: 20 }] },
  furnaceEfficiency: { status: "supported", levels: [{ level: 1, costCoins: 60, yieldMultiplier: 1.15 }, { level: 2, costCoins: 117, yieldMultiplier: 1.30 }, { level: 3, costCoins: 228, yieldMultiplier: 1.45 }, { level: 4, costCoins: 445, yieldMultiplier: 1.60 }, { level: 5, costCoins: 868, yieldMultiplier: 1.75 }] },
  collectorDrone: { status: "supported", levels: [{ level: 1, costCoins: 3000, drones: 1 }, { level: 2, costCoins: 8000, drones: 2 }] },
} as const;

export function getLostBitcoinUpgrade(id: string): LostBitcoinUpgrade | undefined { return lostBitcoinUpgrades.find((u) => u.id === id); }
export function getLostBitcoinUpgradesByBranch(branch: UpgradeBranch): readonly LostBitcoinUpgrade[] { return lostBitcoinUpgrades.filter((u) => u.branch === branch); }
