// Lost Bitcoin — all 44 Steam achievements from the uploaded Achievements(3).txt snapshot.
// Original snapshot capture time not independently established; not live completion rates.
// Official IDs, names, conditions and rates preserved verbatim.
// Category, timing, risk and section links below are editorial checklist groupings.
// Local section IDs are reserved for the later achievements.mdx; no new routes.
import type { ChecklistItem } from "@/data/checklists/types";

type RawAchievement = readonly [id: string, name: string, requirement: string, steamRate: string, category: string, timing: string, risk: "Low" | "Medium" | "High", detailHref: string];
const rawAchievements: readonly RawAchievement[] = [
  ["first_burn", "First Embers", "Burned your first piece in the furnace.", "94.5%", "Furnace & Economy", "Early game", "Low", "#furnace-economy"],
  ["earn_1000", "First Thousand", "Earned 1,000.00 coins.", "94.2%", "Furnace & Economy", "Early game", "Low", "#furnace-economy"],
  ["gold_rush", "Gold Rush", "Burned a golden piece in the furnace.", "92.8%", "Furnace & Economy", "Early game", "Low", "#furnace-economy"],
  ["burn_1000", "Scrap Dealer", "Burned 1,000 pieces in the furnace.", "90.6%", "Furnace & Economy", "Early game", "Low", "#furnace-economy"],
  ["cracked", "Cracked", "Cracked an encrypted USB stick at the computer.", "84.5%", "USB & Treasure", "During progression", "Low", "#usb-treasure"],
  ["sticks_25", "Data Dealer", "Read 25 USB sticks at the computer.", "83.2%", "USB & Treasure", "During progression", "Low", "#usb-treasure"],
  ["burn_10000", "Scrap King", "Burned 10,000 pieces in the furnace.", "77.8%", "Furnace & Economy", "During progression", "Low", "#furnace-economy"],
  ["layer_3", "Digging Deeper", "Reached the third layer of the heap.", "76.3%", "Exploration & Trophies", "Early game", "Low", "#exploration-trophies"],
  ["buddy_built", "Little Buddy", "Built the robot.", "75.2%", "Robot & Cat", "During progression", "Low", "#robot-cat"],
  ["full_blaze", "Full Blaze", "Burned 46 pieces in a single ember streak.", "73.3%", "Furnace & Economy", "During progression", "Low", "#furnace-economy"],
  ["first_sale", "Production Line", "Sold your first goods at the loading dock.", "69.0%", "Factory & Upgrades", "During progression", "Low", "#factory-upgrades"],
  ["lucky_hit", "Lucky Hit", "Found the lucky hit on a USB stick.", "65.3%", "USB & Treasure", "During progression", "Low", "#usb-treasure"],
  ["earn_1000000", "Millionaire", "Earned 1,000,000.00 coins in total.", "60.8%", "Furnace & Economy", "During progression", "Low", "#furnace-economy"],
  ["jackpot", "Jackpot!", "Found the golden jackpot in a crate or a safe.", "57.7%", "USB & Treasure", "During progression", "Low", "#usb-treasure"],
  ["crate_burned", "Who Needs What's Inside?", "Hidden achievement: Burned a crate without opening it.", "49.2%", "USB & Treasure", "Special challenge", "Medium", "#usb-treasure"],
  ["heap_1", "A Dent", "Burned 1% of the whole heap.", "40.6%", "Heap Cleanup", "During progression", "Low", "#heap-cleanup"],
  ["safe_cut", "No Key Needed", "Cut a safe open with the cutting torch.", "34.3%", "USB & Treasure", "During progression", "Low", "#usb-treasure"],
  ["plane_taken_apart", "Crash Pilot", "Took a light aircraft in the vehicle graveyard apart.", "31.6%", "Exploration & Trophies", "During progression", "Low", "#exploration-trophies"],
  ["layer_7", "Through the Graveyard", "Got past the vehicle graveyard down to the oil layer.", "31.3%", "Exploration & Trophies", "During progression", "Low", "#exploration-trophies"],
  ["kaboom", "Kaboom", "Blew up your first vehicle.", "30.8%", "Exploration & Trophies", "During progression", "Low", "#exploration-trophies"],
  ["wreck_ship", "Ahoy", "Set foot in the sailing ship.", "30.3%", "Exploration & Trophies", "During progression", "Low", "#exploration-trophies"],
  ["treasure_hunter", "Treasure Hunter", "Opened 100 crates.", "29.9%", "USB & Treasure", "During progression", "Low", "#usb-treasure"],
  ["better_together", "Better Together", "Played together with friends.", "28.6%", "Special Challenges", "Special challenge", "Medium", "#special-challenges"],
  ["bottom", "Rock Bottom", "Stood on the floor of the heap, 98 m down.", "26.6%", "Exploration & Trophies", "Late game", "Medium", "#exploration-trophies"],
  ["little_bots", "Little Bots", "Sold your first Mini-Bot in the factory.", "20.8%", "Factory & Upgrades", "During progression", "Low", "#factory-upgrades"],
  ["robot_part_burned", "Oops", "Hidden achievement: Burned a part of the robot.", "20.0%", "Robot & Cat", "Special challenge", "Medium", "#robot-cat"],
  ["the_maw", "The Maw", "Built all three stages of the Maw at the tool forge.", "19.8%", "Factory & Upgrades", "Late game", "Medium", "#factory-upgrades"],
  ["heap_10", "A Tenth", "Burned 10% of the whole heap.", "18.1%", "Heap Cleanup", "During progression", "Low", "#heap-cleanup"],
  ["cat_friend", "New Friend", "The stray cat trusts you and has moved in.", "17.3%", "Robot & Cat", "During progression", "Low", "#robot-cat"],
  ["kitten", "New Arrival", "The cat brought her kitten.", "15.2%", "Robot & Cat", "During progression", "Low", "#robot-cat"],
  ["all_trophies", "Trophy Hunter", "Put all five trophies in the cabinet.", "15.0%", "Exploration & Trophies", "Late game", "Medium", "#exploration-trophies"],
  ["wreck_rocket", "Countdown", "Set foot in the rocket.", "14.8%", "Exploration & Trophies", "During progression", "Low", "#exploration-trophies"],
  ["wreck_submarine", "Dive, Dive!", "Set foot in the submarine.", "14.8%", "Exploration & Trophies", "During progression", "Low", "#exploration-trophies"],
  ["heap_50", "Half Gone", "Burned half of the whole heap.", "14.0%", "Heap Cleanup", "Late game", "Medium", "#heap-cleanup"],
  ["wreck_tank", "Tread Lightly", "Set foot in the tank.", "13.0%", "Exploration & Trophies", "During progression", "Low", "#exploration-trophies"],
  ["wreck_plane", "Crash Landing", "Set foot in the plane.", "12.4%", "Exploration & Trophies", "During progression", "Low", "#exploration-trophies"],
  ["wallet", "Wallet Found", "Read the real Bitcoin stick at the computer.", "11.1%", "USB & Treasure", "During progression", "Low", "#usb-treasure"],
  ["all_upgrades", "Bought It All", "Every upgrade in the shop at its highest level.", "8.9%", "Factory & Upgrades", "Late game", "High", "#factory-upgrades"],
  ["colossus", "Colossus", "Built the Scrap Colossus.", "7.5%", "Factory & Upgrades", "Late game", "Medium", "#factory-upgrades"],
  ["all_wrecks", "Wreck Diver", "Set foot in all five wrecks.", "7.3%", "Exploration & Trophies", "Late game", "Medium", "#exploration-trophies"],
  ["all_clean", "Spotless", "Cleared away the whole heap: not a single piece is left.", "6.1%", "Heap Cleanup", "Late game", "High", "#heap-cleanup"],
  ["fireproof", "Fireproof", "Hidden achievement: Threw a trophy into the furnace. It came back out.", "5.5%", "Exploration & Trophies", "Special challenge", "Medium", "#exploration-trophies"],
  ["no_elevator", "By Hand", "Found the Bitcoin stick without ever buying the elevator.", "0.3%", "Special Challenges", "Special challenge", "High", "#special-challenges"],
  ["burned_stick", "All for Nothing", "Hidden achievement: Burned the real Bitcoin stick.", "0.2%", "USB & Treasure", "Special challenge", "High", "#usb-treasure"],
];

export const lostBitcoinAchievementChecklistItems: ChecklistItem[] = rawAchievements.map(
  ([id, name, requirement, steamRate, category, timing, risk, detailHref]) => ({
    id, name, requirement, steamRate, category, timing, risk, detailHref,
    searchText: `${name} ${requirement} ${category} ${timing} Lost Bitcoin achievement`,
  }),
);
export const lostBitcoinAchievementCount = rawAchievements.length;
export const lostBitcoinHiddenAchievementIds = rawAchievements.filter(([, , requirement]) => requirement.startsWith("Hidden achievement:")).map(([id]) => id);
export function getLostBitcoinAchievement(id: string) { return lostBitcoinAchievementChecklistItems.find((item) => item.id === id); }
