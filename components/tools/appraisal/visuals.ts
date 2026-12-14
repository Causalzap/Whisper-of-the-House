import { H, R, type Kind, type Draft } from "./rules";
export type View = {
  title: string;
  topic: string;
  alt: string;
  patch: Draft | null;
  rect: [number, number, number, number];
  width: number;
  height: number;
  src: string;
};
export type Catalog = Partial<Record<Kind, View[]>>;
// Populate only after rights review. No game images cleared for A3.
type ApprovedView = View & { src: `/images/probably-stolen/${string}` };
export const approvedGallery: Partial<Record<Kind, ApprovedView[]>> = {};
export const labels = { H: "Hand", P: "Plasma", R: "Ribwich" };
export const topics: Record<Kind, string[]> = {
  H: ["Material", "Condition", "Interface", "Add-ons"],
  R: ["Packaging", "Production", "Logos"],
  P: ["Wear", "Casing", "Color", "Seals"],
};
export const cues = {
  H: [
    [
      "Materials",
      "Aluminum is pale silver. Carbon has a dark woven surface. Gold plating is yellow.",
    ],
    [
      "Control interface",
      "Check for a plus on EMG+. Only select Unspecified when you confirm the label is missing.",
    ],
    [
      `Tactical +${H.tactical}`,
      "Pristine carbon, EMG+ or neural, armored and bladed.",
    ],
    [
      `Deluxe +${H.deluxe}`,
      "Pristine gold with a neural interface. Either, both or neither add-on can be present.",
    ],
  ],
  R: [
    [
      "Packaging",
      `A torn, open or missing wrapper fixes the value at ${R.fixed}.`,
    ],
    [
      "Davre logo",
      "Both runs need the genuine logo. Check the crossed letters and colors against your manual.",
    ],
    [
      "Ribwich sticker",
      "First run has no sticker. Second run requires the genuine green sticker.",
    ],
    [
      `Deluxe +${R.deluxe}`,
      "Look for sesame seeds and extra pickles together. Check for a second meat layer separately.",
    ],
  ],
  P: [
    ["Wear", "Check the metal ends for light scratches or heavy scuffing."],
    [
      "Casing",
      "Cracks in the glass, exposed screws and reinforcement bands can appear together.",
    ],
    [
      "Plasma color",
      "Standard looks blue. High grade tends toward pink or red. Other confirmed colors are low grade. Leave uncertain shades unselected.",
    ],
    [
      "Seal",
      "Read the seal itself. A missing or mismatched seal loses only the bonus.",
    ],
  ],
};
