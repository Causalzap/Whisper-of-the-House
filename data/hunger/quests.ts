/**
 * HUNGER — shared quest facts, Open Beta (Playtest 6.0).
 * Version baseline: 2026-11-29; recheck against the EA journal.
 * Internal references: HUNGER Companion progression tree and build comparison,
 * HUNGER Guide quest pages, and supplied Open Beta gameplay transcripts.
 * Descriptions are concise original summaries, not copied journal dialogue.
 * This is a scoped quest index, not an exhaustive game database.
 */
export const hungerQuestDataVersion = "open-beta-6.0";

export const hungerQuestGivers = [
  "Eloise", "Louis", "Mr Sweet", "Piro", "Reynauld",
] as const;
export type HungerQuestGiver = (typeof hungerQuestGivers)[number];
export type HungerQuestCategory = "story" | "side" | "daily" | "weekly" | "monthly";
export type HungerExpeditionMap = "Sarlat Farm" | "Jacques Bridge" | "Sombre Forest";
export type HungerQuestStatus = "reported" | "cross-checked" | "needs-review";

export type HungerQuestItemRequirement = {
  itemId: string;
  quantity: number;
};

export type HungerQuest = {
  id: string;
  name: string;
  questGiver: HungerQuestGiver;
  category: HungerQuestCategory;
  /** Display order only: never infer mandatory prerequisites from this field. */
  chainOrder?: number;
  /** Only individually supported prerequisites; omission is not proof of none. */
  prerequisiteIds?: readonly string[];
  /** Concise known objectives, not necessarily an exhaustive list. */
  objectives: readonly string[];
  maps?: readonly HungerExpeditionMap[];
  /** Ordinary inventory items with a known quantity. Not field interactions. */
  requiredItems?: readonly HungerQuestItemRequirement[];
  /** True only when all ordinary item requirements have been established. */
  itemRequirementsComplete: boolean;
  rewards?: { reputation?: number; silver?: number; copper?: number; items?: readonly HungerQuestItemRequirement[] };
  unlocks?: readonly string[];
  status: HungerQuestStatus;
  /** Internal only: never render in player-facing tables. */
  reviewNote?: string;
};

const req = (itemId: string, quantity: number): HungerQuestItemRequirement => ({ itemId, quantity });

export const hungerQuests: readonly HungerQuest[] = [
  // Eloise — Outer Ramparts to Cauldron
  { id: "a-warm-welcome", name: "A Warm Welcome", questGiver: "Eloise", category: "story", chainOrder: 1,
    objectives: ["Meet Louis, Piro and Reynauld at the Château."], requiredItems: [], itemRequirementsComplete: true,
    unlocks: ["Expeditions"], status: "cross-checked",
    reviewNote: "Starter rewards changed in 6.0; omit the reward bundle until current UI is checked." },
  { id: "making-dough", name: "Making Dough", questGiver: "Eloise", category: "story", chainOrder: 2,
    prerequisiteIds: ["a-warm-welcome"], objectives: ["Bring Eloise 10 Flour."], maps: ["Sarlat Farm"],
    requiredItems: [req("flour", 10)], itemRequirementsComplete: true, unlocks: ["Professions"], status: "cross-checked",
    reviewNote: "Open Beta Quest Journal confirms 10 Flour. Suggested search locations include storehouses, sheds, settlements, flour sacks, and Garnier's Windmill in Sarlat Farm." },
  { id: "the-gavroche-family", name: "The Gavroche Family", questGiver: "Eloise", category: "story", chainOrder: 3,
    prerequisiteIds: ["making-dough"], objectives: ["Locate the Gavroche Family Camp north of The Gentle Hand Inn."], maps: ["Jacques Bridge"], requiredItems: [], itemRequirementsComplete: true, status: "cross-checked" },
    { id: "last-embers", name: "Last Embers", questGiver: "Eloise", category: "story", chainOrder: 4,
      objectives: ["Bring Eloise 15 Charcoal."], requiredItems: [req("charcoal", 15)], itemRequirementsComplete: true, status: "reported",
      reviewNote: "Open Beta Quest Tracker confirms 15 Charcoal. Exact prerequisites and display order remain unresolved." },
  { id: "mapping-the-front", name: "Mapping the Front", questGiver: "Eloise", category: "story", chainOrder: 5,
    objectives: ["Visit Gunline Fort and inspect its tactical map."], requiredItems: [], itemRequirementsComplete: true, status: "reported",
    reviewNote: "Check whether Last Embers is an additional prerequisite." },
  { id: "bare-necessities", name: "Bare Necessities", questGiver: "Eloise", category: "story", chainOrder: 6,
    prerequisiteIds: ["mapping-the-front"], objectives: ["Return with the three medical supplies."], maps: ["Jacques Bridge"],
    requiredItems: [req("damp-rag", 5), req("tallow-balm", 10), req("saltpetre", 20)], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "Camp Lazaret is a suggested farming area, not a required origin for every item. Tallow Balm and Saltpetre are the item spellings." },
  { id: "ink-in-the-ashes", name: "Ink In The Ashes", questGiver: "Eloise", category: "story", chainOrder: 7,
    prerequisiteIds: ["bare-necessities"], objectives: ["Speak with Mr Sweet about the library."], requiredItems: [], itemRequirementsComplete: true, status: "reported" },
  { id: "pushing-back-the-shadows", name: "Pushing Back the Shadows", questGiver: "Eloise", category: "story", chainOrder: 8,
    objectives: ["Visit the Chapel of Weeping Virgins and retrieve its red votive candle."], maps: ["Sarlat Farm"],
    requiredItems: [], itemRequirementsComplete: true, rewards: { items: [req("undercroft-key", 1)] }, status: "reported",
    reviewNote: "Candle is an on-site objective, not stockpiled loot. Exact dependency on Ink In The Ashes needs checking." },
  { id: "down-from-mount-sinai", name: "Down From Mount Sinai", questGiver: "Eloise", category: "story", chainOrder: 9,
    prerequisiteIds: ["a-touch-of-bribery"], maps: ["Sarlat Farm", "Jacques Bridge", "Sombre Forest"],
    objectives: ["Sarlat Farm: retrieve Census of 1806, Course in Agriculture - Rozier and Catechisme of Christian Doctrine, 1567.",
      "Jacques Bridge: retrieve The Spirit of the Laws - Montesquieu and Natural History, General and Particular - Buffon.",
      "Sombre Forest: retrieve Codex Medicamentarius and Course in Civil Architecture - Rondelet."],
    requiredItems: [], itemRequirementsComplete: true, status: "reported",
    reviewNote: "Seven field objectives, excluded from ordinary stash requirements. Exact key and same-run requirements need current journal confirmation." },
  { id: "crossing-the-threshold", name: "Crossing The Threshold", questGiver: "Eloise", category: "story", chainOrder: 10,
    prerequisiteIds: ["down-from-mount-sinai"], objectives: ["Meet Prelate Castiel at the Château Bridge, then return to Eloise."],
    requiredItems: [], itemRequirementsComplete: true, rewards: { reputation: 1000, items: [req("silver-pocket", 1)] }, status: "reported",
    reviewNote: "Cauldron progression milestone. Sources disagree on the exact moment access becomes active; check before describing it as an automatic reward." },

  // Louis
  { id: "still-alive", name: "Still Alive", questGiver: "Louis", category: "story", chainOrder: 1,
    prerequisiteIds: ["a-warm-welcome"], objectives: ["Extract alive from an Expedition."], requiredItems: [], itemRequirementsComplete: true, status: "cross-checked" },
  { id: "gardons-gambit", name: "Gardon's Gambit", questGiver: "Louis", category: "story", chainOrder: 2,
    prerequisiteIds: ["still-alive"], objectives: ["Bring Louis five Fresh Eggs."], requiredItems: [req("fresh-egg", 5)], itemRequirementsComplete: true, status: "cross-checked" },
  { id: "a-friend-in-need", name: "A Friend In Need", questGiver: "Louis", category: "story", chainOrder: 3,
    prerequisiteIds: ["gardons-gambit"], objectives: ["Investigate Pierre's whereabouts near Sarlat."], maps: ["Sarlat Farm"], itemRequirementsComplete: false, status: "reported" },
  { id: "a-gift-for-the-giver", name: "A Gift for the Giver", questGiver: "Louis", category: "story", chainOrder: 4,
    objectives: [
  "Locate Garnier's Farmhouse.",
  "Find a Red Ribbon for Eloise.",
], maps: ["Sarlat Farm"], itemRequirementsComplete: false, status: "cross-checked",
    reviewNote: "Red Ribbon is a location-specific quest target; do not list it as general stockpiled loot." },
  { id: "childs-play", name: "Child's Play", questGiver: "Louis", category: "story", chainOrder: 5,
    prerequisiteIds: ["a-gift-for-the-giver"], objectives: ["Bring two Thick Branches."], requiredItems: [req("thick-branch", 2)], itemRequirementsComplete: true, status: "reported" },
  { id: "returning-home", name: "Returning Home", questGiver: "Louis", category: "story", chainOrder: 6,
    objectives: ["Search Louis' family home in Sarlat for evidence of his family."], maps: ["Sarlat Farm"], itemRequirementsComplete: false, status: "reported" },
  { id: "sleeping-eye-mill", name: "Sleeping Eye Mill", questGiver: "Louis", category: "story", chainOrder: 7,
    prerequisiteIds: ["childs-play"], objectives: ["Investigate three clues at the mill."], itemRequirementsComplete: false, status: "reported" },
  { id: "a-sombre-revelation", name: "A Sombre Revelation", questGiver: "Louis", category: "story", chainOrder: 8,
    prerequisiteIds: ["sleeping-eye-mill"], objectives: ["Follow the mill clues into Sombre Forest and recover the locket."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported" },
  { id: "the-black-swordsman", name: "The Black Swordsman", questGiver: "Louis", category: "story", chainOrder: 9,
    prerequisiteIds: ["sleeping-eye-mill"], objectives: ["Consult Reynauld about the black banner."], itemRequirementsComplete: false, status: "reported" },
  { id: "the-last-prisoner", name: "The Last Prisoner", questGiver: "Louis", category: "story", chainOrder: 10,
    prerequisiteIds: ["the-black-swordsman"], objectives: ["Search Jacques Folly for evidence of Louis' family, including his father's remains."], maps: ["Jacques Bridge"], itemRequirementsComplete: false, status: "cross-checked",
    reviewNote: "Full objective list and handkerchief location still need confirmation; Jacques Folly run finds remains but does not finish the quest." },

  // Mr Sweet
  { id: "sweet-lubrication", name: "Sweet Lubrication", questGiver: "Mr Sweet", category: "story", chainOrder: 1,
    prerequisiteIds: ["a-warm-welcome"], objectives: ["Bring 3 Tavern Wine and 3 Thin Mead."], requiredItems: [req("tavern-wine", 3), req("thin-mead", 3)], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "Open Beta Quest Journal confirms 3 Tavern Wine and 3 Thin Mead."},
  { id: "a-long-boy", name: "A Long Boy", questGiver: "Mr Sweet", category: "story", chainOrder: 2,
    prerequisiteIds: ["sweet-lubrication"], objectives: ["Obtain a Longboy pistol for Mr Sweet."], requiredItems: [req("longboy", 1)], itemRequirementsComplete: true, status: "cross-checked" },
  { id: "a-walk-in-the-woods", name: "A Walk in the Woods", questGiver: "Mr Sweet", category: "story", chainOrder: 3,
    objectives: ["Locate Mr Sweet's woodland retreat."], maps: ["Sarlat Farm"], itemRequirementsComplete: false, status: "reported" },
  { id: "an-unusual-necklace", name: "An Unusual Necklace", questGiver: "Mr Sweet", category: "story", chainOrder: 4,
    objectives: ["Search the Gentle Hand Inn for the necklace."], maps: ["Jacques Bridge"], itemRequirementsComplete: false, status: "reported" },
  { id: "an-aristocratic-vice", name: "An Aristocratic Vice", questGiver: "Mr Sweet", category: "story", chainOrder: 5,
    prerequisiteIds: ["an-unusual-necklace"], objectives: ["Investigate the chapel for information about the tobacco."], maps: ["Sarlat Farm"], itemRequirementsComplete: false, status: "reported" },
  { id: "sweet-sylvette", name: "Sweet Sylvette", questGiver: "Mr Sweet", category: "story", chainOrder: 6,
    objectives: ["Investigate Black Wood Mill and return to Mr Sweet."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported" },
  { id: "golden-smoke", name: "Golden Smoke", questGiver: "Mr Sweet", category: "story", chainOrder: 7,
    prerequisiteIds: ["an-aristocratic-vice"], objectives: ["Recover Golden Leaf Tobacco."], itemRequirementsComplete: false, status: "reported" },
  { id: "the-garrison", name: "The Garrison", questGiver: "Mr Sweet", category: "story", chainOrder: 8,
    prerequisiteIds: ["sweet-sylvette"], objectives: ["Investigate the Fusiliers Garrison for Sylvette's trail."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported" },
  { id: "a-token-of-remembrance", name: "A Token of Remembrance", questGiver: "Mr Sweet", category: "story", chainOrder: 9,
    prerequisiteIds: ["the-garrison"], objectives: ["Leave Sylvette's trinket at the designated grave."], itemRequirementsComplete: false, status: "reported" },
  { id: "a-touch-of-bribery", name: "A Touch of Bribery", questGiver: "Mr Sweet", category: "story",
    objectives: ["Bring the three requested items to Mr Sweet."], requiredItems: [req("opium", 1), req("opium-pipe", 1), req("china-bowl", 1)], itemRequirementsComplete: true, status: "reported",
    reviewNote: "Open Beta quest UI classifies this as Story Quest. It is a cross-giver progression requirement for Down From Mount Sinai, rather than a confirmed sequential step in Mr Sweet's personal questline. Exact availability conditions still require review.", },

  // Piro
  { id: "remains-of-the-day", name: "Remains of the Day", questGiver: "Piro", category: "story", chainOrder: 1,
    prerequisiteIds: ["a-warm-welcome"], objectives: ["Locate Piro's missing convoy."], maps: ["Jacques Bridge"], requiredItems: [], itemRequirementsComplete: true, status: "cross-checked" },
  { id: "seeing-clearly", name: "Seeing Clearly", questGiver: "Piro", category: "story", chainOrder: 2,
    prerequisiteIds: ["remains-of-the-day"], objectives: ["Investigate the rat nest associated with Piro's missing lens."], maps: ["Jacques Bridge"], itemRequirementsComplete: false, status: "needs-review",
    reviewNote: "6.0 build comparison removes the separate Find Piro's Lens objective, but the live quest detail retains it. Confirm journal; do not count lens as stockpile item." },
  { id: "under-the-skin", name: "Under the Skin", questGiver: "Piro", category: "story", chainOrder: 3,
    prerequisiteIds: ["seeing-clearly"], objectives: ["Gather Piro's blood-testing supplies."], requiredItems: [req("sealed-bloodbag", 1), req("seamstress-needle", 5), req("silver-dish", 1), req("glass-vial", 1)], itemRequirementsComplete: true, status: "reported" },
  { id: "testing-the-waters", name: "Testing the Waters", questGiver: "Piro", category: "story", chainOrder: 4,
    prerequisiteIds: ["under-the-skin"], objectives: ["Take a spring-water sample on each of the three expedition maps."], maps: ["Sarlat Farm", "Jacques Bridge", "Sombre Forest"], requiredItems: [], itemRequirementsComplete: true, status: "reported" },
  { id: "of-blight-and-bezoars", name: "Of Blight and Bezoars", questGiver: "Piro", category: "story", chainOrder: 5,
    prerequisiteIds: ["testing-the-waters"], objectives: ["Collect Bezoars, Hartshorn and Arsenic."], requiredItems: [req("bezoar", 3), req("hartshorn", 2), req("arsenic", 1)], itemRequirementsComplete: true, status: "reported" },
  { id: "notes-of-experiments", name: "Notes of Experiments", questGiver: "Piro", category: "story", chainOrder: 6,
    prerequisiteIds: ["of-blight-and-bezoars"], objectives: ["Retrieve Jacques De Molay's diary in Jacques Folly."], maps: ["Jacques Bridge"], itemRequirementsComplete: false, status: "reported" },
  { id: "tissue-and-blood", name: "Tissue and Blood", questGiver: "Piro", category: "story", chainOrder: 7,
    prerequisiteIds: ["notes-of-experiments"], objectives: ["Collect specimens from the Hunger."], requiredItems: [req("waif-head", 10), req("dreg-head", 10), req("shambler-hand", 5), req("bloat-spine", 5), req("drooler-jaw", 1), req("brute-foot", 1)], itemRequirementsComplete: true, status: "reported" },
  { id: "the-preserves-of-old", name: "The Preserves of Old", questGiver: "Piro", category: "story", chainOrder: 8,
    prerequisiteIds: ["tissue-and-blood"], objectives: ["Recover the preserved hand from the Undercroft."], maps: ["Sarlat Farm"], itemRequirementsComplete: false, status: "reported" },
  { id: "a-lucid-dream", name: "A Lucid Dream", questGiver: "Piro", category: "story", chainOrder: 9,
    prerequisiteIds: ["the-preserves-of-old"], objectives: ["Locate Jacques Folly and collect six blood samples from the marked field objectives."], maps: ["Jacques Bridge", "Sarlat Farm"], requiredItems: [], itemRequirementsComplete: true, status: "reported", reviewNote: "Field samples are not ordinary stash requirements; confirm exact locations in the current journal." },

  // Reynauld
  { id: "along-the-watchtowers", name: "Along the Watchtowers", questGiver: "Reynauld", category: "story", chainOrder: 1,
    prerequisiteIds: ["making-dough"], objectives: ["Locate Constantius, Galerius, Maximian and Diocletian towers."], maps: ["Sombre Forest"], requiredItems: [], itemRequirementsComplete: true, status: "cross-checked" },
  { id: "bearing-arms", name: "Bearing Arms", questGiver: "Reynauld", category: "story", chainOrder: 2,
    objectives: ["Bring Heavy Ammunition."], requiredItems: [req("heavy-ammunition", 10)], itemRequirementsComplete: true, status: "cross-checked" },
  { id: "call-to-the-fallen", name: "Call to the Fallen", questGiver: "Reynauld", category: "story", chainOrder: 3,
    prerequisiteIds: ["bearing-arms"], objectives: ["Reach Fort Sang Rouge and use the signal horn."], itemRequirementsComplete: false, status: "reported" },
  { id: "eat-the-messenger", name: "Eat the Messenger", questGiver: "Reynauld", category: "story", chainOrder: 4,
    objectives: ["Investigate the missing dispatch rider around Bellefontaine and Jacques Bridge."], maps: ["Jacques Bridge"], itemRequirementsComplete: false, status: "reported" },
  { id: "brother-in-arms", name: "Brother In Arms", questGiver: "Reynauld", category: "story", chainOrder: 5,
    prerequisiteIds: ["eat-the-messenger"], objectives: ["Explore Voltigeur Billet and Fusiliers Garrison."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported" },
  { id: "the-hide", name: "The Hide", questGiver: "Reynauld", category: "story", chainOrder: 6,
    prerequisiteIds: ["brother-in-arms"], objectives: ["Find Etienne's hideout and recover his logbook."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported" },
  { id: "sweet-secrets", name: "Sweet Secrets", questGiver: "Reynauld", category: "story", chainOrder: 7,
    prerequisiteIds: ["the-hide"], objectives: ["Speak with Mr Sweet and investigate the relevant diary."], itemRequirementsComplete: false, status: "reported" },
  { id: "the-hidden-cache", name: "The Hidden Cache", questGiver: "Reynauld", category: "story", chainOrder: 8,
    prerequisiteIds: ["sweet-secrets"], objectives: ["Find the hidden powder, rifle and fuse caches."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported" },
  { id: "the-shako", name: "The Shako", questGiver: "Reynauld", category: "story", chainOrder: 9,
    prerequisiteIds: ["the-hidden-cache"], objectives: ["Enter The Pit and search for Etienne and his shako."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported" },

  // Selected repeatable quests with concrete item counts. Not a full daily catalog.
  { id: "where-the-rye-still-grows", name: "Where The Rye Still Grows", questGiver: "Eloise", category: "daily", objectives: ["Deliver Rye."], requiredItems: [req("rye", 40)], itemRequirementsComplete: true, status: "reported" },
  { id: "clean-water", name: "Clean Water", questGiver: "Eloise", category: "daily", objectives: ["Deliver Distilled Water."], requiredItems: [req("distilled-water", 3)], itemRequirementsComplete: true, status: "reported" },
  { id: "firewood-run", name: "Firewood Run", questGiver: "Eloise", category: "daily", objectives: ["Deliver Woodchips."], requiredItems: [req("woodchips", 2)], itemRequirementsComplete: true, status: "reported" },
  { id: "for-the-children", name: "For The Children", questGiver: "Eloise", category: "daily", objectives: ["Deliver a Toy Doll."], requiredItems: [req("toy-doll", 1)], itemRequirementsComplete: true, status: "reported" },
  { id: "patchwork-duty", name: "Patchwork Duty", questGiver: "Eloise", category: "daily", objectives: ["Deliver sewing supplies."], requiredItems: [req("canvas-patch", 5), req("twine-ball", 2)], itemRequirementsComplete: true, status: "reported" },
  { id: "soft-mercy", name: "Soft Mercy", questGiver: "Eloise", category: "weekly", objectives: ["Deliver a Wool Blanket."], requiredItems: [req("wool-blanket", 1)], itemRequirementsComplete: true, status: "reported" },
  { id: "a-light-against-the-dark", name: "A Light Against the Dark", questGiver: "Eloise", category: "weekly", objectives: ["Deliver Whale Oil."], requiredItems: [req("whale-oil", 5)], itemRequirementsComplete: true, status: "reported" },
  { id: "feed-the-quiet-one", name: "Feed The Quiet One", questGiver: "Louis", category: "daily", objectives: ["Deliver Grey Ham."], requiredItems: [req("grey-ham", 5)], itemRequirementsComplete: true, status: "reported" },
  { id: "gardons-fort", name: "Gardon's Fort", questGiver: "Louis", category: "daily", objectives: ["Deliver materials for Gardon's fort."], requiredItems: [req("chipped-flint", 3), req("coarse-sand", 2), req("bog-iron", 4)], itemRequirementsComplete: true, status: "reported" },
  { id: "hat-repair", name: "Hat Repair", questGiver: "Louis", category: "daily", objectives: ["Deliver Impeccable Twine."], requiredItems: [req("impeccable-twine", 3)], itemRequirementsComplete: true, status: "reported" },
  { id: "cobblers-request", name: "Cobbler's Request", questGiver: "Louis", category: "daily", objectives: ["Deliver leather and nails."], requiredItems: [req("boiled-leather", 1), req("iron-nails", 2)], itemRequirementsComplete: true, status: "reported" },
  { id: "ratalouis", name: "Ratalouis", questGiver: "Louis", category: "weekly", objectives: ["Gather cooking ingredients."], requiredItems: [req("brown-onion", 5), req("lard", 4)], itemRequirementsComplete: false, status: "reported", reviewNote: "Thyme quantity remains unresolved." },
  { id: "more-gifts-for-the-giver", name: "More Gifts For The Giver", questGiver: "Louis", category: "weekly", objectives: ["Deliver a Cavalier."], requiredItems: [req("cavalier", 1)], itemRequirementsComplete: true, status: "reported" },
  { id: "spoils-for-the-spoiled", name: "Spoils For The Spoiled", questGiver: "Mr Sweet", category: "daily", objectives: ["Deliver Spoiled Rum."], requiredItems: [req("spoiled-rum", 3)], itemRequirementsComplete: true, status: "reported" },
  { id: "cant-hold-a-candle", name: "Can't Hold a Candle", questGiver: "Mr Sweet", category: "weekly", objectives: ["Deliver the three silver candleholders."], requiredItems: [req("silver-candleholder", 1), req("silver-candlestick", 1), req("large-silver-candlestick", 1)], itemRequirementsComplete: true, status: "reported" },
  { id: "a-clean-reaction", name: "A Clean Reaction", questGiver: "Piro", category: "daily", objectives: ["Deliver Bone Char."], requiredItems: [req("bone-char", 5)], itemRequirementsComplete: true, status: "reported" },
  { id: "grime-and-grind", name: "Grime and Grind", questGiver: "Piro", category: "daily", objectives: ["Deliver Chalkstone."], requiredItems: [req("chalkstone", 5)], itemRequirementsComplete: true, status: "reported" },
  { id: "bait-the-bloat", name: "Bait the Bloat", questGiver: "Piro", category: "weekly", objectives: ["Use Grey Ham as bait at three locations."], requiredItems: [req("grey-ham", 3)], itemRequirementsComplete: true, status: "reported" },
  { id: "et-tu-brute", name: "Et Tu, Brute?", questGiver: "Reynauld", category: "weekly", objectives: ["Collect Brute Feet."], requiredItems: [req("brute-foot", 20)], itemRequirementsComplete: true, status: "reported" },
  { id: "brass-above", name: "Brass Above", questGiver: "Reynauld", category: "weekly", objectives: ["Deliver Exotic Ammunition."], requiredItems: [req("exotic-ammunition", 30)], itemRequirementsComplete: true, status: "reported" },
  { id: "slay-pitchskin", name: "Slay Pitchskin", questGiver: "Reynauld", category: "monthly", objectives: ["Hunt Pitchskin and recover its foot."], requiredItems: [req("pitchskin-foot", 1)], itemRequirementsComplete: true, status: "reported" },
  { id: "the-pale-hunt", name: "The Pale Hunt", questGiver: "Reynauld", category: "monthly", objectives: ["Hunt the Pale Lady and recover its eye."], requiredItems: [req("pale-lady-eye", 1)], itemRequirementsComplete: true, status: "reported" },
];

export const isHungerRepeatableQuest = (quest: HungerQuest): boolean =>
  quest.category === "daily" || quest.category === "weekly" || quest.category === "monthly";

export const hungerStoryQuests = hungerQuests.filter((quest) => quest.category === "story");
export const hungerRepeatableQuests = hungerQuests.filter(isHungerRepeatableQuest);
export const hungerOneTimeQuests = hungerQuests.filter((quest) => !isHungerRepeatableQuest(quest));

export function getHungerQuest(questId: string): HungerQuest | undefined {
  return hungerQuests.find((quest) => quest.id === questId);
}

export function getHungerQuestsByGiver(giver: HungerQuestGiver): HungerQuest[] {
  return hungerQuests.filter((quest) => quest.questGiver === giver);
}

export function getHungerQuestPrerequisites(questId: string): HungerQuest[] {
  const ids = getHungerQuest(questId)?.prerequisiteIds ?? [];
  return hungerQuests.filter((quest) => ids.includes(quest.id));
}

/** Known dependency edges only; not a guarantee of availability. */
export function getHungerDependentQuests(questId: string): HungerQuest[] {
  return hungerQuests.filter((quest) => quest.prerequisiteIds?.includes(questId));
}

export function getHungerQuestsByItem(itemId: string): HungerQuest[] {
  return hungerQuests.filter((quest) => quest.requiredItems?.some((item) => item.itemId === itemId));
}

export type HungerQuestItemDemand = {
  itemId: string;
  questId: string;
  quantity: number;
  repeatable: boolean;
  status: HungerQuestStatus;
};

/**
 * Per-quest known requirements, NOT a global stockpile target.
 * Callers should filter by active quests, completion and repeatable cycle.
 * A missing/partial requirement list must not be presented as complete.
 */
export function getHungerQuestItemDemands(options: { includeRepeatable?: boolean; crossCheckedOnly?: boolean } = {}): HungerQuestItemDemand[] {
  return hungerQuests
    .filter((quest) => options.includeRepeatable || !isHungerRepeatableQuest(quest))
    .filter((quest) => quest.status !== "needs-review" && (!options.crossCheckedOnly || quest.status === "cross-checked"))
    .flatMap((quest) => (quest.requiredItems ?? []).map((item) => ({
      ...item, questId: quest.id, repeatable: isHungerRepeatableQuest(quest), status: quest.status,
    })));
}

export const hungerQuestRequiredItemIds = Array.from(new Set(
  hungerQuests.flatMap((quest) => (quest.requiredItems ?? []).map((item) => item.itemId))
)).sort();
