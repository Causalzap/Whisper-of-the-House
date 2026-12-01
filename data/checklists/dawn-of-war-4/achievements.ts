/**
 * Dawn of War IV — shared in-game Badge data.
 * Baseline: Commander Edition Advance Access, 2026-12-01.
 *
 * These are in-game Badges, not a Steam achievement schema.
 * IDs are local stable identifiers.
 *
 * Internal references:
 * - All Things How Badge catalogue, 2026-12-01.
 * - Supplied Ork Hunt results screenshot.
 * - Supplied Last Stand gameplay notes.
 *
 * Reported targets remain provisional.
 * Review fields must not be rendered in player-facing content.
 */

export const dawnOfWar4BadgeDataVersion =
  "advance-access-2026-12-01";

export const dawnOfWar4BadgeCategories = [
  "General",
  "Space Marines",
  "Orks",
  "Adeptus Mechanicus",
  "Necrons",
] as const;

export type DawnOfWar4BadgeCategory =
  (typeof dawnOfWar4BadgeCategories)[number];

export type DawnOfWar4BadgeMode =
  | "campaign"
  | "last-stand"
  | "skirmish"
  | "skirmish-multiplayer"
  | "painter"
  | "unspecified";

export type DawnOfWar4BadgeReviewStatus =
  | "reported"
  | "partially-confirmed"
  | "needs-review";

export type DawnOfWar4BadgeGoal =
  | {
      kind: "completion";
    }
  | {
      kind: "thresholds";
      comparison: "at-least" | "at-most";
      values: readonly number[];
      unit: string;
    }
  | {
      kind: "pending";
    };

export type DawnOfWar4BadgeReview = {
  status: DawnOfWar4BadgeReviewStatus;
  note: string;
};

export type DawnOfWar4Badge = {
  id: string;
  name: string;
  category: DawnOfWar4BadgeCategory;
  requirement: string;
  mode: DawnOfWar4BadgeMode;
  goal: DawnOfWar4BadgeGoal;
  missionName?: string;
  detailHref: string;
  searchText: string;

  /** Internal data quality fields. */
  reviewStatus: DawnOfWar4BadgeReviewStatus;
  reviewNote?: string;
};

type RawBadge = readonly [
  id: string,
  name: string,
  requirement: string,
  mode: DawnOfWar4BadgeMode,
  goal: DawnOfWar4BadgeGoal,
  missionName?: string,
  review?: DawnOfWar4BadgeReview,
];

const once: DawnOfWar4BadgeGoal = {
  kind: "completion",
};

const pending: DawnOfWar4BadgeGoal = {
  kind: "pending",
};

const tiers = (
  unit: string,
  ...values: number[]
): DawnOfWar4BadgeGoal => ({
  kind: "thresholds",
  comparison: "at-least",
  values,
  unit,
});

const limits = (
  unit: string,
  ...values: number[]
): DawnOfWar4BadgeGoal => ({
  kind: "thresholds",
  comparison: "at-most",
  values,
  unit,
});

const review = (
  note: string,
): DawnOfWar4BadgeReview => ({
  status: "needs-review",
  note,
});

const partial = (
  note: string,
): DawnOfWar4BadgeReview => ({
  status: "partially-confirmed",
  note,
});

// ============================================================
// General — 27 Badges
// ============================================================

const general: readonly RawBadge[] = [
  [
    "return-to-kronus",
    "Return To Kronus",
    "Launch the game for the first time.",
    "unspecified",
    once,
  ],
  [
    "a-new-war-beckons",
    "A New War Beckons",
    "Complete the Prologue.",
    "campaign",
    once,
  ],
  [
    "war-is-eternal",
    "War Is Eternal",
    "Finish every main campaign.",
    "campaign",
    once,
  ],
  [
    "a-personal-touch",
    "A Personal Touch",
    "Create a custom Painter scheme.",
    "painter",
    once,
  ],
  [
    "foe-slayer",
    "Foe Slayer",
    "Accumulate enemy unit kills.",
    "unspecified",
    tiers("kills", 350, 700, 1500, 3500),
    undefined,
    partial(
      "350 mentioned in supplied Last Stand notes at 01:52:56; later tiers not independently checked.",
    ),
  ],
  [
    "muster-the-army",
    "Muster The Army",
    "Produce units.",
    "unspecified",
    tiers("units", 400, 850, 2000, 5000),
  ],
  [
    "power-overwhelming",
    "Power Overwhelming",
    "Accumulate Power.",
    "unspecified",
    tiers("Power", 1000, 10000, 100000, 1000000),
    undefined,
    partial(
      "Ork Hunt result UI confirms a 100000 target; other thresholds remain reported.",
    ),
  ],
  [
    "the-means-of-war",
    "The Means Of War",
    "Accumulate Requisition.",
    "unspecified",
    pending,
    undefined,
    review(
      "Reported targets: 62500, 125000, 250000, 625000. Supplied Ork Hunt results UI also shows 1000000. Full tier sequence unresolved.",
    ),
  ],
  [
    "every-strength-leveraged",
    "Every Strength Leveraged",
    "Spend Command Points.",
    "unspecified",
    tiers("Command Points", 100, 200, 400, 1000),
    undefined,
    partial(
      "100 mentioned in supplied Last Stand notes at 01:52:56; later tiers remain reported.",
    ),
  ],
  [
    "no-expense-spared",
    "No Expense Spared",
    "Spend Requisition within one match.",
    "skirmish-multiplayer",
    pending,
    undefined,
    review(
      "Ork Hunt result UI: description 50000; progress denominator 25000. Verify actual unlock threshold.",
    ),
  ],
  [
    "praise-the-motive-force",
    "Praise The Motive Force",
    "Spend Power within one match.",
    "skirmish-multiplayer",
    pending,
    undefined,
    review(
      "Ork Hunt result UI: description 5000; progress denominator 10000. Verify actual unlock threshold.",
    ),
  ],
  [
    "there-is-only-war",
    "There Is Only War",
    "Win matches.",
    "skirmish-multiplayer",
    tiers("wins", 10, 25, 50, 150),
  ],
  [
    "a-decisive-victory",
    "A Decisive Victory",
    "Win matches in less than 10 minutes each.",
    "skirmish-multiplayer",
    tiers("wins", 5, 10, 15, 30),
  ],
  [
    "lightning-assault",
    "Lightning Assault",
    "Win a match in less than five minutes.",
    "skirmish-multiplayer",
    once,
  ],
  [
    "abominable-intelligence",
    "Abominable Intelligence",
    "Win a 1v1 against the highest-difficulty AI.",
    "skirmish",
    once,
  ],
  [
    "know-no-fear",
    "Know No Fear",
    "Win despite the defeat of at least one ally.",
    "skirmish-multiplayer",
    once,
  ],
  [
    "we-shall-never-relent",
    "We Shall Never Relent",
    "Win with fewer players on your team than on the opposing team.",
    "skirmish",
    once,
  ],
  [
    "vanguard-detachment",
    "Vanguard Detachment",
    "Win using your Commander and no more than three units of one unit type.",
    "skirmish-multiplayer",
    once,
  ],
  [
    "armed-and-armoured",
    "Armed And Armoured",
    "Maximize a Commander's level or unlock their entire equipment selection.",
    "last-stand",
    once,
  ],
  [
    "expanded-strike-force",
    "Expanded Strike Force",
    "Spend Deployment Points.",
    "last-stand",
    tiers("Deployment Points", 50, 150, 250, 500),
  ],
  [
    "hard-won-vitality",
    "Hard-Won Vitality",
    "Collect Medicae Supplies.",
    "last-stand",
    tiers("pickups", 20, 45, 60, 75),
  ],
  [
    "no-mercy-no-respite",
    "No Mercy, No Respite",
    "Accumulate survived waves.",
    "last-stand",
    tiers("waves", 50, 150, 300, 500),
  ],
  [
    "heroic-resilience",
    "Heroic Resilience",
    "Survive waves with no Commander incapacitations.",
    "last-stand",
    tiers("waves", 8, 12, 16, 20),
  ],
  [
    "ruthless-efficiency",
    "Ruthless Efficiency",
    "Survive waves with a score multiplier of at least 20.",
    "last-stand",
    tiers("waves", 10, 30, 80, 125),
  ],
  [
    "capture-and-control",
    "Capture And Control",
    "Capture all Strategic Locations in Wave 1; win while retaining them.",
    "last-stand",
    once,
  ],
  [
    "foul-reflections",
    "Foul Reflections",
    "Defeat the doppelganger of every Commander.",
    "last-stand",
    once,
  ],
  [
    "survivalist",
    "Survivalist",
    "Win Last Stand challenges with Commanders.",
    "last-stand",
    pending,
    undefined,
    review(
      "Reported tiers: 1, 2, 3, 4 Commanders in total. Confirm whether distinct Commander wins are counted; do not interpret as simultaneous team size.",
    ),
  ],
];

// ============================================================
// Space Marines — 13 Badges
// ============================================================

const spaceMarines: readonly RawBadge[] = [
  [
    "victory-at-all-cost",
    "Victory At All Cost",
    "Complete the Space Marine campaign.",
    "campaign",
    once,
  ],
  [
    "courage-of-the-emperor",
    "Courage Of The Emperor",
    "Destroy the Solar Harvester ahead of reinforcement arrival.",
    "campaign",
    once,
    "Frozen Dominion",
  ],
  [
    "mechanized-assault",
    "Mechanized Assault",
    "Complete the mission without producing further infantry.",
    "campaign",
    once,
    "Tundra Raid",
  ],
  [
    "vile-constructs-laid-low",
    "Vile Constructs Laid Low",
    "Finish the mission with at least five Canoptek Doomstalkers destroyed.",
    "campaign",
    once,
    "Cold Front",
  ],
  [
    "no-threat-too-great",
    "No Threat Too Great",
    "Defeat the C’tan Shard of the Void Dragon within the mission time limit.",
    "campaign",
    pending,
    "Grand Engagement",
    review(
      "Conflicting public results: 25/20/15/10-minute tiers versus a single 1-minute goal. Verify in-game.",
    ),
  ],
  [
    "airborne-insertion",
    "Airborne Insertion",
    "Deploy units through a Thunderhawk Relay.",
    "unspecified",
    tiers("units", 30, 75, 100, 150),
  ],
  [
    "deep-strike",
    "Deep Strike",
    "Deploy Drop Pods.",
    "unspecified",
    tiers("Drop Pods", 30, 75, 100, 150),
  ],
  [
    "deadly-precision",
    "Deadly Precision",
    "Defeat enemies with the Captain's Special Issue Ammunition.",
    "unspecified",
    tiers("kills", 25, 50, 100, 250),
  ],
  [
    "between-hammer-and-anvil",
    "Between Hammer And Anvil",
    "Destroy a unit during Hammerfall Bunker deployment.",
    "unspecified",
    once,
  ],
  [
    "death-from-above",
    "Death From Above",
    "Destroy a unit during Drop Pod deployment.",
    "unspecified",
    once,
  ],
  [
    "clash-of-titans",
    "Clash Of Titans",
    "Use a Redemptor Dreadnought to destroy a Deff Dread.",
    "unspecified",
    once,
  ],
  [
    "no-ground-yielded",
    "No Ground Yielded",
    "Win as Space Marines without using Retreat.",
    "skirmish-multiplayer",
    once,
  ],
  [
    "sufficient-strength",
    "Sufficient Strength",
    "Win as Space Marines with no production structure upgrades.",
    "skirmish-multiplayer",
    once,
  ],
];

// ============================================================
// Orks — 13 Badges
// ============================================================

const orks: readonly RawBadge[] = [
  [
    "da-new-boss-is-ere",
    "Da New Boss Is ‘Ere!",
    "Complete the Ork campaign.",
    "campaign",
    once,
  ],
  [
    "show-em-what-real-orks-can-do",
    "Show ‘Em What Real Orks Can Do!",
    "Finish the mission without losing a unit.",
    "campaign",
    once,
    "Too Many Bosses",
  ],
  [
    "speed-kultist",
    "Speed Kultist",
    "Complete the mission within the required time.",
    "campaign",
    pending,
    "Da Race",
    review(
      "Conflicting public results: 30/25/20/15-minute tiers versus a single 1-minute goal. Verify in-game.",
    ),
  ],
  [
    "told-ya-dey-was-rubbish",
    "Told Ya Dey Was Rubbish!",
    "Defeat the enemy patrol before reaching the second Rok.",
    "campaign",
    once,
    "Rok Hunt",
  ],
  [
    "where-dya-fink-yer-goin",
    "Where D’ya Fink Yer Goin’?",
    "Finish without allowing Astra Militarum units to escape.",
    "campaign",
    once,
    "Huntin’ Humies",
  ],
  [
    "da-biggest-waaagh",
    "Da Biggest Waaagh!",
    "Reach maximum Waaagh! strength.",
    "unspecified",
    tiers("times", 8, 15, 20, 25),
  ],
  [
    "muscle-and-mayhem",
    "Muscle And Mayhem",
    "Activate Waaagh! five times in one match.",
    "skirmish-multiplayer",
    once,
  ],
  [
    "all-mobbed-up",
    "All Mobbed Up!",
    "Maximize the squad size of Slugga, Shoota or Beast Snagga Boyz.",
    "unspecified",
    once,
  ],
  [
    "armed-to-da-teef",
    "Armed To Da Teef",
    "Inflict damage using Ork buildings.",
    "unspecified",
    tiers("damage", 30000, 60000, 80000, 125000),
  ],
  [
    "da-ead-unter",
    "Da ‘Ead ‘Unter",
    "Accumulate damage from Warboss abilities.",
    "unspecified",
    tiers("damage", 1250, 2500, 3750, 7500),
    undefined,
    partial(
      "7500 mentioned in supplied Last Stand notes at 03:17:29; other targets remain reported.",
    ),
  ],
  [
    "a-lesson-in-humility",
    "A Lesson In Humility",
    "Down an opposing Commander using Gretchin.",
    "unspecified",
    once,
  ],
  [
    "crash-fasta",
    "Crash Fasta!",
    "Kill four enemy units with a single Rok Drop.",
    "unspecified",
    once,
  ],
  [
    "da-bigga-stompa",
    "Da Bigga Stompa",
    "Destroy an opposing Gorkanaut using a Gorkanaut.",
    "unspecified",
    once,
  ],
];

// ============================================================
// Adeptus Mechanicus — 12 Badges
// ============================================================

const adeptusMechanicus: readonly RawBadge[] = [
  [
    "unearthed-and-unleashed",
    "Unearthed And Unleashed",
    "Complete the Adeptus Mechanicus campaign.",
    "campaign",
    once,
  ],
  [
    "combat-resource-optimisation",
    "Combat Resource Optimisation",
    "Complete the mission with zero unit losses.",
    "campaign",
    once,
    "Forward Base Fabrication",
  ],
  [
    "expert-explorator-cohort",
    "Expert Explorator Cohort",
    "Complete the mission with zero unit losses.",
    "campaign",
    once,
    "The Signal",
  ],
  [
    "no-failure-accepted",
    "No Failure Accepted",
    "Complete the mission without relinquishing a captured Strategic Location.",
    "campaign",
    once,
    "Lock and Key",
  ],
  [
    "disdain-for-the-flesh",
    "Disdain For The Flesh",
    "Recover the unmanned Rogal Dorn tanks before aiding Astra Militarum forces.",
    "campaign",
    once,
    "Hive City Counterattack",
  ],
  [
    "all-is-one-within-the-machine",
    "All Is One Within The Machine",
    "Link all map Resource Points to the Noosphere Network.",
    "skirmish-multiplayer",
    once,
  ],
  [
    "daisy-chain",
    "Daisy Chain",
    "Link ten Cogitator Relays, with at most two connections per relay.",
    "unspecified",
    once,
  ],
  [
    "noospheric-augmentation",
    "Noospheric Augmentation",
    "Reach full Noosphere Network Strength.",
    "skirmish-multiplayer",
    tiers("times", 8, 15, 20, 25),
  ],
  [
    "battlefield-reconnaissance",
    "Battlefield Reconnaissance",
    "Activate the Technoarcheologist's Infoslave Skull.",
    "unspecified",
    tiers("uses", 15, 30, 70, 100),
  ],
  [
    "rad-saturated",
    "Rad Saturated",
    "Accumulate Rad-Bombardment damage.",
    "unspecified",
    tiers("damage", 150000, 300000, 400000, 500000),
  ],
  [
    "the-machine-protects",
    "The Machine Protects",
    "Construct Emanatus Field Generators or Void Shield Generators.",
    "unspecified",
    tiers("generators", 25, 50, 70, 100),
  ],
  [
    "prognostication-of-victory",
    "Prognostication Of Victory",
    "Destroy an enemy unit during Drop Keep deployment.",
    "unspecified",
    once,
  ],
];

// ============================================================
// Necrons — 14 Badges
// ============================================================

const necrons: readonly RawBadge[] = [
  [
    "a-world-in-darkness",
    "A World In Darkness",
    "Complete the Necron campaign.",
    "campaign",
    once,
  ],
  [
    "the-relentless-march",
    "The Relentless March",
    "Rescue the tomb complex under attack before destroying the Astra Militarum base.",
    "campaign",
    once,
    "Awakening",
  ],
  [
    "unassailable-from-the-outset",
    "Unassailable From The Outset",
    "Complete the mission without constructing more Sentry Pylons.",
    "campaign",
    once,
    "Reanimated",
  ],
  [
    "more-hindrance-than-help",
    "More Hindrance Than Help",
    "Destroy the Ork base before destroying any gates.",
    "campaign",
    once,
    "Transference",
  ],
  [
    "uncontested-property",
    "Uncontested Property",
    "Finish the mission while limiting Trans-dimensional Cache losses.",
    "campaign",
    limits("caches lost", 3, 2, 1, 0),
    "Light Eater",
  ],
  [
    "a-great-dynasty",
    "A Great Dynasty",
    "Accumulate Power Matrix expansion area.",
    "unspecified",
    tiers("m²", 1000, 5000, 50000, 100000),
  ],
  [
    "dominion-reclaimed",
    "Dominion Reclaimed",
    "Cover an entire map with the Power Matrix.",
    "unspecified",
    once,
  ],
  [
    "deathless-legions",
    "Deathless Legions",
    "Restore units through a Resurrection Gallery.",
    "unspecified",
    tiers("units", 100, 250, 400, 1000),
  ],
  [
    "terrifying-advance",
    "Terrifying Advance",
    "Teleport Necron units.",
    "unspecified",
    tiers("units", 50, 100, 150, 300),
  ],
  [
    "death-defeated",
    "Death Defeated",
    "Heal a Necron unit from 1% HP to full health.",
    "unspecified",
    once,
  ],
  [
    "ancient-grudge",
    "Ancient Grudge",
    "Destroy an enemy Monolith with the C’tan Shard of the Void Dragon.",
    "unspecified",
    once,
  ],
  [
    "ceaseless-destruction",
    "Ceaseless Destruction",
    "Kill five units in one Eternal Madness activation by a Skorpekh Lord.",
    "unspecified",
    once,
  ],
  [
    "creeping-barrage",
    "Creeping Barrage",
    "Use Sentry or Gauss Pylons to destroy an armed enemy fortification.",
    "unspecified",
    once,
  ],
  [
    "shattered-edifices",
    "Shattered Edifices",
    "Survive Wave 8 without a Convergence of Dominion completing construction.",
    "last-stand",
    once,
  ],
];

// ============================================================
// Category mapping
// ============================================================

const categoryAnchors: Record<
  DawnOfWar4BadgeCategory,
  string
> = {
  General: "#general-badges",
  "Space Marines": "#space-marine-badges",
  Orks: "#ork-badges",
  "Adeptus Mechanicus": "#adeptus-mechanicus-badges",
  Necrons: "#necron-badges",
};

const groups: Record<
  DawnOfWar4BadgeCategory,
  readonly RawBadge[]
> = {
  General: general,
  "Space Marines": spaceMarines,
  Orks: orks,
  "Adeptus Mechanicus": adeptusMechanicus,
  Necrons: necrons,
};

// ============================================================
// Shared entity collection
// ============================================================

export const dawnOfWar4Badges: readonly DawnOfWar4Badge[] =
  dawnOfWar4BadgeCategories.flatMap((category) =>
    groups[category].map(
      ([
        id,
        name,
        requirement,
        mode,
        goal,
        missionName,
        check,
      ]) => ({
        id,
        name,
        requirement,
        category,
        mode,
        goal,

        ...(missionName ? { missionName } : {}),

        detailHref: categoryAnchors[category],

        searchText: `${name} ${requirement} ${category} ${mode} ${
          missionName ?? ""
        } Dawn of War 4 badge`,

        reviewStatus: check?.status ?? "reported",

        ...(check ? { reviewNote: check.note } : {}),
      }),
    ),
  );

export const dawnOfWar4BadgeCount =
  dawnOfWar4Badges.length;

// ============================================================
// Data quality
// ============================================================

export const dawnOfWar4BadgeReviewQueue =
  dawnOfWar4Badges.filter(
    (badge) => badge.reviewStatus === "needs-review",
  );

/**
 * Candidate data with no known unresolved conflict.
 * This does not mean every entry has official verification.
 */
export const dawnOfWar4BadgeCandidates =
  dawnOfWar4Badges.filter(
    (badge) => badge.reviewStatus !== "needs-review",
  );

// ============================================================
// Shared entity helpers
// ============================================================

export function getDawnOfWar4Badge(
  id: string,
) {
  return dawnOfWar4Badges.find(
    (badge) => badge.id === id,
  );
}

export function getDawnOfWar4BadgesByCategory(
  category: DawnOfWar4BadgeCategory,
) {
  return dawnOfWar4Badges.filter(
    (badge) => badge.category === category,
  );
}

export function getDawnOfWar4BadgesByMission(
  missionName: string,
) {
  return dawnOfWar4Badges.filter(
    (badge) => badge.missionName === missionName,
  );
}

export function getDawnOfWar4BadgesByMode(
  mode: DawnOfWar4BadgeMode,
) {
  return dawnOfWar4Badges.filter(
    (badge) => badge.mode === mode,
  );
}

/**
 * Human-readable targets for data tables.
 * This helper does not calculate actual in-game progress.
 */
export function formatDawnOfWar4BadgeGoal(
  goal: DawnOfWar4BadgeGoal,
): string {
  if (goal.kind === "pending") {
    return "Not confirmed";
  }

  if (goal.kind === "completion") {
    return "Single goal";
  }

  const prefix =
    goal.comparison === "at-most" ? "At most " : "";

  return `${prefix}${goal.values
    .map((n) => n.toLocaleString("en-US"))
    .join(" / ")} ${goal.unit}`;
}