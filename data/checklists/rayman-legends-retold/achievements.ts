// Rayman Legends Retold — Steam data, v1.0 (2026-12-07 preparation).
// Requirements and snapshot percentages come from the supplied Achievements(4).txt.
// Snapshot capture date is unknown; the achievements were added on 2026-12-03.
// No live sync or platform unlock verification. No invented risk/missability values.
// Target: @/data/checklists/rayman-legends-retold/achievements
// The real ChecklistItem definition is not supplied; integration must check it.

export interface RaymanAchievement {
  id: string;
  name: string;
  requirement: string;
  hidden: boolean;
  steamRate: string;
  category: string;
  timing: string;
  detailHref: string;
}

export const raymanLegendsRetoldAchievements: readonly RaymanAchievement[] = [
  {
    "id": "RaymanLegendsRetold_Ach_1",
    "name": "U Can't Touch This",
    "requirement": "Complete U Can't Touch This.",
    "hidden": true,
    "steamRate": "73.0%",
    "category": "Music",
    "timing": "Musical levels",
    "detailHref": "#music-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_2",
    "name": "Dynamite",
    "requirement": "Complete Dynamite",
    "hidden": true,
    "steamRate": "39.5%",
    "category": "Music",
    "timing": "Musical levels",
    "detailHref": "#music-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_3",
    "name": "Macarena",
    "requirement": "Complete Macarena.",
    "hidden": true,
    "steamRate": "24.6%",
    "category": "Music",
    "timing": "Musical levels",
    "detailHref": "#music-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_4",
    "name": "One More Time",
    "requirement": "Complete One More Time",
    "hidden": true,
    "steamRate": "17.4%",
    "category": "Music",
    "timing": "Musical levels",
    "detailHref": "#music-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_5",
    "name": "Juke Box Hero",
    "requirement": "Earn all cups and medals for ALL musical levels.",
    "hidden": false,
    "steamRate": "5.4%",
    "category": "Music",
    "timing": "Musical levels",
    "detailHref": "#music-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_6",
    "name": "You Got the Power",
    "requirement": "Unlock Fairy Radiance.",
    "hidden": true,
    "steamRate": "35.8%",
    "category": "Story & map",
    "timing": "Story and world exploration",
    "detailHref": "#story-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_7",
    "name": "All Over the Map",
    "requirement": "Unlock the entire World Map.",
    "hidden": false,
    "steamRate": "14.5%",
    "category": "Story & map",
    "timing": "Story and world exploration",
    "detailHref": "#story-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_8",
    "name": "Gatecrasher",
    "requirement": "Unlock all Teensie Gates.",
    "hidden": false,
    "steamRate": "13.3%",
    "category": "Story & map",
    "timing": "Story and world exploration",
    "detailHref": "#story-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_9",
    "name": "Spendthrift",
    "requirement": "Use the power of the Lums.",
    "hidden": false,
    "steamRate": "75.0%",
    "category": "Story & map",
    "timing": "Story and world exploration",
    "detailHref": "#story-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_10",
    "name": "Teensie Rescue Team",
    "requirement": "Rescue at least 1 Teensie in an invaded level.",
    "hidden": false,
    "steamRate": "56.6%",
    "category": "Teensies & medals",
    "timing": "Level collection",
    "detailHref": "#collection-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_11",
    "name": "Speedy Savior",
    "requirement": "Rescue 3 Teensies in an invaded level.",
    "hidden": false,
    "steamRate": "48.9%",
    "category": "Teensies & medals",
    "timing": "Level collection",
    "detailHref": "#collection-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_12",
    "name": "Reflection of Perfection",
    "requirement": "Complete a level while earning 3 Lum Medals and 3 Teensie Cups.",
    "hidden": false,
    "steamRate": "75.3%",
    "category": "Teensies & medals",
    "timing": "Level collection",
    "detailHref": "#collection-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_13",
    "name": "Guardian of Guardians",
    "requirement": "Free all Guardians of corruption.",
    "hidden": true,
    "steamRate": "10.6%",
    "category": "Story & map",
    "timing": "Story and world exploration",
    "detailHref": "#story-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_14",
    "name": "The Dread Beast",
    "requirement": "Defeat the Dread Beast!",
    "hidden": true,
    "steamRate": "8.7%",
    "category": "Story & map",
    "timing": "Story and world exploration",
    "detailHref": "#story-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_15",
    "name": "The End?",
    "requirement": "Watch the post-credit scene.",
    "hidden": true,
    "steamRate": "8.7%",
    "category": "Story & map",
    "timing": "Story and world exploration",
    "detailHref": "#story-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_16",
    "name": "A Teensie Effort",
    "requirement": "Rescue 25% of endangered Teensies.",
    "hidden": false,
    "steamRate": "34.8%",
    "category": "Teensies & medals",
    "timing": "Level collection",
    "detailHref": "#collection-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_17",
    "name": "HALF-Pint Heroism",
    "requirement": "Rescue 50% of endangered Teensies.",
    "hidden": false,
    "steamRate": "17.0%",
    "category": "Teensies & medals",
    "timing": "Level collection",
    "detailHref": "#collection-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_18",
    "name": "Teensies In Totum",
    "requirement": "Rescue 100% of endangered Teensies.",
    "hidden": false,
    "steamRate": "4.6%",
    "category": "Teensies & medals",
    "timing": "Level collection",
    "detailHref": "#collection-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_19",
    "name": "Diamond Deliverer",
    "requirement": "Earn a Diamond Cup by rescuing ALL endangered Teensies in a single realm.",
    "hidden": false,
    "steamRate": "24.7%",
    "category": "Teensies & medals",
    "timing": "Level collection",
    "detailHref": "#collection-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_20",
    "name": "Bronze Bomber",
    "requirement": "Earn Bronze Cups from EVERY level in the game.",
    "hidden": false,
    "steamRate": "4.7%",
    "category": "Teensies & medals",
    "timing": "Level collection",
    "detailHref": "#collection-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_21",
    "name": "Silver Swashbuckler",
    "requirement": "Earn Silver Cups from EVERY level in the game.",
    "hidden": false,
    "steamRate": "4.7%",
    "category": "Teensies & medals",
    "timing": "Level collection",
    "detailHref": "#collection-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_22",
    "name": "Golden Glade Trotter",
    "requirement": "Earn Gold Cups from EVERY level in the game.",
    "hidden": false,
    "steamRate": "4.6%",
    "category": "Teensies & medals",
    "timing": "Level collection",
    "detailHref": "#collection-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_23",
    "name": "Diamond in the Rough",
    "requirement": "Earn a Diamond Medal by winning ALL the Lum Medals in a single realm.",
    "hidden": false,
    "steamRate": "28.3%",
    "category": "Teensies & medals",
    "timing": "Level collection",
    "detailHref": "#collection-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_24",
    "name": "Diamond Medal Magnet",
    "requirement": "Earn a Diamond Medal from every realm in the game.",
    "hidden": false,
    "steamRate": "4.6%",
    "category": "Teensies & medals",
    "timing": "Level collection",
    "detailHref": "#collection-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_25",
    "name": "Eyes on the Sky",
    "requirement": "Use the telescope on the Tree of Tranquility.",
    "hidden": true,
    "steamRate": "53.5%",
    "category": "Story & map",
    "timing": "Story and world exploration",
    "detailHref": "#story-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_26",
    "name": "Fast & Ferocious",
    "requirement": "Complete \"Imagine More Dragons\".",
    "hidden": false,
    "steamRate": "60.3%",
    "category": "Dragon rides",
    "timing": "Dragon rides",
    "detailHref": "#dragon-ride-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_27",
    "name": "Bumper Dragons",
    "requirement": "Steal 5 Teensies by bumping into another dragon.",
    "hidden": true,
    "steamRate": "11.0%",
    "category": "Dragon rides",
    "timing": "Dragon rides",
    "detailHref": "#dragon-ride-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_28",
    "name": "One is Not Enough",
    "requirement": "Execute 20 barrel rolls with the dragon during a single level.",
    "hidden": true,
    "steamRate": "30.2%",
    "category": "Dragon rides",
    "timing": "Dragon rides",
    "detailHref": "#dragon-ride-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_29",
    "name": "No Teensy Left Behind",
    "requirement": "Complete a dragon ride without losing any Teensies.",
    "hidden": false,
    "steamRate": "35.6%",
    "category": "Dragon rides",
    "timing": "Dragon rides",
    "detailHref": "#dragon-ride-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_30",
    "name": "Kung Footie Rookie",
    "requirement": "Win a Kung Foot match.",
    "hidden": false,
    "steamRate": "12.3%",
    "category": "Challenges & customization",
    "timing": "Kung Foot / Cave of Trials",
    "detailHref": "#challenge-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_31",
    "name": "Early Goal",
    "requirement": "Score a goal within the first 5 seconds of a Kung Foot match.",
    "hidden": true,
    "steamRate": "3.2%",
    "category": "Challenges & customization",
    "timing": "Kung Foot / Cave of Trials",
    "detailHref": "#challenge-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_32",
    "name": "Rise to the Challenge",
    "requirement": "Complete every type of challenge at least once.",
    "hidden": false,
    "steamRate": "5.1%",
    "category": "Challenges & customization",
    "timing": "Kung Foot / Cave of Trials",
    "detailHref": "#challenge-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_33",
    "name": "Hats Off To You",
    "requirement": "Win a Hat in the Challenges.",
    "hidden": false,
    "steamRate": "10.8%",
    "category": "Challenges & customization",
    "timing": "Kung Foot / Cave of Trials",
    "detailHref": "#challenge-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_34",
    "name": "Wild Card",
    "requirement": "Customize your Player Card.",
    "hidden": false,
    "steamRate": "13.2%",
    "category": "Challenges & customization",
    "timing": "Kung Foot / Cave of Trials",
    "detailHref": "#challenge-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_35",
    "name": "Cave of Smiles",
    "requirement": "Level up within the Cave of Trials.",
    "hidden": false,
    "steamRate": "10.8%",
    "category": "Challenges & customization",
    "timing": "Kung Foot / Cave of Trials",
    "detailHref": "#challenge-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_36",
    "name": "Treasure Hunt",
    "requirement": "Open ALL hidden chests in the game.",
    "hidden": false,
    "steamRate": "7.2%",
    "category": "Chests & costumes",
    "timing": "World exploration and costumes",
    "detailHref": "#chest-costume-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_37",
    "name": "Trendsetter",
    "requirement": "Dress each Hero in a new costume.",
    "hidden": false,
    "steamRate": "17.4%",
    "category": "Chests & costumes",
    "timing": "World exploration and costumes",
    "detailHref": "#chest-costume-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_38",
    "name": "Be a Pest",
    "requirement": "Demand attention at Monsieur Victor Velour's Boutique Magique.",
    "hidden": false,
    "steamRate": "10.3%",
    "category": "Chests & costumes",
    "timing": "World exploration and costumes",
    "detailHref": "#chest-costume-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_39",
    "name": "Not For the Faint of Heart",
    "requirement": "Complete any level with a Heart equipped.",
    "hidden": false,
    "steamRate": "85.1%",
    "category": "Special actions",
    "timing": "Specific actions",
    "detailHref": "#special-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_40",
    "name": "Fairie Fatalities",
    "requirement": "Use the Fairy Blessing to vanquish 5 enemies within a single level.",
    "hidden": false,
    "steamRate": "13.2%",
    "category": "Special actions",
    "timing": "Specific actions",
    "detailHref": "#special-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_41",
    "name": "Punchball",
    "requirement": "Hit the same corrupted enemy 10 times.",
    "hidden": false,
    "steamRate": "6.2%",
    "category": "Special actions",
    "timing": "Specific actions",
    "detailHref": "#special-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_42",
    "name": "Bramble Beacon",
    "requirement": "Repel A LOT of corrupted Darkroots within a level using the Fairy Radiance.",
    "hidden": false,
    "steamRate": "27.1%",
    "category": "Special actions",
    "timing": "Specific actions",
    "detailHref": "#special-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_43",
    "name": "Gentle Breeze",
    "requirement": "Glide through an air current as Rayomz.",
    "hidden": true,
    "steamRate": "3.5%",
    "category": "Special actions",
    "timing": "Specific actions",
    "detailHref": "#special-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_44",
    "name": "Git Gud Tomorrow",
    "requirement": "Quit a level immediately after dying.",
    "hidden": true,
    "steamRate": "22.8%",
    "category": "Special actions",
    "timing": "Specific actions",
    "detailHref": "#special-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_45",
    "name": "Leap of Faith",
    "requirement": "Crush Attack from an extremely high place.",
    "hidden": true,
    "steamRate": "19.5%",
    "category": "Special actions",
    "timing": "Specific actions",
    "detailHref": "#special-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_46",
    "name": "Fistnado",
    "requirement": "Punch while running to reach top speed.",
    "hidden": false,
    "steamRate": "87.2%",
    "category": "Special actions",
    "timing": "Specific actions",
    "detailHref": "#special-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_47",
    "name": "Slippery Customer",
    "requirement": "Execute a record-breaking slide.",
    "hidden": true,
    "steamRate": "3.3%",
    "category": "Special actions",
    "timing": "Specific actions",
    "detailHref": "#special-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_48",
    "name": "Latent Hostility",
    "requirement": "Hit a pal.",
    "hidden": true,
    "steamRate": "29.3%",
    "category": "Special actions",
    "timing": "Specific actions",
    "detailHref": "#special-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_49",
    "name": "Sugar Rush",
    "requirement": "Have Murphy eat A LOT of cake.",
    "hidden": true,
    "steamRate": "24.5%",
    "category": "Special actions",
    "timing": "Specific actions",
    "detailHref": "#special-achievements"
  },
  {
    "id": "RaymanLegendsRetold_Ach_50",
    "name": "Reverse Veganism",
    "requirement": "Get eaten by a Carnivorous Liana.",
    "hidden": true,
    "steamRate": "34.4%",
    "category": "Special actions",
    "timing": "Specific actions",
    "detailHref": "#special-achievements"
  }
];

// Shape based on the existing ProgressChecklist example; not a verified ChecklistItem contract.
// Keep the stable Steam ID. Do not add an unsupported risk label to satisfy a type.
export const raymanLegendsRetoldAchievementChecklistItems =
  raymanLegendsRetoldAchievements.map((item) => ({
    ...item,
    searchText: `${item.name} ${item.requirement} ${item.category} ${item.timing} ${item.hidden ? "hidden achievement" : ""} Rayman Legends Retold`,
  }));

export const RAYMAN_ACHIEVEMENT_STORAGE_KEY = "rayman-legends-retold-achievements-guide";
export const RAYMAN_TREASURE_HUNT_ACHIEVEMENT_ID = "RaymanLegendsRetold_Ach_36";
