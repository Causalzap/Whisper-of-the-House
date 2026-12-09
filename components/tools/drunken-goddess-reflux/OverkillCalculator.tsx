"use client";

import { useId, useState } from "react";
import { blessingPreview, effectiveTier, normalTurn, selectedGlassGains, thresholds } from "@/data/drunken-goddess-reflux/calculations";
import { cards } from "@/data/drunken-goddess-reflux/cards";
import { deceptions } from "@/data/drunken-goddess-reflux/deceptions";

const field = "min-w-0 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600";
const btn = "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600";
const n = (s: string) => s.trim() === "" ? NaN : Number(s);
const tier = (v: number) => v === 4 ? "Lv.MAX" : `Lv.${v}`;
const labels = { overkill: "Overkill", win: "Normal victory", loss: "Player loses", draw: "Draw", continues: "Match continues" };

type Selection = "none" | "you" | "femme";
function NumericField({ label, value, onChange, min, max }: { label: string; value: string; onChange: (value: string) => void; min?: number; max?: number }) {
  return <label className="block min-w-0 space-y-1 text-sm"><span>{label}</span><input type="number" className={field} step="1" min={min} max={max} value={value} onChange={e => onChange(e.target.value)} /></label>;
}

export default function OverkillCalculator() {
  const id = useId();
  const [pc, setPc] = useState("35"); const [pm, setPm] = useState("45");
  const [fc, setFc] = useState("61"); const [fm, setFm] = useState("78");
  const [abv, setAbv] = useState("7"); const [unlocked, setUnlocked] = useState("3");
  const [copies, setCopies] = useState("1");
  const [bellUnlocked, setBellUnlocked] = useState("");
  const [rules, setRules] = useState<string[]>([]);
  const [otherEffects, setOtherEffects] = useState(false);
  const [mode, setMode] = useState<"net" | "glasses">("net");
  const [playerGain, setPlayerGain] = useState(""); const [femmeGain, setFemmeGain] = useState("");
  const [glasses, setGlasses] = useState(["1", "9", "18"]);
  const [selection, setSelection] = useState<Selection[]>(["you", "femme", "femme"]);
  const meter = { playerCurrent: n(pc), playerMax: n(pm), femmeCurrent: n(fc), femmeMax: n(fm) };
  const modified = rules.length > 0 || otherEffects;
  const targets = thresholds(meter.playerCurrent, meter.playerMax, meter.femmeCurrent, meter.femmeMax);
  const blessing = blessingPreview({ abv: n(abv), copies: n(copies), current: n(pc), max: n(pm), unlockedTier: n(unlocked), modified });
  const bell = effectiveTier({ cardId: "bell-of-confusion", current: n(pc), max: n(pm), unlockedTier: n(bellUnlocked), modified });
  const bellLevel = bell.status === "ready" ? cards.find(c => c.id === "bell-of-confusion")?.levels.find(l => l.tier === bell.tier) : undefined;
  const pi = selection.flatMap((s,i) => s === "you" ? [i] : []), fi = selection.flatMap((s,i) => s === "femme" ? [i] : []);
  const usingBell = mode === "glasses" && pi.length === 1 && fi.length === 2;
  const bellBlocked = usingBell && bellUnlocked !== "" && bell.status !== "ready" && !modified;
  const sum = mode === "glasses" && !modified && !bellBlocked ? selectedGlassGains(glasses.map(n), pi, fi) : null;
  const gains = mode === "net" ? { playerGain: n(playerGain), femmeGain: n(femmeGain) } : sum;
  const result = gains && targets ? normalTurn({ ...meter, ...gains, activeRuleIds: modified ? [...rules, ...(otherEffects ? ["other"] : [])] : [] }) : null;
  const reset = () => { setPc("35"); setPm("45"); setFc("61"); setFm("78"); setAbv("7"); setUnlocked("3"); setCopies("1"); setBellUnlocked(""); setRules([]); setOtherEffects(false); setMode("net"); setPlayerGain(""); setFemmeGain(""); setGlasses(["1", "9", "18"]); setSelection(["you", "femme", "femme"]); };
  return <section className="not-prose my-8 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm sm:p-6" aria-labelledby={`${id}-title`}>
    <div className="flex flex-wrap items-center justify-between gap-2"><h3 id={`${id}-title`} className="text-lg font-semibold">Overkill Calculator</h3><button type="button" className={btn} onClick={reset}>Reset example</button></div>
    <p className="mt-1 text-sm text-slate-600">Enter the live meters. Compare a prepared glass with the normal and Overkill targets before choosing.</p>
    <div className="my-4 grid grid-cols-2 gap-3"><NumericField label="Your Intoxication" value={pc} onChange={setPc} min={0}/><NumericField label="Your maximum" value={pm} onChange={setPm} min={1}/><NumericField label="Femme's Intoxication" value={fc} onChange={setFc} min={0}/><NumericField label="Femme's maximum" value={fm} onChange={setFm} min={1}/></div>
    <div aria-live="polite" className="grid grid-cols-1 gap-2 sm:grid-cols-3">{targets ? [["Maximum safe gain", targets.safePlayerGain],["Gain for normal win",targets.normalGainNeeded],["Gain for Overkill",targets.overkillGainNeeded]].map(([label,value]) => <div key={label} className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-600">{label}</p><p className="text-2xl font-semibold tabular-nums">{value}</p></div>) : <p className="col-span-full text-sm text-amber-800">Enter whole-number meters with current Intoxication below each maximum.</p>}</div>
    <details className="mt-4 rounded-xl border border-slate-200 p-3"><summary className="cursor-pointer text-sm font-semibold">Active rules and modifiers {modified ? "(modified turn)" : "(none selected)"}</summary><div className="mt-3 space-y-3"><div className="grid grid-cols-1 gap-2 sm:grid-cols-2">{deceptions.map(r => <label key={r.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={rules.includes(r.id)} onChange={e => { const checked = e.target.checked; setRules(old => checked ? [...old,r.id] : old.filter(x => x !== r.id)); }}/>{r.name}</label>)}</div><label className="flex items-start gap-2 text-sm"><input className="mt-1" type="checkbox" checked={otherEffects} onChange={e => setOtherEffects(e.target.checked)}/><span>Other effects or unresolved timing apply (Pukey Kiss, Liver, Bad Buzz, temporary souls, etc.).</span></label></div></details>
    {modified && <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900" role="status">Thresholds are reference values only. Automatic transformation and win/loss prediction are disabled for modified turns. Use the live game values and rule descriptions.</p>}
    <div className="mt-5 space-y-3 border-t border-slate-200 pt-4">
      <h4 className="font-semibold">Demon's Blessing preview</h4>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3"><NumericField label="Displayed starting ABV" value={abv} onChange={setAbv} max={99}/><label className="space-y-1 text-sm">Unlocked Blessing level<select className={field} value={unlocked} onChange={e => setUnlocked(e.target.value)}><option value="0">Not unlocked</option>{[1,2,3,4].map(t => <option key={t} value={t}>{tier(t)}</option>)}</select></label><NumericField label="Copies to apply" value={copies} onChange={setCopies} min={0} max={99}/></div>
      <div className="rounded-lg bg-slate-50 p-3 text-sm" aria-live="polite">{blessing.status === "ready" ? <><p className="font-semibold">Projected glass ABV: {blessing.abv}</p><p>{blessing.effectiveTier ? `${tier(blessing.effectiveTier)} · ×${blessing.multiplier} per card` : "No multiplier applied"}</p>{!modified && targets && <p>{blessing.abv >= targets.overkillGainNeeded ? "This glass alone meets the Overkill gain target if Femme receives it." : `${Math.max(0,targets.overkillGainNeeded - blessing.abv)} more gain needed for Overkill from other effects or glasses.`}</p>}</> : <p>{blessing.reason}</p>}</div>
      <p className="text-xs text-slate-600">This preview does not assign a glass automatically. Enter the actual prepared value in the turn comparison below.</p>
    </div>
    <div className="mt-5 space-y-3 border-t border-slate-200 pt-4">
      <h4 className="font-semibold">Compare a turn</h4>
      <label className="block space-y-1 text-sm">Input method<select className={field} value={mode} onChange={e => setMode(e.target.value as typeof mode)}><option value="net">Known final gains</option><option value="glasses">Three known glasses (ordinary effects only)</option></select></label>
      {mode === "net" ? <div className="grid grid-cols-2 gap-3"><NumericField label="Your effective gain" value={playerGain} onChange={setPlayerGain}/><NumericField label="Femme's effective gain" value={femmeGain} onChange={setFemmeGain}/></div> : <>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">{glasses.map((glass,i) => <div key={i} className="space-y-2 rounded-lg border border-slate-200 p-3"><NumericField label={`Glass ${i+1} final ABV`} value={glass} onChange={v => setGlasses(old => old.map((g,j) => i === j ? v : g))} max={99}/><label className="block space-y-1 text-sm">Selected by<select className={field} value={selection[i]} onChange={e => setSelection(old => old.map((s,j) => j === i ? e.target.value as Selection : s))}><option value="none">Neither</option><option value="you">You</option><option value="femme">Femme</option></select></label></div>)}</div>
        <p className="text-xs text-slate-600">Choose one glass each, a successful Bell (one for you, two for Femme), or an available Double-Fist (two for you, one for Femme). Enter the final effective values. This comparison assumes the required card can be used and does not simulate random selection, halving or intermediate drink order.</p>
        {pi.length === 1 && fi.length === 2 && <div className="space-y-2"><label className="block space-y-1 text-sm">Unlocked Bell of Confusion level<select className={field} value={bellUnlocked} onChange={e => setBellUnlocked(e.target.value)}><option value="">Not sure</option><option value="0">Not unlocked</option>{[1,2,3,4].map(t => <option key={t} value={t}>{tier(t)}</option>)}</select></label><p className="text-sm text-slate-600">{bellLevel?.successPercent !== undefined ? `Normal success chance at the available tier: ${bellLevel.successPercent}%.` : "No automatic Bell success estimate at this input."} The selection comparison assumes the Bell succeeds.</p>{bellBlocked && <p className="text-sm text-amber-800">The entered Bell level cannot activate. Change your selection or update your live meter.</p>}</div>}
        {sum && <p className="text-sm">Selected gains: you {sum.playerGain}, Femme {sum.femmeGain}.</p>}
        {!sum && <p className="text-sm text-amber-800">Use valid distinct selections and nonnegative integer glasses under ordinary rules. For negative glasses or complex effects, switch to known final gains.</p>}
      </>}
      <div className="rounded-xl border border-slate-200 p-3 text-sm" aria-live="polite">{result?.status === "ready" && !modified ? <><p className="font-semibold">Conditional result: {labels[result.result]}</p><p>You: {result.playerAfter}/{meter.playerMax} · Femme: {result.femmeAfter}/{meter.femmeMax}</p></> : <p>{modified ? "Modified rules: no automatic result." : result && result.status !== "ready" ? result.reason : "Enter the effective gains or a valid glass selection."}</p>}</div>
      <p className="text-xs text-slate-600">An ordinary turn is evaluated using the entered net gains. Reaching your maximum counts as a loss; if both reach their maximum, it is a draw. This is not a guarantee of the actual match outcome.</p>
    </div>
  </section>;
}
