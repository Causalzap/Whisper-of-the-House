"use client";

import { useId, useMemo, useState } from "react";
import { cards } from "@/data/drunken-goddess-reflux/cards";
import { liquors } from "@/data/drunken-goddess-reflux/liquors";
import { souls } from "@/data/drunken-goddess-reflux/souls";
import { deceptions } from "@/data/drunken-goddess-reflux/deceptions";
import { findEntities, type EntityKind, type FinderItem } from "@/data/drunken-goddess-reflux/finder";
import { effectiveTier, upgradeAdvice, type LiveThresholds } from "@/data/drunken-goddess-reflux/calculations";
import type { CardRecord, Requirement, Tier } from "@/data/drunken-goddess-reflux/types";

const inputStyle = "min-w-0 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600";
const buttonStyle = "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600";
const kinds: { id: EntityKind; label: string }[] = [
  { id: "card", label: "Cards" }, { id: "liquor", label: "Liquor" },
  { id: "soul", label: "Souls" }, { id: "deception", label: "Femme's Deception" },
];
const soulGroups = { sin: "Sin souls", virtue: "Virtue souls", lost: "Lost souls", cursed: "Cursed souls", temporary: "One-round souls", key: "Key souls" };
const tierName = (tier: number) => tier === 4 ? "Lv.MAX" : `Lv.${tier}`;
const numeric = (value: string) => value.trim() === "" ? NaN : Number(value);
const coins = (value: number) => value === 0 ? "Free" : `${value} coins`;
const requirement = (r: Requirement) => r.mode === "fixed" ? String(r.value) : r.mode === "relative" ? `${r.belowMax} below maximum` : "Passive effect";

function CardAdvisor({ card }: { card: CardRecord }) {
  const id = useId();
  const [current, setCurrent] = useState("");
  const [maximum, setMaximum] = useState("");
  const [unlocked, setUnlocked] = useState("");
  const [modified, setModified] = useState(false);
  const [live, setLive] = useState<Partial<Record<Tier, string>>>({});
  const [target, setTarget] = useState("");
  const rank = numeric(unlocked);
  const needLive = modified || card.id === "pukey-kiss";
  const available = card.levels.filter(l => l.tier <= rank);
  const liveThresholds: LiveThresholds = {};
  for (const level of available) {
    const value = numeric(live[level.tier] ?? "");
    if (Number.isSafeInteger(value)) liveThresholds[level.tier] = value;
  }
  const base = { cardId: card.id, current: numeric(current), max: numeric(maximum), unlockedTier: rank, modified };
  const activation = effectiveTier({ ...base, ...(needLive ? { liveThresholds } : {}) });
  const advice = upgradeAdvice({ ...base, ...(target ? { targetTier: Number(target) as Tier } : {}) });
  const adviceTier = advice.status === "ready" ? card.levels.find(l => l.tier === advice.targetTier) : undefined;
  const nextSoul = advice.status === "ready" ? souls.find(s => s.id === advice.soulId) : undefined;
  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
      <p className="font-semibold">Check activation and upgrades</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-sm" htmlFor={`${id}-current`}><span>Current Intoxication</span><input id={`${id}-current`} className={inputStyle} type="number" step="1" min="0" value={current} onChange={e => setCurrent(e.target.value)} placeholder="e.g. 24" /></label>
        <label className="space-y-1 text-sm" htmlFor={`${id}-max`}><span>Max Intoxication</span><input id={`${id}-max`} className={inputStyle} type="number" step="1" min="1" value={maximum} onChange={e => { setMaximum(e.target.value); setLive({}); }} placeholder="e.g. 35" /></label>
        <label className="space-y-1 text-sm" htmlFor={`${id}-unlocked`}><span>Unlocked level of this card</span><select id={`${id}-unlocked`} className={inputStyle} value={unlocked} onChange={e => { setUnlocked(e.target.value); setTarget(""); setLive({}); }}><option value="">Select level</option><option value="0">Not unlocked</option>{card.levels.map(l => <option key={l.tier} value={l.tier}>{tierName(l.tier)}</option>)}</select></label>
      </div>
      <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1" checked={modified} onChange={e => { setModified(e.target.checked); setLive({}); }} /><span>A rule or temporary effect changes card requirements.</span></label>
      {needLive && <div className="space-y-2">
        <p className="text-sm text-slate-600">Use the requirements displayed in your current match. A relative threshold or rule modifier alone is not enough to determine the active tier.</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{available.map(l => <label key={l.tier} className="space-y-1 text-xs">{tierName(l.tier)} requirement<input className={inputStyle} type="number" step="1" value={live[l.tier] ?? ""} onChange={e => setLive(old => ({ ...old, [l.tier]: e.target.value }))} /></label>)}</div>
      </div>}
      <div className="rounded-lg border border-slate-200 bg-white p-3 text-sm" aria-live="polite">
        {activation.status === "ready" ? <><p className="font-semibold text-emerald-800">{tierName(activation.tier)} meets the entered threshold</p><p>{card.levels.find(l => l.tier === activation.tier)?.effect}</p></> : <p>{activation.reason}</p>}
      </div>
      <div className="space-y-2 border-t border-slate-200 pt-3">
        <p className="font-semibold text-sm">Upgrade Advisor</p>
        {!needLive && <label className="block space-y-1 text-sm">Target tier<select className={inputStyle} value={target} onChange={e => setTarget(e.target.value)}><option value="">Next upgrade / MAX</option>{card.levels.filter(l => l.tier <= rank + 1).map(l => <option key={l.tier} value={l.tier}>{tierName(l.tier)}</option>)}</select></label>}
        {advice.status === "ready" ? <div className="space-y-2 text-sm" aria-live="polite">
          <p><strong>{tierName(advice.targetTier)}</strong> requires {advice.threshold} current Intoxication and a maximum of at least {advice.minimumMax}.</p>
          {adviceTier && <p>{adviceTier.effect}</p>}
          <div className="grid grid-cols-2 gap-2"><div className="rounded-lg bg-white p-2">More maximum needed <strong className="block tabular-nums">{advice.extraMaxNeeded}</strong></div><div className="rounded-lg bg-white p-2">More current needed <strong className="block tabular-nums">{advice.extraCurrentNeeded}</strong></div></div>
          {advice.purchaseRequired && nextSoul ? <p>Unlock: {nextSoul.name} ({coins(advice.coins)}), if available.</p> : <p>This effect level is already unlocked.</p>}
          {advice.extraMaxNeeded > 0 && <p>Increase your maximum first. If enough Virtue Souls are available, {advice.illustrativeVirtuePurchases} purchase(s) would cost {advice.illustrativeVirtueCost} coins. This is a planning estimate, not a promise of soul availability.</p>}
        </div> : <p className="text-sm text-slate-600">{advice.reason}</p>}
      </div>
      <p className="text-xs text-slate-600">Activation does not guarantee that the card is in your hand, that coins are sufficient, or that a rule permits its use.</p>
    </div>
  );
}

function EntityDetail({ item, onRelated }: { item: FinderItem; onRelated: (name: string) => void }) {
  const card = item.kind === "card" ? cards.find(c => c.id === item.id) : undefined;
  const cardLiquor = card?.liquorId ? liquors.find(l => l.id === card.liquorId) : undefined;
  const liquor = item.kind === "liquor" ? liquors.find(l => l.id === item.id) : undefined;
  const soul = item.kind === "soul" ? souls.find(s => s.id === item.id) : undefined;
  const rule = item.kind === "deception" ? deceptions.find(r => r.id === item.id) : undefined;
  return <div className="space-y-3 border-t border-slate-200 px-3 pb-4 pt-3 sm:px-4">
    {card && <>
      <p className="text-sm">{card.summary}. {card.bestUse}.</p>
      {card.endsPreparation && <p className="text-sm font-medium">Ends card preparation. Play other preparation effects first.</p>}
      {card.durationTurns !== null && <p className="text-sm">Duration: {card.durationTurns} turns.</p>}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">{card.levels.map(l => <div key={l.tier} className="rounded-lg border border-slate-200 p-3 text-sm"><p className="font-semibold">{tierName(l.tier)}</p><p className="text-xs text-slate-600">{l.requirement.mode === "passive" ? "Passive effect" : `${l.requirement.mode === "relative" ? "Typical requirement" : "Required Intoxication"}: ${requirement(l.requirement)}`}</p><p className="mt-1">{l.effect}</p></div>)}</div>
      {cardLiquor ? <p className="text-sm"><strong>How to obtain:</strong> Drink {cardLiquor.name} to draw this card in the next draw phase. Availability: {cardLiquor.availability}.</p> : card.id === "demons-liver" ? <p className="text-sm"><strong>How to obtain:</strong> Generated by Doping.</p> : card.id === "bad-buzz" ? <p className="text-sm"><strong>How to obtain:</strong> A card transformed by Hangover.</p> : <p className="text-sm"><strong>How to obtain:</strong> Available in the basic draw pool.</p>}
      {card.upgradeGroup && <p className="text-sm">Upgrade family: {card.upgradeGroup}.</p>}
      {card.kind === "playable" && <CardAdvisor card={card} />}
    </>}
    {liquor && <dl className="space-y-2 text-sm"><div><dt className="font-semibold">Base ABV</dt><dd>{liquor.baseAbv === null ? "Variable — use the displayed value" : liquor.baseAbv}</dd></div><div><dt className="font-semibold">Availability</dt><dd>{liquor.availability}</dd></div><div><dt className="font-semibold">Associated card</dt><dd>{cards.find(c => c.id === liquor.cardId)?.name ?? "No unique card association"}</dd></div></dl>}
    {soul && <dl className="space-y-2 text-sm"><div><dt className="font-semibold">{soulGroups[soul.group]} · {coins(soul.cost)}</dt><dd>{soul.effect}</dd></div><div><dt className="font-semibold">How to obtain it</dt><dd>{soul.acquisition}</dd></div>{soul.prerequisiteId && <div><dt className="font-semibold">Prerequisite</dt><dd>{souls.find(s => s.id === soul.prerequisiteId)?.name}</dd></div>}{soul.duration === "next-round" && <div><dt className="font-semibold">Duration</dt><dd>Next round only</dd></div>}</dl>}
    {rule && <dl className="space-y-2 text-sm"><div><dt className="font-semibold">Effect</dt><dd>{rule.effect}</dd></div><div><dt className="font-semibold">Story Levels</dt><dd>{rule.storyLevels.join(", ")}</dd></div><div><dt className="font-semibold">Change cost</dt><dd>{coins(rule.changeCost)} — check the live price.</dd></div>{rule.availabilityNote && <div><dt className="font-semibold">Availability</dt><dd>{rule.availabilityNote}</dd></div>}<div><dt className="font-semibold">How to respond</dt><dd>{rule.response}</dd></div></dl>}
    {item.relatedNames.length > 0 && <div className="flex flex-wrap items-center gap-2"><span className="text-xs font-medium text-slate-600">Related:</span>{Array.from(new Set(item.relatedNames)).map(name => <button type="button" key={name} className={buttonStyle} onClick={() => onRelated(name)}>{name}</button>)}</div>}
  </div>;
}

export default function CardSoulFinder() {
  const id = useId();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<EntityKind | "all">("all");
  const [expanded, setExpanded] = useState<Partial<Record<EntityKind, boolean>>>({});
  const results = useMemo(() => findEntities(query, kind === "all" ? undefined : kind), [query, kind]);
  const reset = () => { setQuery(""); setKind("all"); setExpanded({}); };
  const onRelated = (name: string) => { setQuery(name); setKind("all"); setExpanded({}); document.getElementById(`${id}-search`)?.focus(); };
  return <section className="not-prose my-8 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm sm:p-6" aria-labelledby={`${id}-title`}>
    <h3 id={`${id}-title`} className="text-lg font-semibold">Card &amp; Soul Finder</h3>
    <p className="mt-1 text-sm text-slate-600">Search effects, drinks, souls and rules. Expand a card to compare its levels and plan your next upgrade.</p>
    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end">
      <label className="flex-1 space-y-1 text-sm" htmlFor={`${id}-search`}><span>Search entities</span><input id={`${id}-search`} type="search" className={inputStyle} value={query} onChange={e => { setQuery(e.target.value); setExpanded({}); }} placeholder="e.g. Mammotreau or Greedy Soul" /></label>
      <label className="space-y-1 text-sm">Category<select className={inputStyle} value={kind} onChange={e => { setKind(e.target.value as EntityKind | "all"); setExpanded({}); }}><option value="all">All entities</option>{kinds.map(k => <option key={k.id} value={k.id}>{k.label}</option>)}</select></label>
      <button type="button" className={buttonStyle} onClick={reset}>Reset</button>
    </div>
    <p className="my-3 text-sm text-slate-600" role="status">{results.length} matching {results.length === 1 ? "entity" : "entities"}</p>
    {results.length === 0 && <p className="rounded-lg bg-slate-50 p-3 text-sm">No matches. Try a card, liquor, soul or rule name.</p>}
    <div className="space-y-4">{kinds.map(group => {
      const items = results.filter(r => r.kind === group.id);
      if (!items.length) return null;
      const shown = expanded[group.id] ? items : items.slice(0, 6);
      return <div key={group.id} className="space-y-2"><h4 className="text-sm font-semibold">{group.label} ({items.length})</h4>{shown.map(item => <details key={`${item.kind}:${item.id}`} className="rounded-lg border border-slate-200"><summary className="cursor-pointer px-3 py-3 text-sm font-medium focus-visible:outline focus-visible:outline-sky-600 sm:px-4">{item.name}</summary><EntityDetail item={item} onRelated={onRelated} /></details>)}{items.length > 6 && <button type="button" className={buttonStyle} onClick={() => setExpanded(old => ({ ...old, [group.id]: !old[group.id] }))}>{expanded[group.id] ? "Show fewer" : `Show all ${items.length} ${group.label.toLowerCase()}`}</button>}</div>;
    })}</div>
    <p className="mt-4 text-xs text-slate-600">Compare the listed values with your active card and rule. Some effects change requirements or timing during a match.</p>
  </section>;
}
