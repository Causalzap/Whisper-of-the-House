/**
 * HUNGER — scoped item index for the quest and inventory guides.
 * Companion to quests.ts (Open Beta / Playtest 6.0).
 *
 * IDs are stable local keys, not game-internal identifiers.
 * Categories are editorial inventory groups, not exact game UI categories.
 * Quest-reference entries preserve the companion quest file's identifiers and
 * display labels; they are not independently verified item-stat records.
 * Optional item attributes are omitted when not established.
 * Community-listed stats are provisional until EA/game UI review.
 * Base value is per unit, NOT a live vendor quote or price recommendation.
 * No quest quantities or reverse quest links are stored here.
 * Internal lookup references: hunger-companion.com/items/<id> (selected items
 * only), supplied Early Game Guide, Looting Guide and Jacques Folly run.
 */
import {
  hungerQuests,
  hungerQuestDataVersion,
  hungerQuestRequiredItemIds,
  getHungerQuestsByItem,
  getHungerQuestItemDemands,
  type HungerQuest,
  type HungerQuestItemDemand,
} from "./quests";

export const hungerItemDataVersion = hungerQuestDataVersion;

export const hungerItemCategories = [
  "material", "valuable", "trophy", "ammunition", "drink", "food",
  "weapon", "medicine", "key", "bag", "lockbox",
] as const;
export type HungerItemCategory = (typeof hungerItemCategories)[number];
export type HungerItemRarity = "common" | "uncommon" | "rare" | "epic" | "legendary";
export type HungerItemStatus = "quest-reference" | "community-listed" | "reported" | "needs-review";
export type HungerItemValue = { gold: number; silver: number; copper: number };
export type HungerItem = {
  id: string;
  name: string;
  category: HungerItemCategory;
  rarity?: HungerItemRarity;
  maxStack?: number;
  baseValue?: HungerItemValue;
  capacity?: { kind: "item-slots" | "weapon-slots"; count: number };
  keyUses?: number;
  status: HungerItemStatus;
  /** Internal only. Do not render in player-facing tables. */
  reviewNote?: string;
};

export const hungerItems: readonly HungerItem[] = [
  // Material
  { id: "arsenic", name: "Arsenic", category: "material", status: "quest-reference" },
  { id: "bezoar", name: "Bezoar", category: "material", status: "quest-reference" },
  { id: "bog-iron", name: "Bog Iron", category: "material", status: "quest-reference" },
  { id: "boiled-leather", name: "Boiled Leather", category: "material", status: "quest-reference" },
  { id: "bone-char", name: "Bone Char", category: "material", status: "quest-reference" },
  { id: "brown-onion", name: "Brown Onion", category: "material", status: "quest-reference" },
  { id: "canvas-patch", name: "Canvas Patch", category: "material", status: "quest-reference" },
  { id: "chalkstone", name: "Chalkstone", category: "material", status: "quest-reference" },
  { id: "charcoal", name: "Charcoal", category: "material", rarity: "uncommon", maxStack: 20, baseValue: { gold: 0, silver: 0, copper: 23 }, status: "community-listed" },
  { id: "chipped-flint", name: "Chipped Flint", category: "material", status: "quest-reference" },
  { id: "coarse-sand", name: "Coarse Sand", category: "material", status: "quest-reference" },
  { id: "damp-rag", name: "Damp Rag", category: "material", rarity: "common", maxStack: 5, baseValue: { gold: 0, silver: 0, copper: 4 }, status: "community-listed" },
  { id: "distilled-water", name: "Distilled Water", category: "material", status: "quest-reference" },
  { id: "flour", name: "Flour", category: "material", rarity: "common", maxStack: 20, baseValue: { gold: 0, silver: 0, copper: 3 }, status: "community-listed" },
  { id: "fresh-egg", name: "Fresh Egg", category: "material", rarity: "uncommon", maxStack: 10, baseValue: { gold: 0, silver: 0, copper: 16 }, status: "community-listed" },
  { id: "glass-vial", name: "Glass Vial", category: "material", status: "quest-reference" },
  { id: "hartshorn", name: "Hartshorn", category: "material", status: "quest-reference" },
  { id: "impeccable-twine", name: "Impeccable Twine", category: "material", status: "quest-reference" },
  { id: "iron-nails", name: "Iron Nails", category: "material", status: "quest-reference" },
  { id: "lard", name: "Lard", category: "material", status: "quest-reference" },
  { id: "opium", name: "Opium", category: "material", rarity: "rare", maxStack: 20, baseValue: { gold: 0, silver: 1, copper: 41 }, status: "community-listed" },
  { id: "rye", name: "Rye", category: "material", status: "quest-reference" },
  { id: "saltpetre", name: "Saltpetre", category: "material", maxStack: 20, baseValue: { gold: 0, silver: 0, copper: 3 }, status: "community-listed" },
  { id: "seamstress-needle", name: "Seamstress Needle", category: "material", status: "quest-reference" },

  {
    id: "tallow-balm",
    name: "Tallow Balm",
    category: "material",
    rarity: "common",
    maxStack: 10,
    baseValue: { gold: 0, silver: 0, copper: 6 },
    status: "community-listed",
    reviewNote: "Open Beta item tooltip confirms Common rarity and the Bare Necessities quest association.",
  },
    
  { id: "thick-branch", name: "Thick Branch", category: "material", status: "quest-reference" },
  { id: "thyme", name: "Thyme", category: "material", status: "needs-review", reviewNote: "Possible Ratalouis ingredient; quantity unresolved. No demand generated until quests.ts is updated." },
  { id: "twine-ball", name: "Twine Ball", category: "material", status: "quest-reference" },
  { id: "whale-oil", name: "Whale Oil", category: "material", status: "quest-reference" },
  { id: "woodchips", name: "Woodchips", category: "material", status: "quest-reference" },
  { id: "wool-blanket", name: "Wool Blanket", category: "material", status: "quest-reference" },
  // Valuable
  { id: "china-bowl", name: "China Bowl", category: "valuable", maxStack: 3, baseValue: { gold: 0, silver: 3, copper: 10 }, status: "community-listed" },
  { id: "large-silver-candlestick", name: "Large Silver Candlestick", category: "valuable", status: "quest-reference" },
  { id: "opium-pipe", name: "Opium Pipe", category: "valuable", rarity: "epic", maxStack: 5, baseValue: { gold: 0, silver: 7, copper: 36 }, status: "community-listed" },
  { id: "silver-candleholder", name: "Silver Candleholder", category: "valuable", status: "quest-reference" },
  { id: "silver-candlestick", name: "Silver Candlestick", category: "valuable", status: "quest-reference" },
  { id: "silver-dish", name: "Silver Dish", category: "valuable", status: "quest-reference" },
  { id: "toy-doll", name: "Toy Doll", category: "valuable", status: "quest-reference" },
  // Trophy
  { id: "bloat-spine", name: "Bloat Spine", category: "trophy", status: "quest-reference" },
  { id: "brute-foot", name: "Brute Foot", category: "trophy", status: "quest-reference" },
  { id: "dreg-head", name: "Dreg Head", category: "trophy", status: "quest-reference" },
  { id: "drooler-jaw", name: "Drooler Jaw", category: "trophy", status: "quest-reference" },
  { id: "pale-lady-eye", name: "Pale Lady Eye", category: "trophy", status: "quest-reference" },
  { id: "pitchskin-foot", name: "Pitchskin Foot", category: "trophy", status: "quest-reference" },
  { id: "shambler-hand", name: "Shambler Hand", category: "trophy", status: "quest-reference" },
  { id: "waif-head", name: "Waif Head", category: "trophy", status: "quest-reference" },
  // Ammunition
  { id: "exotic-ammunition", name: "Exotic Ammunition", category: "ammunition", rarity: "epic", maxStack: 10, baseValue: { gold: 0, silver: 80, copper: 0 }, status: "community-listed" },
  { id: "heavy-ammunition", name: "Heavy Ammunition", category: "ammunition", rarity: "rare", maxStack: 20, baseValue: { gold: 0, silver: 2, copper: 0 }, status: "community-listed" },
  // Drink
  { id: "spoiled-rum", name: "Spoiled Rum", category: "drink", status: "quest-reference" },
  { id: "tavern-wine", name: "Tavern Wine", category: "drink", maxStack: 5, baseValue: { gold: 0, silver: 0, copper: 18 }, status: "community-listed" },
  { id: "thin-mead", name: "Thin Mead", category: "drink", maxStack: 5, baseValue: { gold: 0, silver: 0, copper: 11 }, status: "community-listed" },
  // Food
  { id: "grey-ham", name: "Grey Ham", category: "food", rarity: "common", maxStack: 5, baseValue: { gold: 0, silver: 0, copper: 26 }, status: "community-listed" },
  // Weapon
  { id: "cavalier", name: "Cavalier", category: "weapon", status: "quest-reference" },
  { id: "longboy", name: "Longboy", category: "weapon", maxStack: 1, baseValue: { gold: 0, silver: 1, copper: 31 }, status: "community-listed" },
  // Medicine
  { id: "crude-ampoule", name: "Crude Ampoule", category: "medicine", rarity: "common", maxStack: 1, baseValue: { gold: 0, silver: 0, copper: 32 }, status: "community-listed" },
  { id: "crude-bloodbag", name: "Crude Bloodbag", category: "medicine", baseValue: { gold: 0, silver: 1, copper: 30 }, status: "community-listed" },
  { id: "sealed-bloodbag", name: "Sealed Bloodbag", category: "medicine", rarity: "uncommon", maxStack: 1, baseValue: { gold: 0, silver: 5, copper: 31 }, status: "community-listed" },
  // Key
  { id: "bloodbox-key", name: "Bloodbox Key", category: "key", maxStack: 1, baseValue: { gold: 0, silver: 83, copper: 35 }, status: "community-listed" },
  { id: "bronze-key", name: "Bronze Key", category: "key", rarity: "uncommon", maxStack: 5, baseValue: { gold: 0, silver: 4, copper: 60 }, status: "community-listed" },
  { id: "gold-key", name: "Gold Key", category: "key", rarity: "epic", maxStack: 5, baseValue: { gold: 0, silver: 25, copper: 60 }, status: "community-listed" },
  { id: "jacques-folly-key", name: "Jacques Folly Key", category: "key", rarity: "epic", maxStack: 1, baseValue: { gold: 0, silver: 82, copper: 12 }, status: "community-listed", keyUses: 3 },
  { id: "silver-key", name: "Silver Key", category: "key", rarity: "rare", maxStack: 5, baseValue: { gold: 0, silver: 12, copper: 60 }, status: "community-listed" },
  { id: "undercroft-key", name: "Undercroft Key", category: "key", rarity: "epic", maxStack: 1, baseValue: { gold: 0, silver: 83, copper: 35 }, status: "community-listed", keyUses: 3 },
  // Lockbox
  { id: "silver-pocket", name: "Silver Pocket", category: "lockbox", rarity: "epic", maxStack: 1, baseValue: { gold: 6, silver: 20, copper: 0 }, status: "community-listed", capacity: { kind: "item-slots", count: 1 } },
  // Bag
  { id: "damp-knapsack", name: "Damp Knapsack", category: "bag", rarity: "common", maxStack: 1, baseValue: { gold: 0, silver: 0, copper: 78 }, status: "community-listed", capacity: { kind: "item-slots", count: 4 } },
];

const itemById = new Map(hungerItems.map((item) => [item.id, item]));

export function getHungerItem(itemId: string): HungerItem | undefined {
  return itemById.get(itemId);
}

export function getHungerItemsByCategory(category: HungerItemCategory): HungerItem[] {
  return hungerItems.filter((item) => item.category === category);
}

export const hungerQuestItems = hungerItems.filter((item) => hungerQuestRequiredItemIds.includes(item.id));
export const hungerQuestRewardItemIds = Array.from(new Set(
  hungerQuests.flatMap((quest) => (quest.rewards?.items ?? []).map((item) => item.itemId))
)).sort();
export const hungerQuestRewardItems = hungerItems.filter((item) => hungerQuestRewardItemIds.includes(item.id));

export function getHungerItemQuests(itemId: string): HungerQuest[] {
  return getHungerQuestsByItem(itemId);
}

export function getHungerItemRewardQuests(itemId: string): HungerQuest[] {
  return hungerQuests.filter((quest) => quest.rewards?.items?.some((item) => item.itemId === itemId));
}

export type HungerItemQuestDemand = HungerQuestItemDemand & { item: HungerItem };

/** Per-quest requirements; not a recommended total stockpile. */
export function getHungerItemQuestDemands(options: Parameters<typeof getHungerQuestItemDemands>[0] = {}): HungerItemQuestDemand[] {
  return getHungerQuestItemDemands(options).map((demand) => {
    const item = getHungerItem(demand.itemId);
    if (!item) throw new Error(`Unknown HUNGER quest item: ${demand.itemId}`);
    return { ...demand, item };
  });
}

/** Explicit validation helper for development/CI, not an automatic render-time check. */
export function validateHungerItems(): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const item of hungerItems) {
    if (ids.has(item.id)) errors.push(`Duplicate item ID: ${item.id}`);
    ids.add(item.id);
    if (item.maxStack !== undefined && (!Number.isInteger(item.maxStack) || item.maxStack < 1)) {
      errors.push(`Invalid stack size: ${item.id}`);
    }
    if (item.baseValue && Object.values(item.baseValue).some((value) => !Number.isInteger(value) || value < 0)) {
      errors.push(`Invalid base value: ${item.id}`);
    }
    if (item.capacity && (!Number.isInteger(item.capacity.count) || item.capacity.count < 1)) {
      errors.push(`Invalid capacity: ${item.id}`);
    }
    if (item.keyUses !== undefined && (!Number.isInteger(item.keyUses) || item.keyUses < 1)) {
      errors.push(`Invalid key uses: ${item.id}`);
    }
  }
  for (const id of [...hungerQuestRequiredItemIds, ...hungerQuestRewardItemIds]) {
    if (!ids.has(id)) errors.push(`Unresolved quest item ID: ${id}`);
  }
  return errors;
}
