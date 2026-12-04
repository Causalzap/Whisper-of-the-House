/**
 * HUNGER — shared quest facts, incremental Early Access review (2026-12-04).
 * Base: Playtest 6.0 (2026-11-29). Updated selectively for EA 1.0; untouched
 * entries retain their historical evidence, not blanket EA verification.
 * Internal references: EA launch-day transcripts, EA-QUEST-EVIDENCE.md,
 * EA-ITEM-EVIDENCE.md, EA-VERSION-DIFF.md (Playtest 4.0 visual material),
 * Reach the Cauldron With Less Backtracking (pre-release narration),
 * and version-labelled HUNGER Companion EA 1.0 / 51611 quest pages.
 * Current database: https://www.hunger-companion.com/quests/tree
 * cross-checked means the recorded fact is corroborated, not that every
 * field or every completion condition has been checked in the live game.
 * Descriptions are concise original summaries, not copied journal dialogue.
 * Covers the 99 quest entries listed for EA 1.0 / 51611, including 51
 * repeatable quests. The existing story classification of A Touch of Bribery
 * is retained; some Companion listings classify it as a side quest.
 * Counts are catalog coverage, not proof that every objective, reward or
 * prerequisite has been tested in the live game. Repeatables are reported
 * community facts; reward-only gear is not comprehensively indexed.
 * Additional reference: https://metaforge.app/hunger/quests
 */
export const hungerQuestDataVersion = "ea-1.0-quest-catalog-2026-12-04";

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
    reviewNote: "EA launch stream, 31:46–40:43: introductions and preparation. Starter reward bundle remains unspecified." },
  { id: "making-dough", name: "Making Dough", questGiver: "Eloise", category: "story", chainOrder: 2,
    prerequisiteIds: ["a-warm-welcome"], objectives: ["Bring Eloise 10 Flour."], maps: ["Sarlat Farm", "Jacques Bridge"],
    requiredItems: [req("flour", 10)], itemRequirementsComplete: true, unlocks: ["Professions"], status: "cross-checked",
    reviewNote: "EA launch party 2:19:20–2:20:32 confirms 10; EA 1.0 51611 Companion and MetaForge agree. Video 24 (Playtest 4.0) 00:36 shows obsolete 20. Flour Sacks and Garnier's Windmill are search options, not mandatory origins; profession training follows hand-in." },
  { id: "the-gavroche-family", name: "The Gavroche Family", questGiver: "Eloise", category: "story", chainOrder: 3,
    prerequisiteIds: ["making-dough"], objectives: ["Locate the Gavroche Family Camp north of The Gentle Hand Inn."], maps: ["Jacques Bridge"], requiredItems: [], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "EA launch stream 3:40:40–3:42:02 reaches camp; 4:05:30 discusses Last Embers. Video 18 (PT4) 00:44 shows sacks on a cart and return objective; approach via woodland north of The Gentle Hand Inn." },
    { id: "last-embers", name: "Last Embers", questGiver: "Eloise", category: "story", chainOrder: 4,
      objectives: ["Bring Eloise 15 Charcoal."], maps: ["Sombre Forest"], requiredItems: [req("charcoal", 15)], itemRequirementsComplete: true, status: "cross-checked",
      reviewNote: "EA launch party 3:29:44 and 4:25:03–4:25:20 support 15 Charcoal; Companion EA 51611 agrees. Pile of Ash and Cutter's Hamlet are useful sources. Video 31 (PT4) 00:40 shows one Old Stove sample of 7 at Constantius Tower, not a fixed yield. Exact mandatory prerequisites still not established by direct journal evidence." },
  { id: "mapping-the-front", name: "Mapping the Front", questGiver: "Eloise", category: "story", chainOrder: 5,
    objectives: ["Visit Gunline Fort and inspect its tactical map."], maps: ["Sarlat Farm"], requiredItems: [], itemRequirementsComplete: true, status: "reported",
    reviewNote: "Companion EA 51611 lists Gunline Fort and map interaction; launch party 5:14:21–5:15:31, 5:25:01–5:25:03 reports map progress. Video 16 (PT4) 00:15–00:18 shows green tent and desk beside medicine cabinet. Last Embers precedes this in published chain; mandatory prerequisite has not been directly tested." },
  { id: "bare-necessities", name: "Bare Necessities", questGiver: "Eloise", category: "story", chainOrder: 6,
    prerequisiteIds: ["mapping-the-front"], objectives: ["Return with the three medical supplies."], maps: ["Jacques Bridge"],
    requiredItems: [req("damp-rag", 5), req("tallow-balm", 10), req("saltpetre", 20)], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "EA launch party 5:37:58 confirms 10 Tallow Balm and 20 Saltpetre; 6.0 journal and current Companion support 5 Damp Rag as well. Camp Lazaret is a suggested farming area, not a required origin. Physician containers and Tooling Bins are search options." },
  { id: "ink-in-the-ashes", name: "Ink In The Ashes", questGiver: "Eloise", category: "story", chainOrder: 7,
    prerequisiteIds: ["bare-necessities"], objectives: ["Speak with Mr Sweet about the library."], requiredItems: [], itemRequirementsComplete: true, status: "reported",
    reviewNote: "Pre-release Cauldron route 11:22–11:31 describes a Château dialogue step. No new EA hand-in footage." },
  { id: "pushing-back-the-shadows", name: "Pushing Back the Shadows", questGiver: "Eloise", category: "story", chainOrder: 8,
    objectives: ["Visit the Chapel of Weeping Virgins and retrieve its red votive candle."], maps: ["Sarlat Farm"],
    requiredItems: [], itemRequirementsComplete: true, rewards: { items: [req("undercroft-key", 1)] }, status: "reported",
    reviewNote: "Pre-release Cauldron route 11:49–12:21 corroborates the small red candle atop a wall cabinet at the chapel. Candle is an on-site target, not stockpiled loot. Undercroft Key reward remains historical; exact dependency on Ink In The Ashes not directly tested." },
  { id: "down-from-mount-sinai", name: "Down From Mount Sinai", questGiver: "Eloise", category: "story", chainOrder: 9,
    prerequisiteIds: ["a-touch-of-bribery"], maps: ["Sarlat Farm", "Jacques Bridge", "Sombre Forest"],
    objectives: ["Sarlat Farm: retrieve Census of 1806, Course in Agriculture - Rozier and Catechisme of Christian Doctrine, 1567.",
      "Jacques Bridge: retrieve The Spirit of the Laws - Montesquieu and Natural History, General and Particular - Buffon.",
      "Sombre Forest: retrieve Codex Medicamentarius and Course in Civil Architecture - Rondelet."],
    requiredItems: [], itemRequirementsComplete: true, status: "reported",
    reviewNote: "EA 51611 Companion lists seven field objectives and supports the Bronze-then-Gold Census door route and Silver Key for Rozier. PT4 videos 25/32 provide location detail, but exact consumption and alternate entrances are not directly confirmed in EA. Pre-release Cauldron route 13:37–13:53 corroborates Bronze + Gold preparation. Do not infer a Bronze requirement for Codex or put books into ordinary stash demands. Cross-expedition retention and live hand-in remain to be checked." },
  { id: "crossing-the-threshold", name: "Crossing The Threshold", questGiver: "Eloise", category: "story", chainOrder: 10,
    prerequisiteIds: ["down-from-mount-sinai"], objectives: ["Meet Prelate Castiel at the Château Bridge, then return to Eloise."],
    requiredItems: [], itemRequirementsComplete: true, rewards: { reputation: 1000, items: [req("silver-pocket", 1)] }, status: "reported",
    reviewNote: "Companion and MetaForge list Silver Pocket x1; Companion lists +1000 reputation and Castiel dialogue followed by Eloise. Historical route retained; live access activation moment and persistence after Prestige still unverified. Do not infer the latter from pre-release narration alone." },

  // Louis
  { id: "still-alive", name: "Still Alive", questGiver: "Louis", category: "story", chainOrder: 1,
    prerequisiteIds: ["a-warm-welcome"], objectives: ["Extract alive from an Expedition."], requiredItems: [], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "EA launch stream 1:06:16–1:07:07 supports first extraction; return to Louis for the task. No change to item requirements." },
  { id: "gardons-gambit", name: "Gardon's Gambit", questGiver: "Louis", category: "story", chainOrder: 2,
    prerequisiteIds: ["still-alive"], objectives: ["Bring Louis five Fresh Eggs."], requiredItems: [req("fresh-egg", 5)], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "PT4 native HUD video 24 00:36 confirms Gardon's spelling and 5 eggs; video 30 shows a Chicken Coop near Piro's Convoy. EA launch party 3:53:55–3:54:47 supports egg collection and coop search. Do not imply guaranteed eggs per coop." },
  { id: "a-friend-in-need", name: "A Friend In Need", questGiver: "Louis", category: "story", chainOrder: 3,
    prerequisiteIds: ["gardons-gambit"], objectives: ["Ask Eloise about Little Pierre, then return to Louis."], requiredItems: [], itemRequirementsComplete: true, status: "reported" },
  { id: "a-gift-for-the-giver", name: "A Gift for the Giver", questGiver: "Louis", category: "story", chainOrder: 4,prerequisiteIds: ["a-friend-in-need"],
    objectives: ["Find Garnier's Farmhouse and retrieve the Red Ribbon from the upstairs rooms for Eloise."], maps: ["Sarlat Farm"], itemRequirementsComplete: false, status: "cross-checked",
    reviewNote: "PT4 video 20 00:42–01:06 shows Bronze lock, opening and ribbon prompt. EA launch party 5:18:20–5:25:10 supports farmhouse and successful ribbon objective, but door was already open. Pre-release Cauldron route 8:45–9:59 corroborates bringing Bronze. Do not promise a key spawns in the cupboard; ribbon remains a field target." },
  { id: "childs-play", name: "Child's Play", questGiver: "Louis", category: "story", chainOrder: 5,
    prerequisiteIds: ["a-gift-for-the-giver"], objectives: ["Bring two Thick Branches."], requiredItems: [req("thick-branch", 2)], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "PT4 video 02 00:14–00:36 and pre-release Cauldron route 5:08–5:22 support two Thick Branches and Kindling Piles. EA launch party 4:12:50–4:13:10 mentions Reynauld selling branches; stock may vary. Preserve quantity 2; streamer buys 3 as precaution." },
  { id: "returning-home", name: "Returning Home", questGiver: "Louis", category: "story", chainOrder: 6,
    prerequisiteIds: ["childs-play"],
    objectives: ["Search the cellar of Louis' family home in Sarlat and inspect the crumpled letter."], maps: ["Sarlat Farm"], itemRequirementsComplete: false, status: "reported",
    reviewNote: "EA 51611 Companion lists the letter and Child's Play before Returning Home; PT4 video 05 00:54–01:18 shows cellar and letter; launch party 5:35:28–5:39:32 reports basement objective. Exact Louis vendor unlock is not established by this task alone." },
  { id: "sleeping-eye-mill", name: "Sleeping Eye Mill", questGiver: "Louis", category: "story", chainOrder: 7,
    prerequisiteIds: ["returning-home"], objectives: ["Find Sleeping Eye Mill east of Jacques Bridge and inspect the body, banner and note."], maps: ["Jacques Bridge"], itemRequirementsComplete: false, status: "reported",
    reviewNote: "EA launch party 6:41:14–6:43:05 describes three clues and returns after the mill. Companion PT6 detailed page and EA 51611 Returning Home dialogue place this task after Returning Home; Child's Play is upstream. No fixed clue interaction order is asserted." },
  { id: "a-sombre-revelation", name: "A Sombre Revelation", questGiver: "Louis", category: "story", chainOrder: 8,
    prerequisiteIds: ["sleeping-eye-mill"], objectives: ["Find the Abandoned Boat in Sombre Forest and recover Louis' mother's locket and note."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported",
    reviewNote: "EA 51611 Companion lists discover, locket and note; EA launch party 7:27:11–7:28:02 emphasizes two interactions. PT4 video 07 00:28–00:52 supports the boat landmark; avoid conflicting lake name. Vendor access observed after returning (7:47:30–7:47:36), not proof of an exclusive unlock quest." },
  { id: "the-black-swordsman", name: "The Black Swordsman", questGiver: "Louis", category: "story", chainOrder: 9,
    prerequisiteIds: ["sleeping-eye-mill"], objectives: ["Consult Reynauld about the black banner."], itemRequirementsComplete: false, status: "reported" },
  { id: "the-last-prisoner", name: "The Last Prisoner", questGiver: "Louis", category: "story", chainOrder: 10,
    prerequisiteIds: ["the-black-swordsman"], objectives: [
  "Locate Jacques Folly.",
  "Recover Louis' Father's Ring, Louis' Sister's Handkerchief and Louis' Father's Note.",
], maps: ["Jacques Bridge"], itemRequirementsComplete: false, status: "cross-checked",
    reviewNote: "Full objective list and handkerchief location still need confirmation; Jacques Folly run finds remains but does not finish the quest." },

  // Mr Sweet
  { id: "sweet-lubrication", name: "Sweet Lubrication", questGiver: "Mr Sweet", category: "story", chainOrder: 1,
    prerequisiteIds: ["a-warm-welcome"], objectives: ["Bring 3 Tavern Wine and 3 Thin Mead."], requiredItems: [req("tavern-wine", 3), req("thin-mead", 3)], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "PT4 video 15 00:16 and 6.0 Journal support 3 Tavern Wine + 3 Thin Mead. EA early stream has an ambiguous inventory/completion comment; do not reduce requirements based on it. Oak Barrel and Large Distillery are useful search options."},
  { id: "a-long-boy", name: "A Long Boy", questGiver: "Mr Sweet", category: "story", chainOrder: 2,
    prerequisiteIds: ["sweet-lubrication"], objectives: ["Obtain a Longboy pistol for Mr Sweet."], requiredItems: [req("longboy", 1)], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "PT4 video 08 00:24 shows Reynauld stocking Longboy; merchant stock is not guaranteed. Keep one Longboy for Mr Sweet as in historical data." },
  { id: "a-walk-in-the-woods", name: "A Walk in the Woods", questGiver: "Mr Sweet", category: "story", chainOrder: 3,
    objectives: ["Find Mr Sweet's woodland residence south of the Chapel of Weeping Virgins."], maps: ["Sarlat Farm"], itemRequirementsComplete: false, status: "reported",
    reviewNote: "PT4 video 17 00:33–00:34 shows Woodland Residence and return objective; launch party 4:15:04–4:15:08 supports general direction. Author calls it Retreat; not a separate POI." },
  { id: "an-unusual-necklace", name: "An Unusual Necklace", questGiver: "Mr Sweet", category: "story", chainOrder: 4,
    objectives: ["Search the Gentle Hand Inn for the necklace."], maps: ["Jacques Bridge"], itemRequirementsComplete: false, status: "reported",
    reviewNote: "PT4 video 12 00:44 shows a corpse-search prompt inside The Gentle Hand Inn; actual necklace pickup and current room details not verified. Retain general objective." },
  { id: "an-aristocratic-vice", name: "An Aristocratic Vice", questGiver: "Mr Sweet", category: "story", chainOrder: 5,
    prerequisiteIds: ["an-unusual-necklace"], objectives: [
  "Locate the Chapel of Weeping Virgins and examine Bishop Marais' diary.",
], maps: ["Sarlat Farm"], itemRequirementsComplete: false, status: "reported",
    reviewNote: "PT4 video 13 00:56–01:07 shows examination of Bishop Marais's diary and return objective. Video metadata mislabels it as The Garrison; do not conflate the two. EA applicability of exact bench remains to be checked." },
  { id: "sweet-sylvette", name: "Sweet Sylvette", questGiver: "Mr Sweet", category: "story", chainOrder: 6,
    objectives: ["Investigate Black Wood Mill and return to Mr Sweet."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported" },
  { id: "golden-smoke", name: "Golden Smoke", questGiver: "Mr Sweet", category: "story", chainOrder: 7,
    prerequisiteIds: ["an-aristocratic-vice"], objectives: ["Recover Golden Leaf Tobacco."], itemRequirementsComplete: false, status: "reported" },
  { id: "the-garrison", name: "The Garrison", questGiver: "Mr Sweet", category: "story", chainOrder: 8,
    prerequisiteIds: ["sweet-sylvette"], objectives: ["Investigate the Fusiliers Garrison for Sylvette's trail."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported",
    reviewNote: "PT4 video 03 00:45 shows Bronze lock and 00:55 inset points to Sylvette's remains; current key usage and full route not confirmed. Keep general objective." },
  { id: "a-token-of-remembrance", name: "A Token of Remembrance", questGiver: "Mr Sweet", category: "story", chainOrder: 9,
    prerequisiteIds: ["the-garrison"], objectives: ["Leave Sylvette's trinket at the designated grave."], itemRequirementsComplete: false, status: "reported" },
  { id: "a-touch-of-bribery", name: "A Touch of Bribery", questGiver: "Mr Sweet", category: "story",
    prerequisiteIds: ["pushing-back-the-shadows"],
    objectives: ["Bring Opium, an Opium Pipe and a China Bowl to Mr Sweet before collecting Eloise's books."], requiredItems: [req("opium", 1), req("opium-pipe", 1), req("china-bowl", 1)], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "EA 51611 Companion explicitly lists unlock after Pushing Back the Shadows, three quantities of 1, and Down From Mount Sinai unlocked; pre-release Cauldron route 12:23–13:30 supports the dependency. Keep local story grouping and no chainOrder: Companion detail labels it Side Quest but historical native UI and MetaForge classify it as Story. This is a cross-giver requirement, not proof that all Mr Sweet personal quests are required.", },

  // Piro
  { id: "remains-of-the-day", name: "Remains of the Day", questGiver: "Piro", category: "story", chainOrder: 1,
    prerequisiteIds: ["a-warm-welcome"], objectives: ["Locate Piro's missing convoy."], maps: ["Jacques Bridge"], requiredItems: [], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "PT4 video 24 00:36 shows Piro's Convoy and Return to Piro; EA launch stream 47:40–48:16 and 1:04:32–1:04:55 support the convoy objective. Keep map and prerequisite." },
  { id: "seeing-clearly", name: "Seeing Clearly", questGiver: "Piro", category: "story", chainOrder: 2,
    prerequisiteIds: ["remains-of-the-day"], objectives: ["Search the rat nests in the cave below the cliffs east of Piro's Convoy and recover Piro's Lens."], maps: ["Jacques Bridge"], itemRequirementsComplete: false, status: "reported",
    reviewNote: "EA 51611 Companion explicitly lists two field objectives (cave search and Lens); EA launch stream 1:20:23 and 1:28:15 supports recovery, launch party 3:26:17–3:30:35 supports the route; PT4 video 19 01:04 shows search prompt. Do not treat the Lens as an ordinary inventory demand. Exact EA interaction order and journal update still not independently seen; reported allows the useful objective to appear in the existing table." },
  { id: "under-the-skin", name: "Under the Skin", questGiver: "Piro", category: "story", chainOrder: 3,
    prerequisiteIds: ["seeing-clearly"], objectives: ["Collect a Sealed Bloodbag, five Seamstress Needles, a Silver Dish and a Glass Vial."], maps: ["Jacques Bridge", "Sombre Forest"], requiredItems: [req("sealed-bloodbag", 1), req("seamstress-needle", 5), req("silver-dish", 1), req("glass-vial", 1)], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "EA 51611 Companion and PT4 video 26 01:56 list 1/5/1/1. EA launch party 4:11:15–4:11:29 discusses all four. Search Camp Lazaret or Outskirts Quarantine Camp for physician supplies; maps are suggested, not mandatory. Video 26 01:06 shows Crude Bloodbag, which is not the requested Sealed Bloodbag." },
  { id: "testing-the-waters", name: "Testing the Waters", questGiver: "Piro", category: "story", chainOrder: 4,
    prerequisiteIds: ["under-the-skin"], objectives: ["Take a spring-water sample on each of the three expedition maps."], maps: ["Sarlat Farm", "Jacques Bridge", "Sombre Forest"], requiredItems: [], itemRequirementsComplete: true, status: "reported",
    reviewNote: "PT4 video 01 00:12–01:18 shows three spring locations; EA launch party 7:54:10 mentions the subsequent sampling task. Exact current interaction and retention rules still require direct evidence; springs are field targets, not stockpile items." },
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
    prerequisiteIds: ["making-dough"], objectives: ["Locate Constantius, Galerius, Maximian and Diocletian towers."], maps: ["Sombre Forest"], requiredItems: [], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "PT4 video 29 00:09–00:13 identifies four tower map positions; 00:47 shows Diocletian crossed off. EA launch stream 1:48:15–1:52:54 and 2:49:31–2:50:27 discusses/completes tower progress. One-expedition versus cumulative progress remains unresolved; do not assert either as a universal rule." },
  { id: "bearing-arms", name: "Bearing Arms", questGiver: "Reynauld", category: "story", chainOrder: 2,
    objectives: ["Bring Reynauld 10 Heavy Ammunition."], requiredItems: [req("heavy-ammunition", 10)], itemRequirementsComplete: true, status: "cross-checked",
    reviewNote: "PT4 video 14 00:18 shows Piro merchant stock; 00:49 quest complete and 01:05 Call to the Fallen. EA launch stream 2:51:44–2:52:01 supports task transition. Merchant stock varies; no fixed price claim." },
  { id: "call-to-the-fallen", name: "Call to the Fallen", questGiver: "Reynauld", category: "story", chainOrder: 3,
    prerequisiteIds: ["bearing-arms"], objectives: ["Reach Fort Sang Rouge and use the signal horn."], maps: ["Jacques Bridge"], itemRequirementsComplete: false, status: "reported",
    reviewNote: "PT4 video 22 00:28–01:17 shows Fort Sang Rouge approach and horn inset; no uninterrupted final interaction. Keep existing prerequisite and general objective." },
  { id: "eat-the-messenger", name: "Eat the Messenger", questGiver: "Reynauld", category: "story", chainOrder: 4,
    objectives: ["Investigate the missing dispatch rider around Bellefontaine and Jacques Bridge."], maps: ["Jacques Bridge"], itemRequirementsComplete: false, status: "reported",
    reviewNote: "PT4 video 09 00:50–01:05 locates a candidate rider by the river west of the bridge. Search/hand-in and current exact position remain unconfirmed." },
  { id: "brother-in-arms", name: "Brother In Arms", questGiver: "Reynauld", category: "story", chainOrder: 5,
    prerequisiteIds: ["eat-the-messenger"], objectives: ["Explore Voltigeur Billet and Fusiliers Garrison."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported" },
  { id: "the-hide", name: "The Hide", questGiver: "Reynauld", category: "story", chainOrder: 6,
    prerequisiteIds: ["brother-in-arms"], objectives: ["Find Etienne's hideout and recover his logbook."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported",
    reviewNote: "PT4 video 06 title calls this The Bide, but no native title is readable. Preserve existing The Hide name and stable ID. Branch shelter between Diocletian and Stone Fort is a route candidate, not proven Logbook pickup." },
  { id: "sweet-secrets", name: "Sweet Secrets", questGiver: "Reynauld", category: "story", chainOrder: 7,
    prerequisiteIds: ["the-hide"], objectives: ["Speak with Mr Sweet and investigate the relevant diary."], itemRequirementsComplete: false, status: "reported",
    reviewNote: "PT4 video 11 00:27–00:40 shows stairs and a lower ruin room near Sarlat with author arrow; diary itself not confirmed. Preserve existing objective; no asserted mandatory new map." },
  { id: "the-hidden-cache", name: "The Hidden Cache", questGiver: "Reynauld", category: "story", chainOrder: 8,
    prerequisiteIds: ["sweet-secrets"], objectives: ["Find the hidden powder, rifle and fuse caches."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported" },
  { id: "the-shako", name: "The Shako", questGiver: "Reynauld", category: "story", chainOrder: 9,
    prerequisiteIds: ["the-hidden-cache"], objectives: ["Enter The Pit and search for Etienne and his shako."], maps: ["Sombre Forest"], itemRequirementsComplete: false, status: "reported" },

  // All 51 repeatables listed in the EA 1.0 / 51611 community catalog.
  // Ordinary item counts are totals per quest cycle, not per map or lifetime.
  // Optional rewards record selected known reputation/currency, not full reward bundles.

  // Eloise — repeatable quests
  { id: "where-the-rye-still-grows", name: "Where The Rye Still Grows", questGiver: "Eloise", category: "daily",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Return with 40 Rye."],
    requiredItems: [req("rye", 40)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/where-the-rye-still-grows. Current community-listed objective; not independently completed in EA." },
  { id: "clean-water", name: "Clean Water", questGiver: "Eloise", category: "daily",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Bring three Distilled Water."],
    requiredItems: [req("distilled-water", 3)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/clean-water. Current community-listed objective; not independently completed in EA." },
  { id: "signs-of-life", name: "Signs Of Life", questGiver: "Eloise", category: "daily",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Search Sarlat Village and Bellefontaine Village."],
    maps: ["Sarlat Farm", "Jacques Bridge"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 66 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/signs-of-life. MetaForge objective list agrees: https://metaforge.app/hunger/quests/signs-of-life. Current community-listed objective; not independently completed in EA." },
  { id: "firewood-run", name: "Firewood Run", questGiver: "Eloise", category: "daily",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Collect 40 Woodchips."],
    requiredItems: [req("woodchips", 40)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/firewood-run. MetaForge objective list agrees: https://metaforge.app/hunger/quests/firewood-run. The objective and story specify 40 units; earlier dialogue mentions two bags, not two units. Replaces legacy quantity 2." },
  { id: "for-the-children", name: "For The Children", questGiver: "Eloise", category: "daily",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Bring a Toy Doll."],
    requiredItems: [req("toy-doll", 1)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/for-the-children. Current community-listed objective; not independently completed in EA." },
  { id: "patchwork-duty", name: "Patchwork Duty", questGiver: "Eloise", category: "daily",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Deliver canvas and twine for mending."],
    requiredItems: [req("canvas-patch", 5), req("twine-ball", 2)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/patchwork-duty. Current community-listed objective; not independently completed in EA." },
  { id: "drinking-from-the-well", name: "Drinking from the Well", questGiver: "Eloise", category: "daily",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Visit the Well of Stars tavern west of Sarlat Village."],
    maps: ["Sarlat Farm"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 27 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/drinking-from-the-well. MetaForge objective list agrees: https://metaforge.app/hunger/quests/drinking-from-the-well. Current community-listed objective; not independently completed in EA." },
  { id: "soft-mercy", name: "Soft Mercy", questGiver: "Eloise", category: "weekly",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Bring a Wool Blanket."],
    requiredItems: [req("wool-blanket", 1)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/soft-mercy. Current community-listed objective; not independently completed in EA." },
  { id: "a-bit-of-sweetness", name: "A Bit of Sweetness", questGiver: "Eloise", category: "weekly",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Bring Pure Honey and Windfall."],
    requiredItems: [req("pure-honey", 1), req("windfall", 3)], itemRequirementsComplete: true,
    rewards: { reputation: 2000, silver: 6, copper: 87 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/a-bit-of-sweetness. MetaForge objective list agrees: https://metaforge.app/hunger/quests/a-bit-of-sweetness. Current community-listed objective; not independently completed in EA." },
  { id: "a-light-against-the-dark", name: "A Light Against the Dark", questGiver: "Eloise", category: "weekly",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Collect five Whale Oil."],
    requiredItems: [req("whale-oil", 5)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/a-light-against-the-dark. Current community-listed objective; not independently completed in EA." },
  { id: "wash-day", name: "Wash Day", questGiver: "Eloise", category: "weekly",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Gather pumice, lye and brushes."],
    requiredItems: [req("pumice-stones", 2), req("lye-crumble", 5), req("old-horsehair-brush", 3)], itemRequirementsComplete: true,
    rewards: { reputation: 2000, silver: 5, copper: 46 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/wash-day. MetaForge objective list agrees: https://metaforge.app/hunger/quests/wash-day. Current community-listed objective; not independently completed in EA." },
  { id: "the-extractors-cache", name: "The Extractor's Cache", questGiver: "Eloise", category: "monthly",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Stock the red-cross strongbox on each of the three expedition maps with one Robust Ampoule, one Fresh Baguette and one Boiled Water.", "Search the barn west of Dupont Farrier, the riverside barn west of Camp Lazaret, and the river storage hut by Deadcliff Camp."],
    maps: ["Sarlat Farm", "Jacques Bridge", "Sombre Forest"],
    requiredItems: [req("robust-ampoule", 3), req("fresh-baguette", 3), req("boiled-water", 3)], itemRequirementsComplete: true,
    rewards: { reputation: 2500, silver: 22, copper: 42 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/the-extractor-s-cache. MetaForge objective list agrees: https://metaforge.app/hunger/quests/the-extractors-cache. Three distinct deposits, so totals are three of each item per cycle. Story and dialogue differ in directional wording near Deadcliff Camp; exact coordinates are not asserted." },
  { id: "the-names-on-the-wall", name: "The Names on the Wall", questGiver: "Eloise", category: "monthly",
    prerequisiteIds: ["the-gavroche-family"],
    objectives: ["Inspect survivor-name markings on buildings across Sarlat Farm, Jacques Bridge and Sombre Forest."],
    maps: ["Sarlat Farm", "Jacques Bridge", "Sombre Forest"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 2500, silver: 20, copper: 76 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/eloise/the-names-on-the-wall. MetaForge objective list agrees: https://metaforge.app/hunger/quests/the-names-on-the-wall. Field inspections, not ordinary items. Possible spawn positions do not establish the number active in an expedition." },

  // Louis — repeatable quests
  { id: "feed-the-quiet-one", name: "Feed The Quiet One", questGiver: "Louis", category: "daily",
    prerequisiteIds: ["a-gift-for-the-giver"],
    objectives: ["Bring five Grey Ham."],
    requiredItems: [req("grey-ham", 5)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/louis/feed-the-quiet-one. Current community-listed objective; not independently completed in EA." },
  { id: "gardons-fort", name: "Gardon's Fort", questGiver: "Louis", category: "daily",
    prerequisiteIds: ["a-gift-for-the-giver"],
    objectives: ["Gather materials to repair Gardon's fort."],
    requiredItems: [req("chipped-flint", 3), req("coarse-sand", 2), req("bog-iron", 4)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/louis/gardon-s-fort. Current community-listed objective; not independently completed in EA." },
  { id: "hat-repair", name: "Hat Repair", questGiver: "Louis", category: "daily",
    prerequisiteIds: ["a-gift-for-the-giver"],
    objectives: ["Bring three Impeccable Twine."],
    requiredItems: [req("impeccable-twine", 3)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/louis/hat-repair. Current community-listed objective; not independently completed in EA." },
  { id: "cobblers-request", name: "Cobbler's Request", questGiver: "Louis", category: "daily",
    prerequisiteIds: ["a-gift-for-the-giver"],
    objectives: ["Deliver leather and nails."],
    requiredItems: [req("boiled-leather", 1), req("iron-nails", 2)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/louis/cobbler-s-request. Current community-listed objective; not independently completed in EA." },
  { id: "pit-champion", name: "Pit Champion", questGiver: "Louis", category: "daily",
    prerequisiteIds: ["a-gift-for-the-giver"],
    objectives: ["Eliminate the Hunger in Varion Quarry."],
    maps: ["Jacques Bridge"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/louis/pit-champion. MetaForge objective list agrees: https://metaforge.app/hunger/quests/pit-champion. Both listings include four Refined Tobacco among rewards, useful for The Right Kind Of Smoke. No kill total inferred from spawn-point count. Not The Pit dungeon." },
  { id: "ratalouis", name: "Ratalouis", questGiver: "Louis", category: "weekly",
    prerequisiteIds: ["a-gift-for-the-giver"],
    objectives: ["Gather all eight cooking ingredients."],
    requiredItems: [req("brown-onion", 5), req("crisp-carrot", 1), req("wet-cabbage", 1), req("sprouting-tuber", 1), req("lemon-peel", 8), req("thyme", 1), req("sea-salt", 1), req("lard", 4)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/louis/ratalouis. MetaForge objective list agrees: https://metaforge.app/hunger/quests/ratalouis. Replaces partial Brown Onion/Lard list; Thyme is 1. Both current objective lists agree on all eight ingredients." },
  { id: "more-gifts-for-the-giver", name: "More Gifts For The Giver", questGiver: "Louis", category: "weekly",
    prerequisiteIds: ["a-gift-for-the-giver"],
    objectives: ["Deliver a Cavalier."],
    requiredItems: [req("cavalier", 1)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/louis/more-gifts-for-the-giver. Current community-listed objective; not independently completed in EA." },
  { id: "sir-gardon", name: "Sir Gardon", questGiver: "Louis", category: "monthly",
    prerequisiteIds: ["a-gift-for-the-giver"],
    objectives: ["Gather the materials Louis needs for Gardon."],
    requiredItems: [req("holland-thread", 1), req("tortoise-shell", 1), req("gilded-tassels", 1), req("seamstress-needle", 1), req("canvas-patch", 2)], itemRequirementsComplete: true,
    rewards: { reputation: 2500 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/louis/sir-gardon. MetaForge objective list agrees: https://metaforge.app/hunger/quests/sir-gardon. Current community-listed objective; not independently completed in EA." },

  // Mr Sweet — repeatable quests
  { id: "spoils-for-the-spoiled", name: "Spoils For The Spoiled", questGiver: "Mr Sweet", category: "daily",
    prerequisiteIds: ["a-walk-in-the-woods"],
    objectives: ["Bring three Spoiled Rum."],
    requiredItems: [req("spoiled-rum", 3)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/mr-sweet/spoils-for-the-spoiled. Current community-listed objective; not independently completed in EA." },
  { id: "the-right-kind-of-smoke", name: "The Right Kind Of Smoke", questGiver: "Mr Sweet", category: "daily",
    prerequisiteIds: ["a-walk-in-the-woods"],
    objectives: ["Bring a Refined Tobacco."],
    requiredItems: [req("refined-tobacco", 1)], itemRequirementsComplete: true,
    rewards: { reputation: 2000, silver: 5, copper: 0 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/mr-sweet/the-right-kind-of-smoke. MetaForge objective list agrees: https://metaforge.app/hunger/quests/the-right-kind-of-smoke. The loot-source label differs between Companion (Jewellery Box) and MetaForge (Opium Box). Pit Champion is a listed alternative reward source; exact random container source not asserted." },
  { id: "at-stud", name: "At Stud", questGiver: "Mr Sweet", category: "daily",
    prerequisiteIds: ["a-walk-in-the-woods"],
    objectives: ["Visit Chevalier's Remise and check on the stallion."],
    maps: ["Sarlat Farm"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 3, copper: 0 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/mr-sweet/at-stud. Current community-listed objective; not independently completed in EA." },
  { id: "sweet-nothings", name: "Sweet Nothings", questGiver: "Mr Sweet", category: "daily",
    prerequisiteIds: ["a-walk-in-the-woods"],
    objectives: ["Deliver Mr Sweet's letter to the safebox on the wooded ridge north of the Well of Stars."],
    maps: ["Sarlat Farm"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 10, copper: 0 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/mr-sweet/sweet-nothings. MetaForge objective list agrees: https://metaforge.app/hunger/quests/sweet-nothings. Quest-specific delivery interaction; do not count the supplied letter as farmable inventory stock." },
  { id: "cant-hold-a-candle", name: "Can't Hold a Candle", questGiver: "Mr Sweet", category: "weekly",
    prerequisiteIds: ["a-walk-in-the-woods"],
    objectives: ["Deliver one of each of the three requested silver candleholders."],
    requiredItems: [req("silver-candleholder", 1), req("silver-candlestick", 1), req("large-silver-candlestick", 1)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/mr-sweet/can-t-hold-a-candle. Current community-listed objective; not independently completed in EA." },
  { id: "a-special-occasion", name: "A Special Occasion", questGiver: "Mr Sweet", category: "monthly",
    prerequisiteIds: ["a-walk-in-the-woods"],
    objectives: ["Gather three garments, a buckle and three buttons."],
    requiredItems: [req("cashmere-shawl", 1), req("fraying-taffeta-waistcoat", 1), req("dirty-brocade-dress", 1), req("shiny-buckle", 1), req("nacre-button", 3)], itemRequirementsComplete: true,
    rewards: { reputation: 2500, silver: 20, copper: 0 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/mr-sweet/a-special-occasion. MetaForge objective list agrees: https://metaforge.app/hunger/quests/a-special-occasion. Current community-listed objective; not independently completed in EA." },

  // Piro — repeatable quests
  { id: "graves-of-jacques-bridge", name: "Graves Of Jacques Bridge", questGiver: "Piro", category: "daily",
    prerequisiteIds: ["testing-the-waters"],
    objectives: ["Find the Northern Gravesite in the woods north of Sleeping Eye Mill.", "Find the Eastern Gravesite in the forest east of the Forlorn Hope."],
    maps: ["Jacques Bridge"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 45 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/piro/graves-of-jacques-bridge. Current community-listed objective; not independently completed in EA." },
  { id: "a-clean-reaction", name: "A Clean Reaction", questGiver: "Piro", category: "daily",
    prerequisiteIds: ["testing-the-waters"],
    objectives: ["Bring five Bone Char."],
    requiredItems: [req("bone-char", 5)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/piro/a-clean-reaction. Current community-listed objective; not independently completed in EA." },
  { id: "moulds-of-men", name: "Moulds of Men", questGiver: "Piro", category: "daily",
    prerequisiteIds: ["testing-the-waters"],
    objectives: ["Deliver Rottenstone and Beeswax."],
    requiredItems: [req("rottenstone", 4), req("beeswax", 3)], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 65 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/piro/moulds-of-men. MetaForge objective list agrees: https://metaforge.app/hunger/quests/moulds-of-men. Current community-listed objective; not independently completed in EA." },
  { id: "grime-and-grind", name: "Grime and Grind", questGiver: "Piro", category: "daily",
    prerequisiteIds: ["testing-the-waters"],
    objectives: ["Bring five Chalkstone."],
    requiredItems: [req("chalkstone", 5)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/piro/grime-and-grind. Current community-listed objective; not independently completed in EA." },
  { id: "patching-the-living", name: "Patching the Living", questGiver: "Piro", category: "daily",
    prerequisiteIds: ["testing-the-waters"],
    objectives: ["Collect the three sewing materials."],
    requiredItems: [req("canvas-patch", 1), req("seamstress-needle", 1), req("impeccable-twine", 1)], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 66 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/piro/patching-the-living. MetaForge objective list agrees: https://metaforge.app/hunger/quests/patching-the-living. Current community-listed objective; not independently completed in EA." },
  { id: "soot-and-salve", name: "Soot and Salve", questGiver: "Piro", category: "daily",
    prerequisiteIds: ["testing-the-waters"],
    objectives: ["Gather Coal Tar, Tallow Balm and Distilled Water."],
    requiredItems: [req("coal-tar", 1), req("tallow-balm", 1), req("distilled-water", 1)], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 2, copper: 52 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/piro/soot-and-salve. MetaForge objective list agrees: https://metaforge.app/hunger/quests/soot-and-salve. Current community-listed objective; not independently completed in EA." },
  { id: "a-bitter-draught", name: "A Bitter Draught", questGiver: "Piro", category: "daily",
    prerequisiteIds: ["testing-the-waters"],
    objectives: ["Bring Bone Char, Bezoar and Feverfew."],
    requiredItems: [req("bone-char", 1), req("bezoar", 1), req("feverfew", 5)], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 1, copper: 12 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/piro/a-bitter-draught. MetaForge objective list agrees: https://metaforge.app/hunger/quests/a-bitter-draught. Current community-listed objective; not independently completed in EA." },
  { id: "lard-of-the-land", name: "Lard of the Land", questGiver: "Piro", category: "daily",
    prerequisiteIds: ["testing-the-waters"],
    objectives: ["Gather Lard and Pine Rosin."],
    requiredItems: [req("lard", 2), req("pine-rosin", 1)], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 21 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/piro/lard-of-the-land. MetaForge objective list agrees: https://metaforge.app/hunger/quests/lard-of-the-land. Current community-listed objective; not independently completed in EA." },
  { id: "return-to-the-convoy", name: "Return to the Convoy", questGiver: "Piro", category: "daily",
    prerequisiteIds: ["testing-the-waters"],
    objectives: ["Return to Piro's Convoy south of Fort Sang Rouge and eliminate the Hunger there."],
    maps: ["Jacques Bridge"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 24 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/piro/return-to-the-convoy. No fixed enemy count inferred from spawn-point count." },
  { id: "cleansing-fire", name: "Cleansing Fire", questGiver: "Piro", category: "daily",
    prerequisiteIds: ["testing-the-waters"],
    objectives: ["Burn the three corpse piles: east of Galerius Tower, north of Westway Stables and south of Overrun Billet."],
    maps: ["Sombre Forest"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 27 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/piro/cleansing-fire. Current community-listed objective; not independently completed in EA." },
  { id: "bait-the-bloat", name: "Bait the Bloat", questGiver: "Piro", category: "weekly",
    prerequisiteIds: ["testing-the-waters"],
    objectives: ["Place one Grey Ham in each of the three hollow stumps at Deadcliff Camp, near Stump Camp and south of Basin Bridge Redoubt."],
    maps: ["Sombre Forest"],
    requiredItems: [req("grey-ham", 3)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/piro/bait-the-bloat. Current community-listed objective; not independently completed in EA." },
  { id: "mushroom-hunting", name: "Mushroom Hunting", questGiver: "Piro", category: "monthly",
    objectives: ["Consult Henriette at the Château and investigate fungus sites on all three expedition maps."],
    maps: ["Sarlat Farm", "Jacques Bridge", "Sombre Forest"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 2000, silver: 5, copper: 32 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/piro/mushroom-hunting. Companion and MetaForge agree on the four objectives, but list their order differently. No prerequisite, mandatory interaction order or ordinary fungus stockpile is asserted." },

  // Reynauld — repeatable quests
  { id: "patrol-the-basin", name: "Patrol The Basin", questGiver: "Reynauld", category: "daily",
    prerequisiteIds: ["call-to-the-fallen"],
    objectives: ["Visit Constantius Tower, Black Wood Mill and Basin Bridge Redoubt."],
    maps: ["Sombre Forest"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 45 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/reynauld/patrol-the-basin. Current community-listed objective; not independently completed in EA." },
  { id: "patrol-the-chokepoint", name: "Patrol the Chokepoint", questGiver: "Reynauld", category: "daily",
    prerequisiteIds: ["call-to-the-fallen"],
    objectives: ["Patrol Overrun Rearguard."],
    maps: ["Jacques Bridge"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 90 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/reynauld/patrol-the-chokepoint. Current community-listed objective; not independently completed in EA." },
  { id: "mountain-echo", name: "Mountain Echo", questGiver: "Reynauld", category: "daily",
    prerequisiteIds: ["call-to-the-fallen"],
    objectives: ["Sound the horn in the wooden watchtower beside the road east of the stables."],
    maps: ["Sombre Forest"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 25 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/reynauld/mountain-echo. Current community-listed objective; not independently completed in EA." },
  { id: "wake-the-pasture", name: "Wake the Pasture", questGiver: "Reynauld", category: "daily",
    prerequisiteIds: ["call-to-the-fallen"],
    objectives: ["Use the signal horn at River Watch, west of Sarlat Village."],
    maps: ["Sarlat Farm"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 71 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/reynauld/wake-the-pasture. Current community-listed objective; not independently completed in EA." },
  { id: "beyond-the-pale", name: "Beyond the Pale", questGiver: "Reynauld", category: "daily",
    prerequisiteIds: ["call-to-the-fallen"],
    objectives: ["Eliminate the Hunger at Pale Quarry."],
    maps: ["Sombre Forest"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 0, copper: 53 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/reynauld/beyond-the-pale. No fixed kill total inferred from spawn-point count." },
  { id: "the-stricken-craft", name: "The Stricken Craft", questGiver: "Reynauld", category: "daily",
    prerequisiteIds: ["call-to-the-fallen"],
    objectives: ["Find the Downed Dirigible south of Galerius Tower and north of the ravine.", "Activate its Deadsmoke and eliminate the Hunger at the site."],
    maps: ["Sombre Forest"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 1500, silver: 1, copper: 81 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/reynauld/the-stricken-craft. Objective list and story place the two actions in different order. No mandatory sequence or kill total asserted; use the on-site device rather than add a stockpile requirement." },
  { id: "et-tu-brute", name: "Et Tu, Brute?", questGiver: "Reynauld", category: "weekly",
    prerequisiteIds: ["call-to-the-fallen"],
    objectives: ["Collect 20 Brute Foot trophies."],
    requiredItems: [req("brute-foot", 20)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/reynauld/et-tu-brute. Current community-listed objective; not independently completed in EA." },
  { id: "brass-above", name: "Brass Above", questGiver: "Reynauld", category: "weekly",
    prerequisiteIds: ["call-to-the-fallen"],
    objectives: ["Deliver 30 Exotic Ammunition."],
    requiredItems: [req("exotic-ammunition", 30)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/reynauld/brass-above. Current community-listed objective; not independently completed in EA." },
  { id: "tending-the-fleet", name: "Tending the Fleet", questGiver: "Reynauld", category: "weekly",
    prerequisiteIds: ["call-to-the-fallen"],
    objectives: ["Gather the six dirigible maintenance materials."],
    requiredItems: [req("fine-file", 1), req("iron-holdfast", 2), req("tanned-hide", 5), req("intact-leather-gasket", 1), req("pitch", 5), req("spindle-pulley", 2)], itemRequirementsComplete: true,
    rewards: { reputation: 2000, silver: 8, copper: 74 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/reynauld/tending-the-fleet. MetaForge objective list agrees: https://metaforge.app/hunger/quests/tending-the-fleet. Objective text says Leather Gasket; the linked item is Intact Leather Gasket. Use that stable item label." },
  { id: "clearing-the-ravine", name: "Clearing the Ravine", questGiver: "Reynauld", category: "weekly",
    prerequisiteIds: ["call-to-the-fallen"],
    objectives: ["Search the ravine for the Brute and kill it."],
    maps: ["Sombre Forest"],
    requiredItems: [], itemRequirementsComplete: true,
    rewards: { reputation: 2000, silver: 10, copper: 32 },
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/reynauld/clearing-the-ravine. One of several possible locations; no exact spawn point guaranteed." },
  { id: "slay-pitchskin", name: "Slay Pitchskin", questGiver: "Reynauld", category: "monthly",
    prerequisiteIds: ["call-to-the-fallen"],
    objectives: ["Hunt Pitchskin and bring back one Pitchskin Foot."],
    requiredItems: [req("pitchskin-foot", 1)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/reynauld/slay-pitchskin. Current community-listed objective; not independently completed in EA." },
  { id: "the-pale-hunt", name: "The Pale Hunt", questGiver: "Reynauld", category: "monthly",
    prerequisiteIds: ["call-to-the-fallen"],
    objectives: ["Hunt the Pale Lady and bring back one Pale Lady Eye."],
    requiredItems: [req("pale-lady-eye", 1)], itemRequirementsComplete: true,
    status: "reported",
    reviewNote: "EA 1.0 / 51611 Companion: https://hunger-companion.com/quests/reynauld/the-pale-hunt. Current community-listed objective; not independently completed in EA." },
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
