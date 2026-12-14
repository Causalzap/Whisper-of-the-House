import { H, R, P, bands, type Kind, type Draft, type Settings } from "./rules";
export type Line = [string, number];
export type Result = {
  total: number | null;
  // A provisional line total is useful for inspection but cannot feed settlement.
  trueValue: number | null;
  provisional: boolean;
  lines: Line[];
  pending: string[];
  issues: string[];
  notes: string[];
  bonus: string;
  hint: string;
};
const cash = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 9999999;
export function inspect(kind: Kind, d: Draft): Result {
  const lines: Line[] = [],
    pending: string[] = [],
    issues: string[] = [],
    notes: string[] = [];
  let provisional = false;
  let hint = "",
    bonus = "";
  const line = (label: string, n: number) => lines.push([label, n] as Line);
  function answer(floor: number, fixed = false): Result {
    const sub = lines.reduce((a, [, v]) => a + v, 0);
    const total = pending.length && !fixed ? null : Math.max(sub, floor);
    if (total !== null && total > sub) line("Minimum adjustment", total - sub);
    return {
      lines,
      pending: fixed ? [] : pending,
      total,
      provisional,
      trueValue: provisional ? null : total,
      issues,
      notes,
      bonus,
      hint,
    };
  }
  function modifier<T extends string>(
    key: T | undefined,
    map: Record<T, number>,
    label: string,
    labels: Record<T, string>,
  ) {
    if (key === undefined || !Object.hasOwn(map, key)) pending.push(label);
    else line(labels[key], map[key]);
  }
  const check = (v: boolean | undefined, name: string, n: number) => {
    if (typeof v !== "boolean") pending.push(name);
    else if (v) line(name, n);
  };
  if (kind === "H") {
    line("Base value", H.base);
    modifier(d.material, H.material, "Material", {
      aluminum: "Aluminum alloy",
      carbon: "Carbon composite",
      gold: "Gold plated",
    });
    modifier(d.condition, H.condition, "Condition", {
      clean: "Pristine",
      worn: "Worn",
      damaged: "Damaged",
    });
    modifier(d.interface, H.interface, "Interface", {
      emg: "EMG",
      plus: "EMG+",
      neural: "Neural interface",
      unspecified: "Unspecified",
    });
    check(d.armor, "Armored", H.armor);
    check(d.blade, "Blade", H.blade);
    if (d.condition === "clean") {
      if (
        d.material === "carbon" &&
        d.armor &&
        d.blade &&
        (d.interface === "plus" || d.interface === "neural")
      ) {
        line("Tactical set", H.tactical);
        bonus = "Tactical";
      }
      if (d.material === "gold" && d.interface === "neural") {
        line("Deluxe set", H.deluxe);
        bonus = "Deluxe";
      }
    }
    hint =
      d.material === "gold"
        ? "Deluxe needs a pristine gold hand and a neural interface. Add-ons are optional."
        : "Tactical needs pristine carbon, EMG+ or neural, armor and a blade.";
    return answer(H.floor);
  }
  if (kind === "R") {
    const { year: y, month: m, facility: f } = d;
    const run =
      y === undefined
        ? -1
        : R.runs.findIndex(([l, h]) => Number.isInteger(y) && y >= l && y <= h);
    if (!d.wrapper) pending.push("Packaging");
    else if (d.wrapper !== "intact")
      issues.push("Packaging is " + d.wrapper + ".");
    if (d.missingDate) issues.push("Production date is missing.");
    else {
      if (y === undefined || m === undefined) pending.push("Production date");
      if (y !== undefined && run === -1)
        issues.push("Year outside both production runs.");
      if (m !== undefined && (!Number.isInteger(m) || m < 1 || m > 12))
        issues.push("Invalid production month.");
    }
    if (d.missingFacility) issues.push("No facility number.");
    else if (f === undefined) pending.push("Facility");
    else if (!Number.isInteger(f) || f < 1 || f > R.maxFactory)
      issues.push(`Facility outside 01–${R.maxFactory}.`);
    if (!d.davre) pending.push("Davre logo");
    else if (d.davre !== "correct")
      issues.push("Missing or incorrect Davre logo.");
    if (!d.sticker) pending.push("Ribwich sticker");
    else if (d.sticker === "wrong") issues.push("Incorrect Ribwich sticker.");
    else if (run === 0 && d.sticker !== "absent")
      issues.push("First run must have no Ribwich sticker.");
    else if (run === 1 && d.sticker !== "correct")
      issues.push("Second run needs a genuine sticker.");
    if (run === 0 && (d.sticker === "wrong" || d.sticker === "correct"))
      notes.push(
        "Unexpected first-run sticker. Fixed price follows the manual interpretation.",
      );
    if (d.sesame === undefined || d.extra_pickles === undefined)
      pending.push("Deluxe features");
    else if (d.sesame !== d.extra_pickles) {
      issues.push("Sesame and extra pickles must appear together.");
    }
    if (issues.length) {
      line("Fixed value", R.fixed);
      return answer(R.fixed, true);
    }
    line("Base value", R.base);
    if (run === 0) line("First production run", R.first);
    if ((y === R.runs[0][0] && m === 1) || (y === R.runs[1][1] && m === 12))
      line("Historic month", R.edge);
    if (f !== undefined)
      line(
        "Facility quality",
        R.premium.includes(f)
          ? R.facility
          : R.poor.includes(f)
            ? -R.facility
            : 0,
      );
    if (d.sesame && d.extra_pickles) {
      bonus = "Deluxe";
      line("Deluxe edition", R.deluxe);
    }
    check(d.double, "Double meat patty", R.double);
    if (d.double && d.sesame && d.extra_pickles) {
      provisional = true;
      notes.push(
        "Deluxe with Double Meat Patty is unconfirmed. This estimate assumes both bonuses apply.",
      );
    }
    hint = `First run ${R.runs[0].join("–")} has no sticker. Second run ${R.runs[1].join("–")} requires one. Both need a genuine Davre logo.`;
    return answer(R.fixed);
  }
  line("Base value", P.base);
  modifier(d.wear, P.wear, "Wear", {
    none: "No wear",
    light: "Light wear",
    heavy: "Heavy wear",
  });
  check(d.crack, "Cracked", P.crack);
  check(d.screws, "Exposed screws", P.screws);
  check(d.reinforced, "Reinforced", P.reinforced);
  modifier(d.grade, P.grade, "Plasma grade", {
    low: "Low grade",
    standard: "Standard",
    high: "High grade",
  });
  if (!d.seal || (d.seal !== "none" && !Object.hasOwn(P.seals, d.seal)))
    pending.push("Manufacturer seal");
  else if (d.seal === "none")
    hint = "No matching seal. Only the manufacturer bonus is lost.";
  else {
    const rule = P.seals[d.seal],
      defects = {
        crack: "cracks",
        screws: "exposed screws",
        reinforced: "reinforcement",
      };
    const reasons: string[] = [];
    if (d.grade && !(rule.grades as readonly string[]).includes(d.grade))
      reasons.push("wrong grade");
    if (rule.noWear && d.wear && d.wear !== "none") reasons.push("wear");
    for (const key of rule.blocked) if (d[key]) reasons.push(defects[key]);
    hint = rule.hint;
    if (reasons.length)
      hint =
        "No " + d.seal + " bonus due to " + reasons.join(", ") + ". " + hint;
    else if (!pending.length) {
      bonus = d.seal;
      line(d.seal + " seal", rule.bonus);
    }
  }
  return answer(P.floor);
}
export function grade(value: number, estimate: number) {
  if (!cash(value) || !value || !cash(estimate)) return null;
  const delta = Math.abs(estimate - value);
  const tier =
    bands.find(([limit]) => delta * 100 <= limit * value)?.[1] ?? "Refused";
  return {
    tier,
    delta,
    error: (delta * 100) / value,
    min: Math.ceil((value * (100 - bands[0][0])) / 100),
    max: Math.floor((value * (100 + bands[0][0])) / 100),
  };
}
export function valid(s: Settings) {
  return (
    !!s &&
    cash(s.fee) &&
    Number.isFinite(s.rate) &&
    s.rate >= 0 &&
    s.rate <= 100 &&
    Math.abs(s.rate * 100 - Math.round(s.rate * 100)) < 1e-8 &&
    ["value", "estimate"].includes(s.basis) &&
    ["floor", "ceil", "nearest", "exact"].includes(s.round)
  );
}
export function payout(value: number, estimate: number, s: Settings) {
  const g = grade(value, estimate);
  if (!g || !valid(s)) return null;
  const basis = s.basis === "value" ? value : estimate;
  const raw = (basis * Math.round(s.rate * 100)) / 10000;
  const commission =
    s.round === "floor"
      ? Math.floor(raw)
      : s.round === "ceil"
        ? Math.ceil(raw)
        : s.round === "nearest"
          ? Math.round(raw)
          : raw;
  return {
    basis,
    commission,
    total: g.tier === "Refused" ? 0 : s.fee + commission,
    conditional: g.tier !== "Perfect" && g.tier !== "Refused",
  };
}
