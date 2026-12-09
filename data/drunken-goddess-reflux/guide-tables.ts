import { cards } from "./cards";
import { liquors } from "./liquors";
import { souls } from "./souls";
import { deceptions } from "./deceptions";
import type { CardLevel, SoulRecord } from "./types";

export const levelLabel = (tier: number) => tier === 4 ? "Lv.MAX" : `Lv.${tier}`;
export const cardById = (id: string) => cards.find(c => c.id === id);
export const liquorById = (id: string) => liquors.find(l => l.id === id);
export const soulById = (id: string) => souls.find(s => s.id === id);
const requireText = (l: CardLevel) => l.requirement.mode === "fixed" ? String(l.requirement.value) : l.requirement.mode === "relative" ? `Max − ${l.requirement.belowMax}*` : "Passive";
const price = (s: SoulRecord) => s.cost === 0 ? "Free" : `${s.cost} coins`;
const rowLevels = (id: string) => {
  const c = cardById(id);
  if (!c) throw new Error(`Missing card: ${id}`);
  const [Level1, Level2, Level3, Max] = c.levels.map(l => l.effect);
  return { Card: c.name, Level1, Level2, Level3, Max };
};
const levelsColumns = [
  { key: "Card", label: "Card" }, { key: "Level1", label: "Lv.1" },
  { key: "Level2", label: "Lv.2" }, { key: "Level3", label: "Lv.3" }, { key: "Max", label: "Lv.MAX" },
];
export const cardOverviewColumns = [
  { key: "Card", label: "Card" }, { key: "Effect", label: "Effect" },
  { key: "Unlock", label: "How to Obtain" },
];
export const cardOverviewRows = cards.map(c => ({
  Card: c.name, Effect: c.summary,
  Unlock: c.liquorId ? `Drink ${liquorById(c.liquorId)?.name}` : c.id === "bad-buzz" ? "Hangover" : c.id === "demons-liver" ? "Doping" : "Basic draw",
}));
export const cardRequirementColumns = levelsColumns;
export const cardRequirementRows = cards.filter(c => c.kind === "playable").map(c => {
  const [Level1, Level2, Level3, Max] = c.levels.map(requireText);
  return { Card: c.name, Level1, Level2, Level3, Max };
});
export const soulColumns = [
  { key: "Soul", label: "Soul I" }, { key: "Liquor", label: "Hell's Liquor" },
  { key: "Card", label: "Card Obtained" }, { key: "Requirement", label: "Unlock Requirement" },
];
export const soulRows = souls.filter(s => s.group === "sin" && s.rank === 1).map(s => ({
  Soul: s.name, Liquor: liquorById(s.liquorId!)!.name, Card: cardById(s.cardIds![0])!.name,
  Requirement: `${s.acquisition} ${price(s)}.`,
}));
export const soulRankColumns = [
  { key: "Rank", label: "Sin Soul Rank" }, { key: "Cost", label: "Listed Cost" }, { key: "Benefit", label: "Effect" },
];
// Each of the seven families uses this progression. Rows derive cost/rank from the same entries.
export const soulRankRows = souls.filter(s => s.family === "Greedy").map(s => ({
  Rank: ["I","II","III","IV","V"][s.rank!-1], Cost: price(s),
  Benefit: s.rank === 1 ? "Unlock the drink and its card" : s.rank === 5 ? "More likely to draw the associated drink next round" : `Unlock ${levelLabel(s.unlocksTier!)} effect`,
}));
export const growthSoulColumns = [
  { key: "Soul", label: "Soul" }, { key: "Cost", label: "Listed Cost" }, { key: "Effect", label: "Effect" }, { key: "When", label: "Where / When" },
];
const growthRows = (groups: SoulRecord["group"][]) => souls.filter(s => groups.includes(s.group)).map(s => ({ Soul: s.name, Cost: price(s), Effect: s.effect, When: s.acquisition }));
export const growthSoulRows = growthRows(["virtue", "lost", "key"]);
export const temporarySoulRows = growthRows(["temporary"]);
export const cursedSoulRows = growthRows(["cursed"]);
export const informationCardColumns = levelsColumns;
export const informationCardRows = ["check", "resetting-shot", "breakthrough"].map(rowLevels);
export const attackCardColumns = levelsColumns;
export const attackCardRows = ["demons-blessing", "bell-of-confusion", "double-fist"].map(rowLevels);
export const transformationColumns = [{ key: "Level", label: "Card Level" }, { key: "Speed", label: "Coin Flip Speed" }];
export const transformationRows = cardById("heaven-or-hell")!.levels.map(l => ({ Level: levelLabel(l.tier), Speed: `${l.flipSpeedPercent}%` }));
export const defensiveColumns = [
  { key: "Level", label: "Level" }, { key: "Current", label: "Current Reduction" }, { key: "Max", label: "Max Reduction" }, { key: "Margin", label: "Threshold Distance Gained*" },
];
export const defensiveRows = cardById("cool-off")!.levels.map(l => ({
  Level: levelLabel(l.tier), Current: String(l.currentReduction), Max: String(l.maxReduction), Margin: String(l.currentReduction! - l.maxReduction!),
}));
export const generatedCardColumns = levelsColumns;
export const generatedCardRows = ["doping", "demons-liver", "bad-buzz"].map(rowLevels);
export const kissColumns = [
  { key: "Level", label: "Level" }, { key: "Requirement", label: "Normal Threshold*" }, { key: "NextHand", label: "After Next Draw" },
];
export const kissRows = cardById("pukey-kiss")!.levels.map(l => ({
  Level: levelLabel(l.tier), Requirement: requireText(l), NextHand: l.nextHandChecks === 0 ? "Empty" : `Only ${l.nextHandChecks} Check${l.nextHandChecks === 1 ? "" : "s"}`,
}));
export const specialLiquorColumns = [
  { key: "Liquor", label: "Liquor" }, { key: "ABV", label: "Base ABV" }, { key: "Availability", label: "How It Appears" }, { key: "Card", label: "Associated Special Card" },
];
export const specialLiquorRows = liquors.map(l => ({
  Liquor: l.name, ABV: l.baseAbv === null ? "Variable" : String(l.baseAbv), Availability: l.availability, Card: l.cardId ? cardById(l.cardId)!.name : "—",
}));
export const blessingComparisonColumns = [
  { key: "Level", label: "Demon's Blessing" }, { key: "Requirement", label: "Required Intoxication" },
  { key: "ABV3", label: "Starting ABV 3" }, { key: "ABV5", label: "Starting ABV 5" }, { key: "ABV9", label: "Starting ABV 9" },
];
export const blessingComparisonRows = cardById("demons-blessing")!.levels.map(l => ({
  Level: levelLabel(l.tier), Requirement: requireText(l), ABV3: String(3*l.multiplier!), ABV5: String(5*l.multiplier!), ABV9: String(9*l.multiplier!),
}));
export const deceptionColumns = [
  { key: "Rule", label: "Femme's Deception" }, { key: "Level", label: "Story Level" }, { key: "Cost", label: "Change Cost*" },
  { key: "Effect", label: "Effect" }, { key: "Response", label: "How to Respond" },
];
export const deceptionRows = deceptions.map(r => ({
  Rule: r.name, Level: r.storyLevels.length === 5 ? "All" : r.storyLevels.join(", "), Cost: `${r.changeCost} coins`, Effect: r.effect, Response: r.response,
}));
export const soulPriorityColumns = [
  { key: "Soul", label: "Soul" }, { key: "Goal", label: "When to Prioritize It" }, { key: "Reason", label: "Why" },
];
// Strategy judgments, not game attributes. Stable references into the factual records.
const priorities: [string,string,string][] = [
  ["lost-soul-i","Low-cost broad upgrade","Strengthens three basic cards together"],
  ["greedy-soul-i","Faster victories and Overkill","Multipliers reward a strong starting glass"],
  ["wrathful-soul-i","Surviving difficult turns","Skip a dangerous personal selection"],
  ["slothful-soul-i","Two-glass finishing combinations","Improve the chance of delivering both remaining glasses"],
  ["prideful-soul-i","Manipulating drink combinations","Create a low or high ABV glass"],
  ["gluttonous-soul-i","Long matches and defensive play","Access to Demon's Liver"],
  ["lustful-soul-i","Story progression","Redirect incoming gain and pursue the Goddess Fragment"],
  ["envious-soul-i","Unhelpful hands","Replace cards before choosing a glass"],
];
export const soulPriorityRows = priorities.map(([id, Goal, Reason]) => ({ Soul: soulById(id)!.name, Goal, Reason }));
export const resourceColumns = [{ key: "Situation", label: "Situation" }, { key: "Decision", label: "Recommended Decision" }];
export const resourceRows = [
  { Situation: "Your first drink combination is dangerous", Decision: "Use a free Change before spending coins" },
  { Situation: "The next upgrade exceeds your reachable Intoxication", Decision: "Prioritize a useful maximum increase or an accessible effect" },
  { Situation: "You can win normally but Overkill is uncertain", Decision: "Take the reliable win unless the extra margin matters for your objective" },
  { Situation: "Femme changes a rule needed for your combo", Decision: "Compare the displayed Change fee against the risk of losing" },
  { Situation: "You need Lustful Soul I", Decision: `Reserve ${soulById("lustful-soul-i")!.cost} coins` },
  { Situation: "You are preparing for 99 Showdowns in Hell", Decision: "Keep coins for round skips instead of unnecessary rerolls" },
];
