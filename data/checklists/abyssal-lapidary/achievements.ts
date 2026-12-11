// Abyssal Lapidary — 31 achievements from the supplied release snapshot.
// ACH IDs must remain stable for future saved checklist progress.
// steamRate is a historical Steam percentage, not a live reading.
// No unverified missability or risk labels are assigned.
export type AbyssalLapidaryAchievement = {
  id: string;
  name: string;
  requirement: string;
  category: string;
  hidden: boolean;
  steamRate: string;
  detailHref: string;
};

export const abyssalLapidaryAchievements: AbyssalLapidaryAchievement[] = [
  {id: "ACH_LICENSE_COPPER", name: "Copper Licence", requirement: "Obtain the Copper Licence", category: "Getting Started & Licences", hidden: false, steamRate: "100.0%", detailHref: "#licences-and-first-commission"},
  {id: "ACH_FIRST_REQUEST", name: "At Your Service", requirement: "Complete your first commission.", category: "Getting Started & Licences", hidden: false, steamRate: "87.7%", detailHref: "#licences-and-first-commission"},
  {id: "ACH_LICENSE_SILVER", name: "Silver Licence", requirement: "Obtain the Silver Licence", category: "Getting Started & Licences", hidden: false, steamRate: "81.9%", detailHref: "#licences-and-first-commission"},
  {id: "ACH_LICENSE_GOLD", name: "Gold Licence", requirement: "Obtain the Gold Licence", category: "Getting Started & Licences", hidden: false, steamRate: "54.0%", detailHref: "#licences-and-first-commission"},
  {id: "ACH_LICENSE_CRYSTAL", name: "Quartz Licence", requirement: "Obtain the Quartz Licence", category: "Getting Started & Licences", hidden: false, steamRate: "37.7%", detailHref: "#licences-and-first-commission"},
  {id: "ACH_LICENSE_EMERALD", name: "Emerald Licence", requirement: "Obtain the Emerald Licence", category: "Getting Started & Licences", hidden: false, steamRate: "19.5%", detailHref: "#licences-and-first-commission"},
  {id: "ACH_LICENSE_SAPPHIRE", name: "Sapphire Licence", requirement: "Obtain the Sapphire Licence", category: "Getting Started & Licences", hidden: false, steamRate: "6.4%", detailHref: "#licences-and-first-commission"},
  {id: "ACH_LICENSE_RUBY", name: "Ruby Licence", requirement: "Obtain the Ruby Licence", category: "Getting Started & Licences", hidden: false, steamRate: "2.8%", detailHref: "#licences-and-first-commission"},
  {id: "ACH_LICENSE_DIAMOND", name: "Diamond Licence", requirement: "Obtain the Diamond Licence", category: "Getting Started & Licences", hidden: false, steamRate: "1.4%", detailHref: "#licences-and-first-commission"},
  {id: "ACH_LICENSE_MASTER", name: "Master Licence", requirement: "Obtain the Master Licence", category: "Getting Started & Licences", hidden: false, steamRate: "0.6%", detailHref: "#licences-and-first-commission"},
  {id: "ACH_MINERAL_30", name: "First Stones", requirement: "Reach 30% completion in the Mineral Codex", category: "Collection & Shopkeeping", hidden: false, steamRate: "39.3%", detailHref: "#mineral-collection"},
  {id: "ACH_WEALTH_200K", name: "A Little Put Aside", requirement: "Hold 200,000 in savings", category: "Collection & Shopkeeping", hidden: false, steamRate: "8.9%", detailHref: "#shopkeeping"},
  {id: "ACH_MINERAL_60", name: "A World in Stone", requirement: "Reach 60% completion in the Mineral Codex", category: "Collection & Shopkeeping", hidden: false, steamRate: "3.7%", detailHref: "#mineral-collection"},
  {id: "ACH_WEALTH_2M", name: "A House of Riches", requirement: "Hold 2,000,000 in savings", category: "Collection & Shopkeeping", hidden: false, steamRate: "1.9%", detailHref: "#shopkeeping"},
  {id: "ACH_RESERVE_MAX", name: "Ready for a Rainy Day", requirement: "Reach the highest Reserve Fund tier", category: "Collection & Shopkeeping", hidden: false, steamRate: "1.4%", detailHref: "#shopkeeping"},
  {id: "ACH_ATTRACTION_MAX", name: "A House Aglow", requirement: "Reach the highest Shop Allure level", category: "Collection & Shopkeeping", hidden: false, steamRate: "0.9%", detailHref: "#shopkeeping"},
  {id: "ACH_ALL_HOUSE_UPGRADES", name: "All Under One Roof", requirement: "Max out every shop upgrade.", category: "Collection & Shopkeeping", hidden: false, steamRate: "0.1%", detailHref: "#shopkeeping"},
  {id: "ACH_MINERAL_COMPLETE", name: "The Book of Stones", requirement: "Complete the Mineral Codex", category: "Collection & Shopkeeping", hidden: false, steamRate: "0.1%", detailHref: "#mineral-collection"},
  {id: "ACH_ALL_TOOLS", name: "Tools of the Trade", requirement: "Obtain every tool", category: "Collection & Shopkeeping", hidden: false, steamRate: "0.1%", detailHref: "#shopkeeping"},
  {id: "ACH_MY_PRECIOUS", name: "My Precious", requirement: "Craft a ring", category: "Crafting & Challenges", hidden: false, steamRate: "46.3%", detailHref: "#crafting-challenges"},
  {id: "ACH_BOTH_CATS", name: "Black Cat, White Cat", requirement: "Pet the cat in both states.", category: "Crafting & Challenges", hidden: false, steamRate: "22.8%", detailHref: "#crafting-challenges"},
  {id: "ACH_PURE_PHOSPHOPHYLLITE", name: "Fragile and Fair", requirement: "Extract impurity-free Phosphophyllite", category: "Crafting & Challenges", hidden: false, steamRate: "16.9%", detailHref: "#crafting-challenges"},
  {id: "ACH_PERFECT_GLASS", name: "King of Counterfeits", requirement: "Obtain a piece of glass rated Perfect or better.", category: "Crafting & Challenges", hidden: false, steamRate: "11.2%", detailHref: "#crafting-challenges"},
  {id: "ACH_DESIGN_SAVED", name: "Craft Preserved", requirement: "Save a jewellery design.", category: "Crafting & Challenges", hidden: false, steamRate: "10.4%", detailHref: "#crafting-challenges"},
  {id: "ACH_OWN_AUCTION", name: "Your Own Doing", requirement: "Buy back your own auction lot, or have it go unsold.", category: "Crafting & Challenges", hidden: false, steamRate: "5.0%", detailHref: "#auction-achievement"},
  {id: "ACH_DESIRE_RED", name: "The Red of Desire", requirement: "Identify an Exquisite mineral with the head loupe.", category: "Crafting & Challenges", hidden: false, steamRate: "4.8%", detailHref: "#crafting-challenges"},
  {id: "ACH_FULLY_REPAIRED", name: "As Good as New", requirement: "Repair a piece of ore until its Breakage reaches 0", category: "Crafting & Challenges", hidden: false, steamRate: "0.7%", detailHref: "#crafting-challenges"},
  {id: "ACH_ATLAS_VERTEBRA", name: "The First Cervical Vertebra", requirement: "Hidden achievement: Obtain the Colossal Atlas.", category: "Story", hidden: true, steamRate: "32.5%", detailHref: "#story-achievements"},
  {id: "ACH_FOR_A_KING", name: "For a King", requirement: "Hidden achievement: Complete the crown", category: "Story", hidden: true, steamRate: "0.1%", detailHref: "#story-achievements"},
  {id: "ACH_FORGET_ME_NOT", name: "Forget Me Not", requirement: "Hidden achievement: Complete Ending 2", category: "Story", hidden: true, steamRate: "0.1%", detailHref: "#story-achievements"},
  {id: "ACH_BOUNDLESS_BLACK", name: "The Boundless Black Pool", requirement: "Hidden achievement: Complete Ending 1", category: "Story", hidden: true, steamRate: "0.1%", detailHref: "#story-achievements"},
];
