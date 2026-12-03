/**
 * Dawn of War IV — scoped campaign and mission index.
 * Baseline: Advance Access, 2026-12-01.
 * Data revision: V1.3 — Ork capture and construction facts, alternate Space Marine missions (2026-12-03).
 *
 * Internal references:
 * - Supplied campaign materials and game UI.
 * - Launch reviews.
 * - All Things How campaign, faction and badge guides.
 * - GameWatcher campaign mission index.
 * - KING Art launch changelog.
 *
 * This is not a complete campaign graph.
 * IDs are local and stable.
 */

import { getDawnOfWar4BadgesByMission } from "../checklists/dawn-of-war-4/achievements";

export const dawnOfWar4MissionDataVersion =
  "advance-access-2026-12-01";

export const dawnOfWar4CampaignIds = [
  "prologue",
  "orks",
  "adeptus-mechanicus",
  "necrons",
  "space-marines",
] as const;

export type DawnOfWar4CampaignId =
  (typeof dawnOfWar4CampaignIds)[number];

export const dawnOfWar4MissionTypes = [
  "Annihilation",
  "Gauntlet",
  "Race",
  "Domination",
  "Defense",
  "Maelstrom",
] as const;

export type DawnOfWar4MissionType =
  (typeof dawnOfWar4MissionTypes)[number];

export type DawnOfWar4MissionReviewStatus =
  | "cross-checked"
  | "reported";

export type DawnOfWar4Campaign = {
  id: DawnOfWar4CampaignId;
  name: string;
  title?: string;
  recommendedOrder: number;

  /** Review tally, not the number of missions in one run. */
  reportedMissionCount: number;

  missionListComplete: boolean;
  guideHref?: string;
};

export type DawnOfWar4MissionObjective = {
  id: string;
  label: string;
  target?: number;
};

export type DawnOfWar4Mission = {
  id: string;
  name: string;
  campaignId: DawnOfWar4CampaignId;

  /** Known opening mission number only; not an unlock rule. */
  missionNumber?: number;

  missionType?: DawnOfWar4MissionType;

  /** Documented dependencies only. Omission means unknown. */
  prerequisiteIds?: readonly string[];

  /** Selected objectives, not necessarily all victory requirements. */
  knownObjectives?: readonly DawnOfWar4MissionObjective[];

  guideHref?: string;

  /** Confidence in mission identity, not every objective or route. */
  reviewStatus: DawnOfWar4MissionReviewStatus;

  /** Internal only. Never render in player-facing tables. */
  reviewNote?: string;
};

// ============================================================
// Campaigns
// ============================================================

export const dawnOfWar4Campaigns:
  readonly DawnOfWar4Campaign[] = [
  {
    id: "prologue",
    name: "Prologue",
    title: "The Shield of Humanity",
    recommendedOrder: 1,
    reportedMissionCount: 2,
    missionListComplete: true,
    guideHref: "/dawn-of-war-4/prologue",
  },
  {
    id: "orks",
    name: "Orks",
    title: "Da Biggest Boss",
    recommendedOrder: 2,
    reportedMissionCount: 21,
    missionListComplete: false,
    guideHref: "/dawn-of-war-4/ork-campaign",
  },
  {
    id: "adeptus-mechanicus",
    name: "Adeptus Mechanicus",
    recommendedOrder: 3,
    reportedMissionCount: 23,
    missionListComplete: false,
  },
  {
    id: "necrons",
    name: "Necrons",
    recommendedOrder: 4,
    reportedMissionCount: 16,
    missionListComplete: false,
  },
  {
    id: "space-marines",
    name: "Space Marines",
    title: "The Passing of Ravens",
    recommendedOrder: 5,
    reportedMissionCount: 14,
    missionListComplete: false,
    guideHref: "/dawn-of-war-4/space-marine-campaign",
  },
];

export const dawnOfWar4ReportedMissionCount =
  dawnOfWar4Campaigns.reduce(
    (total, campaign) =>
      total + campaign.reportedMissionCount,
    0,
  );

// ============================================================
// Mission replay
// ============================================================

/**
 * Launch changelog:
 * Missions become available in Play Mission when
 * they appear on the campaign Worldmap.
 */

export const dawnOfWar4MissionReplay = {
  unlockCondition: "worldmap-available",
  requiresPreviousCompletion: false,
  independentDifficulty: true,
} as const;

// ============================================================
// Objective helper
// ============================================================

const objective = (
  id: string,
  label: string,
  target?: number,
): DawnOfWar4MissionObjective => ({
  id,
  label,
  ...(target === undefined ? {} : { target }),
});

// ============================================================
// Mission entities
// ============================================================

export const dawnOfWar4Missions:
  readonly DawnOfWar4Mission[] = [

  // ==========================================================
  // Prologue — complete named list
  // ==========================================================

  {
    id: "ork-hunt",
    name: "Ork Hunt",
    campaignId: "prologue",
    missionNumber: 1,
    guideHref: "/dawn-of-war-4/prologue#ork-hunt",
    reviewStatus: "cross-checked",

    knownObjectives: [
      objective(
        "basic-training",
        "Complete basic training",
      ),
      objective(
        "purge-first-location",
        "Purge the first location",
      ),
      objective(
        "purge-second-location",
        "Purge the second location",
      ),
      objective(
        "ambush-position",
        "Move to the ambush position",
      ),
    ],

    reviewNote:
      "Supplied result UI displays Victory with Purge the second location unchecked. This does not establish whether the subobjective is intentionally optional or the results display is inaccurate.",
  },
  {
    id: "angels-of-the-emperor",
    name: "Angels of the Emperor",
    campaignId: "prologue",
    missionNumber: 2,
    missionType: "Gauntlet",
    prerequisiteIds: ["ork-hunt"],
    guideHref:
      "/dawn-of-war-4/prologue#angels-of-the-emperor",
    reviewStatus: "cross-checked",

    knownObjectives: [
      objective(
        "reach-imperial-forces",
        "Reach the Astra Militarum forces",
      ),
      objective(
        "return-to-base",
        "Fall back to base",
      ),
      objective(
        "defend-command",
        "Defend the Forward Command",
      ),
      objective(
        "repel-orks",
        "Repel the Ork attacks",
      ),
    ],

    reviewNote:
      "Dependency applies to normal campaign progression, not independent Play Mission availability.",
  },

  // ==========================================================
  // Orks — Da Biggest Boss
  // Known missions only.
  // Array order is not a complete route or dependency graph.
  // Later objectives apply to the observed Guzcutta route.
  // ==========================================================

  {
    id: "da-beastboss",
    name: "Da Beastboss",
    campaignId: "orks",
    missionNumber: 1,
    missionType: "Annihilation",
    guideHref: "/dawn-of-war-4/da-beastboss",
    reviewStatus: "cross-checked",

    knownObjectives: [
      objective(
        "build-a-base",
        "Build a base",
      ),
      objective(
        "capture-resource-points",
        "Capture four resource points",
        4,
      ),
      objective(
        "build-beast-snagga-huts",
        "Build two Beast Snagga Huts",
        2,
      ),
      objective(
        "produce-units",
        "Produce more units",
        10,
      ),
      objective(
        "build-waaagh-banners",
        "Build four Waaagh! Banners",
        4,
      ),
      objective(
        "upgrade-resource-points",
        "Upgrade four Resource Points",
        4,
      ),
      objective(
        "destroy-enemy-base",
        "Destroy the enemy base",
      ),
    ],

    reviewNote:
      "All five development targets are supported by gameplay UI. Building four Waaagh! Banners and upgrading four Resource Points are secondary objectives. Destroy the enemy base is the final primary objective.",
  },
  {
    id: "too-many-bosses",
    name: "Too Many Bosses",
    campaignId: "orks",
    missionNumber: 2,
    prerequisiteIds: ["da-beastboss"],
    guideHref:
      "/dawn-of-war-4/ork-campaign#too-many-bosses",
    reviewStatus: "cross-checked",

    knownObjectives: [
      objective(
        "investigate-crash-sites",
        "Investigate the crash sites",
        3,
      ),
      objective(
        "find-crashed-rok",
        "Find the crashed rok",
        1,
      ),
      objective(
        "kill-enemy-forces",
        "Kill the enemy forces",
      ),
    ],

    reviewNote:
      "Gameplay UI confirms three crash sites and one crashed Rok target. Crash site investigation is a secondary objective. The enemy elimination objective is reported separately.",
  },
  {
    id: "da-race",
    name: "Da Race",
    campaignId: "orks",
    missionType: "Race",
    guideHref: "/dawn-of-war-4/ork-campaign#da-race",
    reviewStatus: "cross-checked",

    knownObjectives: [
      objective(
        "win-race",
        "Destroy the base before Gorgutz",
      ),
      objective(
        "capture-strategic-location",
        "Capture the strategic location",
        1,
      ),
      objective(
        "destroy-admech-forces",
        "Destroy the Adeptus Mechanicus forces",
      ),
    ],

    reviewNote:
      "Gameplay UI confirms the Strategic Location objective and remaining enemy force counter. The observed count of 18 is not stored as a fixed target. Objectives apply to the supplied Guzcutta run; badge timers are separate.",
  },
  {
    id: "a-dreadful-union",
    name: "A Dreadful Union",
    campaignId: "orks",
    guideHref:
      "/dawn-of-war-4/ork-campaign#a-dreadful-union",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "build-scrap-eap",
        "Build a Scrap 'Eap",
        1,
      ),
      objective(
        "build-deff-dreads",
        "Build 4 Deff Dreads",
        4,
      ),
      objective(
        "capture-scrap-piles",
        "Capture scrap piles",
        2,
      ),
      objective(
        "capture-eastern-scrap-pile",
        "Capture the eastern scrap pile",
        1,
      ),
      objective(
        "capture-western-scrap-pile",
        "Capture the western scrap pile",
        1,
      ),
    ],

    reviewNote:
      "Mission name from launch campaign index. Gameplay UI confirms four Deff Dreads, one Scrap 'Eap and two scrap piles. Build Deff Dreads (1/3) is parent-objective progress, not a three-unit target. The two individual pile objectives belong to the same two-pile total. The objective list is partial.",
  },
  {
    id: "shiny-gubbinz",
    name: "Shiny Gubbinz",
    campaignId: "orks",
    missionType: "Defense",
    guideHref:
      "/dawn-of-war-4/ork-campaign#shiny-gubbinz",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "repel-enemy-attacks",
        "Repel the enemy attacks",
        3,
      ),
      objective(
        "build-mek-gunz",
        "Build Mek Gunz",
        4,
      ),
      objective(
        "kill-enemy-attackers",
        "Kill the enemy attackers",
      ),
    ],

    reviewNote:
      "Mission name from launch campaign index. Gameplay UI confirms three attacks, four Mek Gunz as a secondary objective, and a new attacker elimination objective when Mega Armour is ready.",
  },
  {
    id: "da-alpha-squig",
    name: "Da Alpha Squig",
    campaignId: "orks",
    guideHref:
      "/dawn-of-war-4/ork-campaign#da-alpha-squig",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "defeat-squigosaur",
        "Defeat the Squigosaur",
      ),
      objective(
        "destroy-beast-snagga-camps",
        "Destroy the Beast Snagga camps",
        4,
      ),
    ],

    reviewNote:
      "Mission name from launch campaign index. Gameplay UI confirms Defeat the Squigosaur as the primary objective and four Beast Snagga camps as a secondary objective. The primary objective completes with the camp counter at 3/4 in the supplied run. Dialogue confirms retreat to camps and successful taming. Four camps are not required for primary completion; exact minimum camp count, retreat and recovery thresholds, and final-fight reset rules remain unconfirmed.",
  },
  {
    id: "da-hills",
    name: "Da Hills",
    campaignId: "orks",
    guideHref:
      "/dawn-of-war-4/ork-campaign#da-hills",
    reviewStatus: "reported",
  },
  {
    id: "rainin-loot",
    name: "Rainin' Loot",
    campaignId: "orks",
    missionType: "Maelstrom",
    guideHref:
      "/dawn-of-war-4/ork-campaign#maelstrom-missions",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "collect-scrap-before-gorgutz",
        "Collect enough scrap before Gorgutz",
        4000,
      ),
    ],

    reviewNote:
      "Mission name from launch campaign index. Gameplay UI confirms the 4000 Scrap target on Guzcutta's route.",
  },
  {
    id: "huntin-humies",
    name: "Huntin’ Humies",
    campaignId: "orks",
    reviewStatus: "reported",

    reviewNote:
      "The campaign story compilation describes intercepting retreating human forces, using recovered scrap to build defenses, and obtaining scrap for the warband. Exact objective UI, mission type and availability are unconfirmed; the edited chapter sequence is not a dependency graph.",
  },
  {
    id: "gorkanauts-for-lootin",
    name: "Gorkanauts For Lootin’",
    campaignId: "orks",
    guideHref:
      "/dawn-of-war-4/ork-campaign#gorkanauts-for-lootin",
    reviewStatus: "cross-checked",

    knownObjectives: [
      objective(
        "capture-either-enemy-base",
        "Capture either enemy base",
      ),
    ],

    reviewNote:
      "Loading UI confirms the mission name. Gameplay UI confirms Capture either enemy base as a primary objective, with Beast Snagga Hut and Scrap 'Eap capture notifications and new units available. Dialogue supports receiving a completed Gorkanaut after the first base and proceeding to the other base. The Gretchin Build Menu shows Gorkanaut (Super-Heavy Walker) costing 1000 Requisition and 120 Power in this mission. Exact second objective wording, three-unit secondary target, and permanent production unlock conditions remain unconfirmed.",
  },
  {
    id: "rok-hunt",
    name: "Rok Hunt",
    campaignId: "orks",
    reviewStatus: "reported",
  },
  {
    id: "da-biggest-boss",
    name: "Da Biggest Boss",
    campaignId: "orks",
    guideHref:
      "/dawn-of-war-4/ork-campaign#final-battle",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "destroy-gorgutz-base",
        "Destroy Gorgutz' base",
      ),
    ],

    reviewNote:
      "Final Guzcutta mission name from launch campaign index. Gameplay UI confirms the base destruction objective. This name is also used for the overall Ork campaign.",
  },

  // ==========================================================
  // Adeptus Mechanicus
  // Known mission names, not a walkthrough order.
  // ==========================================================

  {
    id: "forward-base-fabrication",
    name: "Forward Base Fabrication",
    campaignId: "adeptus-mechanicus",
    reviewStatus: "reported",
  },
  {
    id: "the-signal",
    name: "The Signal",
    campaignId: "adeptus-mechanicus",
    reviewStatus: "reported",
  },
  {
    id: "lock-and-key",
    name: "Lock and Key",
    campaignId: "adeptus-mechanicus",
    reviewStatus: "reported",
  },
  {
    id: "hive-city-counterattack",
    name: "Hive City Counterattack",
    campaignId: "adeptus-mechanicus",
    reviewStatus: "reported",
  },
  {
    id: "a-capital-defence",
    name: "A Capital Defence",
    campaignId: "adeptus-mechanicus",
    reviewStatus: "reported",
  },
  {
    id: "at-the-gates",
    name: "At The Gates",
    campaignId: "adeptus-mechanicus",
    reviewStatus: "reported",
  },

  // ==========================================================
  // Necrons
  // Known mission names, not a walkthrough order.
  // ==========================================================

  {
    id: "awakening",
    name: "Awakening",
    campaignId: "necrons",
    reviewStatus: "reported",
  },
  {
    id: "reanimated",
    name: "Reanimated",
    campaignId: "necrons",
    reviewStatus: "reported",
  },
  {
    id: "transference",
    name: "Transference",
    campaignId: "necrons",
    reviewStatus: "reported",
  },
  {
    id: "light-eater",
    name: "Light Eater",
    campaignId: "necrons",
    reviewStatus: "reported",
  },
  {
    id: "shattered-memories",
    name: "Shattered Memories",
    campaignId: "necrons",
    missionType: "Domination",
    reviewStatus: "reported",

    reviewNote:
      "Named and classified in Wargamer launch review.",
  },
    // ==========================================================
  // Space Marines — The Passing of Ravens
  // Mission names from launch campaign indexes.
  // Objectives combine observed gameplay UI and reported data.
  // Array order is not a confirmed dependency graph.
  // ==========================================================

  {
    id: "hammer-assault",
    name: "Hammer Assault",
    campaignId: "space-marines",
    missionNumber: 1,
    missionType: "Gauntlet",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#hammer-assault",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "destroy-necron-base",
        "Destroy the Necron base",
      ),
    ],

    reviewNote:
      "Gameplay UI confirms Destroy the Necron base as a primary objective. Mission name and classification are supported by launch campaign indexes.",
  },
  {
    id: "beachhead",
    name: "Beachhead",
    campaignId: "space-marines",
    missionNumber: 2,
    missionType: "Annihilation",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#beachhead",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "destroy-ork-base",
        "Destroy the Ork base",
      ),
    ],

    reviewNote:
      "Gameplay UI confirms the Ork base destruction objective. Hammerfall Bunker costs 450 Requisition and 80 Power in the supplied mission UI. Some vehicle production options are restricted during this mission.",
  },
  {
    id: "iron-allies",
    name: "Iron Allies",
    campaignId: "space-marines",
    missionType: "Gauntlet",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#iron-allies",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "locate-mechanicus-forces",
        "Locate the Adeptus Mechanicus forces",
      ),
    ],

    reviewNote:
      "Gameplay UI confirms the Mechanicus location objective. Dialogue identifies Technoarcheologist Potentia-Delta-9 as requiring immediate assistance. The objective list is partial.",
  },
  {
    id: "foul-monuments",
    name: "Foul Monuments",
    campaignId: "space-marines",
    missionType: "Annihilation",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#foul-monuments",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "destroy-solar-harvester",
        "Destroy the solar harvester",
        1,
      ),
      objective(
        "build-sanctum",
        "Build a Sanctum",
        1,
      ),
      objective(
        "build-armoury",
        "Build an Armoury",
        1,
      ),
      objective(
        "destroy-necron-outposts",
        "Destroy the Necron outposts",
        3,
      ),
    ],

    reviewNote:
      "Gameplay UI confirms one solar harvester as the primary objective. Building a Sanctum, building an Armoury and destroying three Necron outposts are secondary objectives. Commander revival UI instructs the player to move infantry within range of an incapacitated commander.",
  },
  {
    id: "grand-engagement",
    name: "Grand Engagement",
    campaignId: "space-marines",
    missionType: "Annihilation",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#grand-engagement",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "destroy-necron-base",
        "Destroy the Necron base",
      ),
      objective(
        "repel-ctan-shard",
        "Repel the C'tan Shard",
      ),
    ],

    reviewNote:
      "Gameplay UI confirms Destroy the Necron base as a primary objective and Repel the C'tan Shard as a secondary objective. The time-limited Badge challenge is stored separately in achievements.ts.",
  },
  {
    id: "cold-front",
    name: "Cold Front",
    campaignId: "space-marines",
    missionType: "Maelstrom",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#cold-front",
    reviewStatus: "cross-checked",

    knownObjectives: [
      objective(
        "destroy-trans-dimensional-caches",
        "Destroy Trans-dimensional Caches before the Necrons reach their collection target",
      ),
    ],

    reviewNote:
      "Mission selection UI confirms Cold Front and Maelstrom. Gameplay tutorial and battle dialogue support the cache race and a subsequent assault on the Necron edifice. The launch guide reports a target of ten caches for each side, but the exact counts and later objective wording have not been independently checked against gameplay UI. No fixed cache target is stored.",
  },
  {
    id: "frozen-dominion",
    name: "Frozen Dominion",
    campaignId: "space-marines",
    missionType: "Domination",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#frozen-dominion",
    reviewStatus: "cross-checked",

    knownObjectives: [
      objective(
        "hold-strategic-locations",
        "Hold strategic locations to prevent solar harvester activation",
      ),
      objective(
        "destroy-solar-harvester",
        "Destroy the solar harvester",
      ),
    ],

    reviewNote:
      "Mission selection UI confirms Frozen Dominion and Domination. Gameplay UI confirms the strategic location objective and its completion. Dialogue and launch guides support the subsequent solar harvester objective. The separate Badge challenge for destroying the harvester before reinforcements arrive belongs to achievements.ts. Cold Front and Frozen Dominion were shown at the same campaign stage; strict exclusion and cross-route dependencies remain unconfirmed.",
  },
  {
    id: "encirclement",
    name: "Encirclement",
    campaignId: "space-marines",
    missionType: "Defense",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#encirclement",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "reach-astoran",
        "Reach Astoran's surrounded forces",
      ),
    ],

    reviewNote:
      "Launch campaign index identifies the relief operation involving Ezrael and Astoran. Supplied gameplay dialogue supports breaking the Ork encirclement. Exact objective wording and defense counters remain unconfirmed.",
  },
  {
    id: "tundra-raid",
    name: "Tundra Raid",
    campaignId: "space-marines",
    missionType: "Annihilation",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#tundra-raid",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "destroy-solar-harvester",
        "Destroy the solar harvester",
      ),
      objective(
        "destroy-ork-base",
        "Destroy the Ork base",
      ),
    ],

    reviewNote:
      "The supplied alternate campaign run identifies Tundra Raid at completion and supports eliminating the Ork base before attacking the Necron edifice. The objective labels and Annihilation classification come from the launch campaign guide and have not been independently checked against mission UI. The observed order is not established as mandatory. The no-additional-infantry challenge is a separate Badge condition.",
  },
  {
    id: "anomaly",
    name: "Anomaly",
    campaignId: "space-marines",
    missionType: "Gauntlet",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#anomaly",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "locate-nulpherus",
        "Locate Nulpherus-1",
      ),
    ],

    reviewNote:
      "Gameplay UI confirms Locate Nulpherus-1. Hostile Skitarii forces are encountered within the anomaly zone. The objective list is partial.",
  },
  {
    id: "march-of-sorrow",
    name: "March of Sorrow",
    campaignId: "space-marines",
    missionType: "Gauntlet",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#march-of-sorrow",
    reviewStatus: "cross-checked",

    knownObjectives: [
      objective(
        "cyrus-survival",
        "Cyrus must survive",
      ),
      objective(
        "escape-anomaly-zone",
        "Exit the anomaly zone",
        1,
      ),
      objective(
        "escape-patrolling-orks",
        "Escape the patrolling Orks",
        1,
      ),
    ],

    reviewNote:
      "Mission selection and Victory UI confirm March of Sorrow, Gauntlet, and the three primary objectives. The 100/100 survival display does not establish a fixed health requirement. Gameplay shows limited reinforcement resources and no normal build menu, with a late Ork pursuit objective. The observed route proceeds from Anomaly to March of Sorrow and then The Last Blood Raven; this is not a proven exclusive or mandatory dependency.",
  },
  {
    id: "use-your-enemies",
    name: "Use Your Enemies",
    campaignId: "space-marines",
    missionType: "Domination",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#use-your-enemies",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "destroy-solar-harvester",
        "Destroy the solar harvester",
      ),
    ],

    reviewNote:
      "Gameplay UI confirms the solar harvester destruction objective. The displayed 100/100 counter is not stored as a fixed target because its exact meaning has not been established. Listed as Mission 12 alongside Waaagh No More in GameWatcher.",
  },
  {
    id: "waaagh-no-more",
    name: "Waaagh No More",
    campaignId: "space-marines",
    reviewStatus: "reported",

    reviewNote:
      "Listed as an alternative Mission 12 entry in GameWatcher. Exact selection conditions, objectives and outcome differences remain unconfirmed.",
  },
  {
    id: "the-last-blood-raven",
    name: "The Last Blood Raven",
    campaignId: "space-marines",
    missionType: "Annihilation",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#the-last-blood-raven",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "destroy-necron-base",
        "Destroy the Necron base",
      ),
      objective(
        "destroy-destroyer-crypts",
        "Destroy Destroyer Crypts",
      ),
      objective(
        "destroy-canoptek-foundries",
        "Destroy Canoptek Foundries",
      ),
    ],

    reviewNote:
      "Objectives reported by the launch campaign guide. Supplied gameplay supports the Necron base assault, but the screenshot does not establish exact structure counts or objective classifications.",
  },
  {
    id: "the-price-of-victory",
    name: "The Price of Victory",
    campaignId: "space-marines",
    missionType: "Gauntlet",
    guideHref:
      "/dawn-of-war-4/space-marine-campaign#the-price-of-victory",
    reviewStatus: "reported",

    knownObjectives: [
      objective(
        "reach-solar-prism",
        "Reach the solar prism",
      ),
      objective(
        "conquer-strategic-location",
        "Conquer the Strategic Location",
      ),
      objective(
        "clear-area-of-enemies",
        "Clear the Area of Enemies",
      ),
      objective(
        "lion-survival",
        "Lion El'Jonson must survive",
        1,
      ),
      objective(
        "repel-void-dragon",
        "Repel the C'tan Shard of the Void Dragon",
      ),
      objective(
        "defend-solar-prism",
        "Defend the solar prism",
      ),
    ],

    reviewNote:
      "Gameplay UI confirms reaching and defending the solar prism and Lion El'Jonson's survival as primary objectives. Repelling the C'tan Shard of the Void Dragon is shown as a secondary objective. Nulpherus-1 must interface with the prism before the fourth edifice activates. The observed enemy count of 41 and remaining defense timer of 04:16 are live mission states, not fixed targets.",
  },
];

// ============================================================
// Mission count
// ============================================================

export const dawnOfWar4KnownMissionCount =
  dawnOfWar4Missions.length;

// ============================================================
// Shared entity helpers
// ============================================================

export function getDawnOfWar4Campaign(
  id: DawnOfWar4CampaignId,
) {
  return dawnOfWar4Campaigns.find(
    (campaign) => campaign.id === id,
  );
}

export function getDawnOfWar4Mission(
  id: string,
) {
  return dawnOfWar4Missions.find(
    (mission) => mission.id === id,
  );
}

export function getDawnOfWar4MissionsByCampaign(
  id: DawnOfWar4CampaignId,
) {
  return dawnOfWar4Missions.filter(
    (mission) => mission.campaignId === id,
  );
}

export function getDawnOfWar4MissionPrerequisites(
  id: string,
) {
  const ids =
    getDawnOfWar4Mission(id)?.prerequisiteIds ?? [];

  return dawnOfWar4Missions.filter(
    (mission) => ids.includes(mission.id),
  );
}

// ============================================================
// Cross-entity relationships: Missions → Badges
// ============================================================

export function getDawnOfWar4MissionBadges(
  id: string,
) {
  const mission = getDawnOfWar4Mission(id);

  return mission
    ? getDawnOfWar4BadgesByMission(mission.name)
    : [];
}

// ============================================================
// Campaign statistics
// ============================================================

export const dawnOfWar4CampaignMissionStats =
  dawnOfWar4Campaigns.map((campaign) => ({
    campaignId: campaign.id,
    name: campaign.name,

    reportedMissionCount:
      campaign.reportedMissionCount,

    knownMissionCount:
      getDawnOfWar4MissionsByCampaign(
        campaign.id,
      ).length,

    missionListComplete:
      campaign.missionListComplete,
  }));