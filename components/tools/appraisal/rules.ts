export const revision = "101-Rev5";
export const names = {
  H: "Cybernetic Hand",
  R: "Ribwich",
  P: "Plasma Cartridge",
};
export type Kind = keyof typeof names;
export const H = {
  base: 100,
  floor: 50,
  material: { aluminum: 0, carbon: 50, gold: 200 },
  condition: { clean: 0, worn: -35, damaged: -85 },
  interface: { emg: 0, plus: 45, neural: 120, unspecified: -60 },
  armor: 50,
  blade: 80,
  tactical: 100,
  deluxe: 200,
};
export const R = {
  base: 150,
  fixed: 40,
  first: 80,
  edge: 50,
  premium: [1, 2, 5, 8, 21, 34],
  poor: [7, 15, 18, 26, 31],
  runs: [
    [425, 429],
    [432, 438],
  ],
  facility: 50,
  maxFactory: 35,
  deluxe: 300,
  double: 800,
};
export const P = {
  base: 300,
  floor: 90,
  wear: { none: 0, light: -45, heavy: -90 },
  grade: { standard: 0, low: -150, high: 150 },
  crack: -150,
  screws: -30,
  reinforced: 60,
  seals: {
    WLD: {
      name: "Wild’s Rides",
      bonus: 60,
      grades: ["low", "standard"],
      noWear: false,
      blocked: [],
      hint: "Low or standard grade. All conditions allowed.",
    },
    ZHS: {
      name: "ZhongHua Shipbuilding",
      bonus: 120,
      grades: ["standard"],
      noWear: true,
      blocked: ["crack", "screws"],
      hint: "Standard only. No wear, cracks or exposed screws. Reinforcement is OK.",
    },
    RNR: {
      name: "Republic Naval Requisition",
      bonus: 120,
      grades: ["standard"],
      noWear: false,
      blocked: ["crack"],
      hint: "Standard only. No cracks. Wear, screws and reinforcement are OK.",
    },
    IGN: {
      name: "Ignition Lab",
      bonus: 750,
      grades: ["high"],
      noWear: true,
      blocked: ["crack", "screws", "reinforced"],
      hint: "High grade only. No wear, cracks, exposed screws or reinforcement.",
    },
  },
} as const;
export type Draft = Partial<{
  material: keyof typeof H.material;
  condition: keyof typeof H.condition;
  interface: keyof typeof H.interface;
  armor: boolean;
  blade: boolean;
  year: number;
  month: number;
  facility: number;
  wrapper: "intact" | "torn" | "missing" | "open";
  davre: "correct" | "wrong" | "missing";
  sticker: "correct" | "wrong" | "absent";
  missingDate: boolean;
  missingFacility: boolean;
  sesame: boolean;
  extra_pickles: boolean;
  double: boolean;
  wear: keyof typeof P.wear;
  grade: keyof typeof P.grade;
  seal: keyof typeof P.seals | "none";
  crack: boolean;
  screws: boolean;
  reinforced: boolean;
}>;
export const examples: Record<Kind, Draft> = {
  H: {
    material: "carbon",
    condition: "clean",
    interface: "neural",
    armor: true,
    blade: true,
  },
  R: {
    wrapper: "intact",
    davre: "correct",
    sticker: "absent",
    month: 11,
    year: 427,
    facility: 5,
    sesame: true,
    extra_pickles: true,
    double: false,
  },
  P: {
    wear: "none",
    crack: false,
    screws: false,
    reinforced: false,
    grade: "high",
    seal: "IGN",
  },
};
export const unlockRank: Record<Kind, number> = { H: 0, R: 1, P: 2 };
export const ranks = [
  "Junior Appraiser",
  "Appraiser",
  "Senior Appraiser",
  "Master Appraiser",
] as const;
export type Settings = {
  fee: number;
  rate: number;
  basis: "value" | "estimate";
  round: "floor" | "nearest" | "ceil" | "exact";
};
export const presets: Settings[] = [
  [20, 15],
  [40, 18],
  [60, 21],
  [100, 25],
].map(([fee, rate]) => ({ fee, rate, basis: "value", round: "floor" }));
export const bands = [
  [5, "Perfect"],
  [10, "Excellent"],
  [15, "Good"],
  [25, "Mediocre"],
  [50, "Awful"],
] as const;
