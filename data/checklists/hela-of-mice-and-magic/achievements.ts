export const helaAchievementCategories = [
    {
      category: "Story & Quests",
      focus: "The Witch, villager requests and main story completion",
    },
    {
      category: "Abilities & Stamina",
      focus: "Glide, Double Jump, Plunge and full stamina upgrades",
    },
    {
      category: "Animal Friends",
      focus: "Learning to summon the Magpie, Hare and Pike",
    },
    {
      category: "Brewing & Remedies",
      focus: "Brewing, secret recipes and Remedy-powered ziplines",
    },
    {
      category: "Exploration & Challenges",
      focus: "Rituals, animal rides, movement challenges and environmental activities",
    },
  ] as const;
  
  export type HelaAchievementCategory =
    (typeof helaAchievementCategories)[number]["category"];
  
  export type HelaAchievement = {
    id: string;
    name: string;
    category: HelaAchievementCategory;
    requirement: string;
    hidden: boolean;
    timing: string;
    detailHref: string;
  };
  
  export const helaAchievements: readonly HelaAchievement[] = [
    // ============================================================
    // Story & Quests
    // ============================================================
  
    {
      id: "ACH_MEET_THE_WITCH",
      name: "Enchanté",
      category: "Story & Quests",
      requirement: "Meet the Witch in person",
      hidden: true,
      timing: "A New Familiar",
      detailHref: "#story-achievements",
    },
    {
      id: "ACH_DARKVOICE_QUEST",
      name: "Unwavering Voice",
      category: "Story & Quests",
      requirement: "Complete Dark Voice",
      hidden: true,
      timing: "Dark Voice",
      detailHref: "#story-achievements",
    },
    {
      id: "ACH_MEMORY_QUEST",
      name: "Everlasting Memories",
      category: "Story & Quests",
      requirement: "Complete Summer Memories",
      hidden: true,
      timing: "Summer Memories",
      detailHref: "#story-achievements",
    },
    {
      id: "ACH_ALMOSTLOVERS_QUEST",
      name: "Destined Lovers",
      category: "Story & Quests",
      requirement: "Complete Almost Lovers",
      hidden: true,
      timing: "Almost Lovers",
      detailHref: "#story-achievements",
    },
    {
      id: "ACH_MAIN_QUEST",
      name: "The World Is Yours",
      category: "Story & Quests",
      requirement: "Finish the main story",
      hidden: true,
      timing: "Main story completion",
      detailHref: "#story-achievements",
    },
  
    // ============================================================
    // Abilities & Stamina
    // ============================================================
  
    {
      id: "ACH_LEARN_GLIDE",
      name: "Swish!",
      category: "Abilities & Stamina",
      requirement: "Unlock the gliding ability",
      hidden: false,
      timing: "Learn to Glide",
      detailHref: "#ability-achievements",
    },
    {
      id: "ACH_LEARN_DOUBLEJUMP",
      name: "Boing!",
      category: "Abilities & Stamina",
      requirement: "Unlock the double jump ability",
      hidden: false,
      timing: "Squirrel Altar",
      detailHref: "#ability-achievements",
    },
    {
      id: "ACH_LEARN_PLUNGE",
      name: "Smash!",
      category: "Abilities & Stamina",
      requirement: "Unlock the plunging ability",
      hidden: false,
      timing: "Learn to Plunge",
      detailHref: "#ability-achievements",
    },
    {
      id: "ACH_STAMINA_UPGRADE",
      name: "Whoosh!",
      category: "Abilities & Stamina",
      requirement: "Fully upgrade stamina",
      hidden: false,
      timing: "Upgrade Stamina II",
      detailHref: "#ability-achievements",
    },
  
    // ============================================================
    // Animal Friends
    // ============================================================
  
    {
      id: "ACH_BEFRIEND_MAGPIE",
      name: "A Soaring Friendship",
      category: "Animal Friends",
      requirement: "Learn to summon the magpie",
      hidden: true,
      timing: "Befriend the Magpie",
      detailHref: "#animal-achievements",
    },
    {
      id: "ACH_BEFRIEND_HARE",
      name: "A Fast Friendship",
      category: "Animal Friends",
      requirement: "Learn to summon the hare",
      hidden: true,
      timing: "Befriend the Hare",
      detailHref: "#animal-achievements",
    },
    {
      id: "ACH_BEFRIEND_PIKE",
      name: "A Splashing Friendship",
      category: "Animal Friends",
      requirement: "Learn to summon the pike",
      hidden: true,
      timing: "Befriend the Pike",
      detailHref: "#animal-achievements",
    },
  
    // ============================================================
    // Brewing & Remedies
    // ============================================================
  
    {
      id: "ACH_MAKE_YOUR_FIRST_BREW",
      name: "Something’s Brewing",
      category: "Brewing & Remedies",
      requirement: "Complete your first brew",
      hidden: true,
      timing: "First successful brew",
      detailHref: "#brewing-achievements",
    },
    {
      id: "ACH_FAIL_BREW",
      name: "Toil And Trouble",
      category: "Brewing & Remedies",
      requirement: "Spoil a brew three times in a row",
      hidden: true,
      timing: "Brewing",
      detailHref: "#brewing-achievements",
    },
    {
      id: "ACH_HIDDEN_BREW",
      name: "Little Chef",
      category: "Brewing & Remedies",
      requirement: "Discover and successfully brew a secret recipe",
      hidden: true,
      timing: "Secret recipe discovery",
      detailHref: "#brewing-achievements",
    },
    {
      id: "ACH_TAILWIND_ZIPLINE",
      name: "Winds Of Change",
      category: "Brewing & Remedies",
      requirement: "Use the Tailwind remedy to power up a zipline",
      hidden: true,
      timing: "After obtaining Tailwind",
      detailHref: "#remedy-ziplines",
    },
    {
      id: "ACH_RECOLLECTOR_ZIPLINE",
      name: "Down a Memory Lane",
      category: "Brewing & Remedies",
      requirement: "Use the Recollector remedy to power up a zipline",
      hidden: true,
      timing: "After obtaining Recollector",
      detailHref: "#remedy-ziplines",
    },
    {
      id: "ACH_MATCHMAKER_ZIPLINE",
      name: "Love Will Find a Way",
      category: "Brewing & Remedies",
      requirement: "Use the Matchmaker remedy to power up a zipline",
      hidden: true,
      timing: "After obtaining Matchmaker",
      detailHref: "#remedy-ziplines",
    },
  
    // ============================================================
    // Exploration & Challenges
    // ============================================================
  
    {
      id: "ACH_RUNES",
      name: "Cogs Are Turning",
      category: "Exploration & Challenges",
      requirement: "Complete 10 Rituals in one session",
      hidden: false,
      timing: "Ritual challenges",
      detailHref: "#ritual-and-air-challenges",
    },
    {
      id: "ACH_FLOOR_IS_LAVA",
      name: "The Floor Is Lava",
      category: "Exploration & Challenges",
      requirement: "Stay in the air for 3 minutes",
      hidden: true,
      timing: "Airborne challenge",
      detailHref: "#ritual-and-air-challenges",
    },
    {
      id: "ACH_BOUNCER",
      name: "Time To Bounce",
      category: "Exploration & Challenges",
      requirement: "Bounce on mushrooms 20 times in a row",
      hidden: true,
      timing: "Mushroom bouncing",
      detailHref: "#ritual-and-air-challenges",
    },
    {
      id: "ACH_PLUNGER",
      name: "Slam Dunk",
      category: "Exploration & Challenges",
      requirement: "Plunge into a burrow from 2 meters up",
      hidden: false,
      timing: "After unlocking Plunge",
      detailHref: "#ritual-and-air-challenges",
    },
    {
      id: "ACH_FIRST_TRINKET",
      name: "Exploring Style",
      category: "Exploration & Challenges",
      requirement: "Find a wearable trinket while exploring",
      hidden: false,
      timing: "Exploration",
      detailHref: "#exploration-achievements",
    },
    {
      id: "ACH_SCORE_A_GOAL",
      name: "Goooooooal!",
      category: "Exploration & Challenges",
      requirement: "Score a goal",
      hidden: true,
      timing: "Football activity",
      detailHref: "#exploration-achievements",
    },
    {
      id: "ACH_TIC_TAC",
      name: "Tic-Tac-Too-Easy!",
      category: "Exploration & Challenges",
      requirement: "Finish a game of tic-tac-toe",
      hidden: false,
      timing: "Tic-tac-toe",
      detailHref: "#exploration-achievements",
    },
    {
      id: "ACH_ALTERING_DRUM",
      name: "Close But No Haake",
      category: "Exploration & Challenges",
      requirement: "Jump on the kick drum pedals a few times",
      hidden: true,
      timing: "Kick drum interaction",
      detailHref: "#exploration-achievements",
    },
    {
      id: "ACH_CART_LAUNCH",
      name: "Danger Mouse",
      category: "Exploration & Challenges",
      requirement: "Ride the boxcar down a hill and crash",
      hidden: false,
      timing: "Boxcar activity",
      detailHref: "#exploration-achievements",
    },
    {
      id: "ACH_DO_A_KICKFLIP",
      name: "Little Grommet",
      category: "Exploration & Challenges",
      requirement: "Nail the landing of a skateboard trick",
      hidden: false,
      timing: "Skateboard activity",
      detailHref: "#exploration-achievements",
    },
    {
      id: "ACH_MOOSE_RIDE",
      name: "The Great Trek",
      category: "Exploration & Challenges",
      requirement: "Complete the long loop around the world on a moose",
      hidden: false,
      timing: "Moose riding",
      detailHref: "#moose-and-mouse-achievements",
    },
    {
      id: "ACH_ARTIC_MOUSE_TRAP",
      name: "Arctic Mouse Trap",
      category: "Exploration & Challenges",
      requirement: "Close the minifridge door while another mouse is inside",
      hidden: true,
      timing: "Minifridge interaction",
      detailHref: "#moose-and-mouse-achievements",
    },
  ];
  
  export const helaAchievementCount =
    helaAchievements.length;
  
  export const helaHiddenAchievementCount =
    helaAchievements.filter(
      (achievement) => achievement.hidden,
    ).length;