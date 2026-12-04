/**
 * HUNGER — scoped item index for the quest and inventory guides.
 * Companion to quests.ts (incremental EA review, 2026-12-04).
 * Historical attributes remain provisional unless individually corroborated.
 * New loot hints in reviewNote are internal evidence, not guaranteed drops.
 * All previous item IDs are retained. New IDs cover additional known quest
 * requirements; no new required fields or player-facing schema changes.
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
 * Includes ordinary item references for all known requirements in the 99-quest
 * catalog. New entries do not invent rarity, stack, value or capacity.
 * Reward-only items are outside this incremental expansion.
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
  { id: "charcoal", name: "Charcoal", category: "material", rarity: "uncommon", maxStack: 20, baseValue: { gold: 0, silver: 0, copper: 23 }, status: "community-listed",
    reviewNote: "EA launch party 3:34:13–3:34:58 and Companion EA 51611 support Pile of Ash; Cutter's Hamlet is a recommended area. PT4 video 31 00:40 shows 7 in an Old Stove at Constantius Tower, an individual historical drop. Legacy attributes not revalidated." },
  { id: "chipped-flint", name: "Chipped Flint", category: "material", status: "quest-reference" },
  { id: "coarse-sand", name: "Coarse Sand", category: "material", status: "quest-reference" },
  { id: "damp-rag", name: "Damp Rag", category: "material", rarity: "common", maxStack: 5, baseValue: { gold: 0, silver: 0, copper: 4 }, status: "community-listed",
    reviewNote: "Pre-release Cauldron route 6:50–7:21 suggests Tailor's Trunk, Old Cabinet and Old Bucket; EA launch party 3:57:20 reports finding three, but exact source container not read. Search hints, not fixed drops. Legacy attributes not revalidated." },
  { id: "distilled-water", name: "Distilled Water", category: "material", status: "quest-reference" },
  { id: "flour", name: "Flour", category: "material", rarity: "common", maxStack: 20, baseValue: { gold: 0, silver: 0, copper: 3 }, status: "community-listed",
    reviewNote: "EA 51611 Companion and MetaForge list Flour Sack; pre-release Cauldron route 2:44–3:06 and EA launch party 2:19:20–2:20:32 support early collection. Quantity lives in quests.ts. Legacy rarity, stack and base value not revalidated." },
  { id: "fresh-egg", name: "Fresh Egg", category: "material", rarity: "uncommon", maxStack: 10, baseValue: { gold: 0, silver: 0, copper: 16 }, status: "community-listed",
    reviewNote: "PT4 video 30 00:24–00:44 shows Chicken Coop near Piro's Convoy; EA launch party 3:53:55–3:54:47 supports coops. Random loot, not guaranteed. Legacy attributes not revalidated." },
  { id: "glass-vial", name: "Glass Vial", category: "material", status: "quest-reference",
    reviewNote: "EA 51611 Companion and Piro dialogue recommend Physician's Cabinet in quarantine camps; EA launch party 2:25:35 reports a find but exact container unclear. Not a guaranteed drop." },
  { id: "hartshorn", name: "Hartshorn", category: "material", status: "quest-reference" },
  { id: "impeccable-twine", name: "Impeccable Twine", category: "material", status: "quest-reference" },
  { id: "iron-nails", name: "Iron Nails", category: "material", status: "quest-reference" },
  { id: "lard", name: "Lard", category: "material", status: "quest-reference" },
  { id: "opium", name: "Opium", category: "material", rarity: "rare", maxStack: 20, baseValue: { gold: 0, silver: 1, copper: 41 }, status: "community-listed",
    reviewNote: "Historical Bribery route and EA 51611 Companion suggest Fort Sang Rouge and its medicinal container; not a guaranteed source. Legacy attributes not revalidated." },
  { id: "rye", name: "Rye", category: "material", status: "quest-reference" },
  { id: "saltpetre", name: "Saltpetre", category: "material", maxStack: 20, baseValue: { gold: 0, silver: 0, copper: 3 }, status: "community-listed",
    reviewNote: "Pre-release Cauldron route 8:13–8:30 suggests Tooling Bin; quest dialogue and EA launch party 5:37:58 support the item requirement. No fixed yield. Legacy attributes not revalidated." },
  { id: "seamstress-needle", name: "Seamstress Needle", category: "material", status: "quest-reference",
    reviewNote: "EA 51611 Companion lists Tailor's Trunk as a search source; PT4 video 26 00:23 shows a Dreg sample. EA launch party 6:34:32 reports a needle on a body; do not generalize an individual drop." },

  {
    id: "tallow-balm",
    name: "Tallow Balm",
    category: "material",
    rarity: "common",
    maxStack: 10,
    baseValue: { gold: 0, silver: 0, copper: 6 },
    status: "community-listed",
    reviewNote: "PT6 tooltip supports rarity and Bare Necessities; pre-release Cauldron route 7:28–8:22 suggests Physician's Bag, and existing quest dialogue supports medical areas. EA launch party 5:37:58 supports quantity in quests.ts. Legacy stack and base value not revalidated.",
  },
    
  { id: "thick-branch", name: "Thick Branch", category: "material", status: "quest-reference",
    reviewNote: "PT4 video 02 00:14–00:36 shows Kindling Pile in Sombre Forest; pre-release Cauldron route 5:08–5:22 supports it. EA launch party 4:12:50–4:13:10 mentions buying from Reynauld; availability may vary." },
  { id: "thyme", name: "Thyme", category: "material", status: "quest-reference", reviewNote: "EA 51611 Companion and MetaForge Ratalouis objective lists agree on one Thyme. Basket is a community-listed search option; quantity maintained only in quests.ts." },
  { id: "twine-ball", name: "Twine Ball", category: "material", status: "quest-reference" },
  { id: "whale-oil", name: "Whale Oil", category: "material", status: "quest-reference" },
  { id: "woodchips", name: "Woodchips", category: "material", status: "quest-reference" },
  { id: "wool-blanket", name: "Wool Blanket", category: "material", status: "quest-reference" },
  { id: "beeswax", name: "Beeswax", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/piro/moulds-of-men. Community-listed search option: Beehive; not a guaranteed drop. No independent item-stat verification." },
  { id: "coal-tar", name: "Coal Tar", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/piro/soot-and-salve. Community-listed search option: Tooling Bin; not a guaranteed drop. No independent item-stat verification." },
  { id: "crisp-carrot", name: "Crisp Carrot", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/louis/ratalouis. Community-listed search option: Slop Bin; not a guaranteed drop. No independent item-stat verification." },
  { id: "feverfew", name: "Feverfew", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/piro/a-bitter-draught. Stone Grave / Stone Tomb container naming differs across databases. No independent item-stat verification." },
  { id: "fine-file", name: "Fine File", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/reynauld/tending-the-fleet. Community-listed search option: Tinker's Case; not a guaranteed drop. No independent item-stat verification." },
  { id: "gilded-tassels", name: "Gilded Tassels", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/louis/sir-gardon. Community-listed search option: Tinker's Case; not a guaranteed drop. No independent item-stat verification." },
  { id: "holland-thread", name: "Holland Thread", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/louis/sir-gardon. Community-listed search option: Tailor's Trunk; not a guaranteed drop. No independent item-stat verification." },
  { id: "intact-leather-gasket", name: "Intact Leather Gasket", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/reynauld/tending-the-fleet. Community-listed search option: Tinker's Case; not a guaranteed drop. No independent item-stat verification." },
  { id: "iron-holdfast", name: "Iron Holdfast", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/reynauld/tending-the-fleet. Community-listed search option: Tinker's Case; not a guaranteed drop. No independent item-stat verification." },
  { id: "lemon-peel", name: "Lemon Peel", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/louis/ratalouis. Community-listed search option: Oak Barrel; not a guaranteed drop. No independent item-stat verification." },
  { id: "lye-crumble", name: "Lye Crumble", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/eloise/wash-day. Community-listed search option: Oak Barrel; not a guaranteed drop. No independent item-stat verification." },
  { id: "nacre-button", name: "Nacre Button", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/mr-sweet/a-special-occasion. Community-listed search option: Old Cairn; not a guaranteed drop. No independent item-stat verification." },
  { id: "old-horsehair-brush", name: "Old Horsehair Brush", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/eloise/wash-day. Community-listed search option: Tooling Bin; not a guaranteed drop. No independent item-stat verification." },
  { id: "pine-rosin", name: "Pine Rosin", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/piro/lard-of-the-land. Community-listed search option: Beehive; not a guaranteed drop. No independent item-stat verification." },
  { id: "pitch", name: "Pitch", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/reynauld/tending-the-fleet. Community-listed search option: Tinker's Case; not a guaranteed drop. No independent item-stat verification." },
  { id: "pumice-stones", name: "Pumice Stones", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/eloise/wash-day. Community-listed search option: Old Cairn; not a guaranteed drop. No independent item-stat verification." },
  { id: "pure-honey", name: "Pure Honey", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/eloise/a-bit-of-sweetness. Community-listed search option: Beehive; not a guaranteed drop. No independent item-stat verification." },
  { id: "refined-tobacco", name: "Refined Tobacco", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/mr-sweet/the-right-kind-of-smoke. Pit Champion lists four as a reward; container labels differ across databases. No independent item-stat verification." },
  { id: "rottenstone", name: "Rottenstone", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/piro/moulds-of-men. Community-listed search option: Pile of Ash; not a guaranteed drop. No independent item-stat verification." },
  { id: "sea-salt", name: "Sea Salt", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/louis/ratalouis. Community-listed search option: Slop Bin; not a guaranteed drop. No independent item-stat verification." },
  { id: "shiny-buckle", name: "Shiny Buckle", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/mr-sweet/a-special-occasion. Community-listed search option: Old Cairn; not a guaranteed drop. No independent item-stat verification." },
  { id: "spindle-pulley", name: "Spindle Pulley", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/reynauld/tending-the-fleet. Community-listed search option: Tinker's Case; not a guaranteed drop. No independent item-stat verification." },
  { id: "sprouting-tuber", name: "Sprouting Tuber", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/louis/ratalouis. Community-listed search option: Slop Bin; not a guaranteed drop. No independent item-stat verification." },
  { id: "tanned-hide", name: "Tanned Hide", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/reynauld/tending-the-fleet. Community-listed search option: Tailor's Trunk; not a guaranteed drop. No independent item-stat verification." },
  { id: "tortoise-shell", name: "Tortoise Shell", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/louis/sir-gardon. Community-listed search option: Bullion Box; not a guaranteed drop. No independent item-stat verification." },
  { id: "wet-cabbage", name: "Wet Cabbage", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/louis/ratalouis. Community-listed search option: Slop Bin; not a guaranteed drop. No independent item-stat verification." },
  { id: "windfall", name: "Windfall", category: "material", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/eloise/a-bit-of-sweetness. Community-listed search option: Chicken Coop; not a guaranteed drop. No independent item-stat verification." },
  // Valuable
  { id: "china-bowl", name: "China Bowl", category: "valuable", maxStack: 3, baseValue: { gold: 0, silver: 3, copper: 10 }, status: "community-listed",
    reviewNote: "EA 51611 Companion lists Wall Cabinet and quest dialogue suggests better-furnished houses. Legacy attributes not revalidated." },
  { id: "large-silver-candlestick", name: "Large Silver Candlestick", category: "valuable", status: "quest-reference" },
  { id: "opium-pipe", name: "Opium Pipe", category: "valuable", rarity: "epic", maxStack: 5, baseValue: { gold: 0, silver: 7, copper: 36 }, status: "community-listed",
    reviewNote: "Pre-release Cauldron route 6:58–7:13 and EA 51611 Companion support Bullion Box as a search option. Legacy attributes not revalidated." },
  { id: "silver-candleholder", name: "Silver Candleholder", category: "valuable", status: "quest-reference" },
  { id: "silver-candlestick", name: "Silver Candlestick", category: "valuable", status: "quest-reference" },
  { id: "silver-dish", name: "Silver Dish", category: "valuable", status: "quest-reference",
    reviewNote: "EA 51611 Companion lists Wall Cabinet and Piro dialogue suggests affluent houses; EA launch party 4:32:31–4:32:35 reports obtaining one. Not a guaranteed drop." },
  { id: "toy-doll", name: "Toy Doll", category: "valuable", status: "quest-reference" },
  { id: "cashmere-shawl", name: "Cashmere Shawl", category: "valuable", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/mr-sweet/a-special-occasion. Community-listed search option: Large Strongbox; not a guaranteed drop. Sir Gardon also lists one as a reward. No independent item-stat verification." },
  { id: "dirty-brocade-dress", name: "Dirty Brocade Dress", category: "valuable", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/mr-sweet/a-special-occasion. Community-listed search option: Large Strongbox; not a guaranteed drop. No independent item-stat verification." },
  { id: "fraying-taffeta-waistcoat", name: "Fraying Taffeta Waistcoat", category: "valuable", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/mr-sweet/a-special-occasion. Community-listed search option: Large Strongbox; not a guaranteed drop. No independent item-stat verification." },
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
  { id: "heavy-ammunition", name: "Heavy Ammunition", category: "ammunition", rarity: "rare", maxStack: 20, baseValue: { gold: 0, silver: 2, copper: 0 }, status: "community-listed",
    reviewNote: "PT4 video 14 00:18–00:49 shows Piro merchant and quest completion. EA launch party 3:24:41–3:24:50 discusses costly merchant ammo. Check actual stock/price; legacy attributes not revalidated." },
  // Drink
  { id: "spoiled-rum", name: "Spoiled Rum", category: "drink", status: "quest-reference" },
  { id: "tavern-wine", name: "Tavern Wine", category: "drink", maxStack: 5, baseValue: { gold: 0, silver: 0, copper: 18 }, status: "community-listed",
    reviewNote: "PT4 video 15 00:16–00:19 shows Oak Barrel; EA launch party 2:27:35–2:27:50 reports wine during barrel search. Legacy attributes not revalidated." },
  { id: "thin-mead", name: "Thin Mead", category: "drink", maxStack: 5, baseValue: { gold: 0, silver: 0, copper: 11 }, status: "community-listed",
    reviewNote: "PT4 video 15 00:34 and video 31 01:00 show Large Distillery and Oak Barrel. EA launch party 2:21:21–2:21:31 reports Thin Mead while checking barrels. Legacy attributes not revalidated." },
  { id: "boiled-water", name: "Boiled Water", category: "drink", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/eloise/the-extractor-s-cache. No independent item-stat verification." },
  // Food
  { id: "grey-ham", name: "Grey Ham", category: "food", rarity: "common", maxStack: 5, baseValue: { gold: 0, silver: 0, copper: 26 }, status: "community-listed" },
  { id: "fresh-baguette", name: "Fresh Baguette", category: "food", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/eloise/the-extractor-s-cache. No independent item-stat verification." },
  // Weapon
  { id: "cavalier", name: "Cavalier", category: "weapon", status: "quest-reference" },
  { id: "longboy", name: "Longboy", category: "weapon", maxStack: 1, baseValue: { gold: 0, silver: 1, copper: 31 }, status: "community-listed",
    reviewNote: "PT4 video 08 00:24 shows Reynauld merchant listing. Current availability and legacy base value not revalidated." },
  // Medicine
  { id: "crude-ampoule", name: "Crude Ampoule", category: "medicine", rarity: "common", maxStack: 1, baseValue: { gold: 0, silver: 0, copper: 32 }, status: "community-listed" },
  { id: "crude-bloodbag", name: "Crude Bloodbag", category: "medicine", baseValue: { gold: 0, silver: 1, copper: 30 }, status: "community-listed",
    reviewNote: "PT4 video 26 01:06 shows Physician Bag at Outskirts Quarantine Camp. Distinct from Sealed Bloodbag required by Under the Skin. Legacy base value not revalidated." },
  { id: "sealed-bloodbag", name: "Sealed Bloodbag", category: "medicine", rarity: "uncommon", maxStack: 1, baseValue: { gold: 0, silver: 5, copper: 31 }, status: "community-listed",
    reviewNote: "EA 51611 Companion recommends Physician's Cabinet; dialogue points to Camp Lazaret and Outskirts Quarantine Camp. EA launch party 6:09:57 discusses a sealed bloodbag. PT4 video 26 01:06 shows Crude Bloodbag only, not evidence of Sealed drop. Legacy attributes not revalidated." },
  { id: "robust-ampoule", name: "Robust Ampoule", category: "medicine", status: "quest-reference",
    reviewNote: "EA 1.0 / 51611 quest objective: https://hunger-companion.com/quests/eloise/the-extractor-s-cache. No independent item-stat verification." },
  // Key
  { id: "bloodbox-key", name: "Bloodbox Key", category: "key", maxStack: 1, baseValue: { gold: 0, silver: 83, copper: 35 }, status: "community-listed" },
  { id: "bronze-key", name: "Bronze Key", category: "key", rarity: "uncommon", maxStack: 5, baseValue: { gold: 0, silver: 4, copper: 60 }, status: "community-listed",
    reviewNote: "PT4 video 20 00:42–01:06 shows Red Ribbon route and one cupboard key; video 32 01:37/01:41 shows Census door. EA 51611 Companion lists Bronze then Gold route. Do not treat cupboard as guaranteed or infer exact total uses. Legacy attributes not revalidated." },
  { id: "gold-key", name: "Gold Key", category: "key", rarity: "epic", maxStack: 5, baseValue: { gold: 0, silver: 25, copper: 60 }, status: "community-listed",
    reviewNote: "Pre-release Cauldron route 13:37–13:53 and EA 51611 Companion support Census inner door; PT4 video 32 01:51 is creator overlay. Louis purchase is a candidate subject to vendor unlock and stock. Legacy attributes not revalidated." },
  { id: "jacques-folly-key", name: "Jacques Folly Key", category: "key", rarity: "epic", maxStack: 1, baseValue: { gold: 0, silver: 82, copper: 12 }, status: "community-listed", keyUses: 3,
    reviewNote: "PT4 video 27 00:32 shows Jacques Folly lock prompt. Legacy keyUses=3 is provisional, not independently retested for EA; do not publish as confirmed." },
  { id: "silver-key", name: "Silver Key", category: "key", rarity: "rare", maxStack: 5, baseValue: { gold: 0, silver: 12, copper: 60 }, status: "community-listed",
    reviewNote: "PT4 videos 25/32 author overlay and EA 51611 Companion support Rozier access preparation. Exact live key consumption not observed. Legacy attributes not revalidated." },
  { id: "undercroft-key", name: "Undercroft Key", category: "key", rarity: "epic", maxStack: 1, baseValue: { gold: 0, silver: 83, copper: 35 }, status: "community-listed", keyUses: 3,
    reviewNote: "Historical Pushing Back the Shadows reward. PT4 video 21 shows ordinary Open prompts, not a keyed gate or actual consumption. Legacy keyUses=3 is provisional; do not infer exact current uses." },
  // Lockbox
  { id: "silver-pocket", name: "Silver Pocket", category: "lockbox", rarity: "epic", maxStack: 1, baseValue: { gold: 6, silver: 20, copper: 0 }, status: "community-listed", capacity: { kind: "item-slots", count: 1 },
    reviewNote: "Companion item listing and Crossing The Threshold reward listing corroborate historical 1 item slot; actual EA receipt and slot behavior not independently viewed. Legacy value and rarity remain provisional." },
  // Bag
  { id: "damp-knapsack", name: "Damp Knapsack", category: "bag", rarity: "common", maxStack: 1, baseValue: { gold: 0, silver: 0, copper: 78 }, status: "community-listed", capacity: { kind: "item-slots", count: 4 },
    reviewNote: "PT4 video 33 00:39–00:41 lists a projected +4 General Stash capacity. Personal equipped bag capacity and current EA values not revalidated; legacy capacity field remains provisional. Do not conflate stash slot bonus and carried capacity." },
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
