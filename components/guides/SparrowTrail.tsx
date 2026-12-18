"use client";

import { useEffect, useState } from "react";

const areas = [
  ["Playroom", "playroom", ["Light-blue stool", "Tall pink block", "Pit 6 · pink rim", "Pit 6 · overhead display"]],
  ["Waiting Area", "waiting-area", ["Lit hall · third chair", "Dark hall · first chair"]],
  ["Backroom", "backroom", ["Chair under clock", "Counter ledge", "Chair under cat picture"]],
  ["Poolroom", "poolroom", ["Stair handrail", "Green slide · top"]],
  ["School", "school", ["Red locker · upper shelf", "Dark classroom · desk"]],
  ["Hotel", "hotel", ["First rescue", "Second rescue", "Third rescue", "Fourth rescue"]],
  ["Office", "office", ["Sofa back", "Monitor top", "Blue chair"]],
] as const;
const key = "whisper:playrooms:sparrows:v1";
const items = areas.flatMap(([name, slug, names]) =>
  names.map(label => ({ name, slug, label, id: slug + ":" + label })));
type Save = { done: string[]; notes: string };
const empty: Save = { done: [], notes: "" };

export default function SparrowTrail() {
  const [save, setSave] = useState<Save>(empty);
  const [mode, setMode] = useState("loading");
  const [expanded, setExpanded] = useState(false);
  const [only, setOnly] = useState(false);
  const [reset, setReset] = useState(false);
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "null");
      if (data && Array.isArray(data.done) && typeof data.notes === "string") {
        setSave({ done: items.filter(i => data.done.includes(i.id)).map(i => i.id), notes: data.notes });
      }
      setMode("local");
    } catch { setMode("temporary"); }
  }, []);
  function update(next: Save) {
    setSave(next);
    setReset(false);
    try { localStorage.setItem(key, JSON.stringify(next)); setMode("local"); }
    catch { setMode("temporary"); }
  }
  const left = items.filter(i => !save.done.includes(i.id));
  const hotelLeft = left.filter(i => i.slug === "hotel");
  const next = hotelLeft.length === 1 ? hotelLeft[0] :
    left.find(i => i.label === "Pit 6 · overhead display") || left[0];
  const button = "rounded-lg border border-current px-3 py-2 text-sm";
  return (
    <div className="not-prose my-6 rounded-2xl border border-slate-500 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <strong aria-live="polite">{save.done.length} / 20 marked</strong>
        <button type="button" aria-pressed={only} className={button} onClick={() => {setOnly(!only);setExpanded(true)}}>
          {only ? "Show all" : "Hide marked birds"}
        </button>
      </div>
      <progress className="my-3 w-full accent-teal-400" max={20} value={save.done.length} aria-label="Rescues marked" />
      <p className="mb-3 text-sm">{mode === "local" ? "Saved in this browser." : mode === "loading" ? "Manual checklist." : "Storage unavailable. Changes last until reload."} No game sync.</p>
      {next ? <a className="underline" href={"#" + next.slug + "-sparrows"}>Next check · {next.name} → {next.slug === "hotel" ? "Guest room desks" : next.label}</a> :
        <a className="underline" href="#missing-sparrow">Still at 19 in the game? Check your marks.</a>}
      <div className="mt-3 flex flex-wrap gap-2 text-sm">
        {areas.map(([name,slug,labels]) => {
          const remaining = left.filter(i => i.slug === slug).length;
          return <a href={"#"+slug+"-sparrows"} key={slug} className="rounded-lg border border-slate-400/60 px-3 py-2">
            {name} {labels.length-remaining}/{labels.length}{remaining===0 ? " ✓" : ""}
          </a>;
        })}
      </div>
      <details className="my-4 rounded-xl border border-teal-500/60 p-3" open={expanded} onToggle={event => {
        setExpanded(event.currentTarget.open);
        if (!event.currentTarget.open) setReset(false);
      }}>
        <summary className="cursor-pointer font-semibold">Open or close the 20-bird checklist</summary>
        <p className="my-3 text-sm">Mark only rescues you remember. Use the Hotel boxes in pickup order.</p>
      <ol className="mt-4 list-none space-y-3 p-0">
        {areas.map(([name, slug, labels]) => {
          const group = items.filter(i => i.slug === slug);
          const count = group.filter(i => save.done.includes(i.id)).length;
          if (only && count === labels.length && slug !== "hotel") return null;
          return <li key={slug} className="border-t border-slate-500/50 pt-3">
            <a className="font-semibold underline" href={"#" + slug + "-sparrows"}>{name} ↗</a> · {count}/{labels.length}
            <div className="grid gap-x-3 sm:grid-cols-2">
              {group.map(({id, label}) => {
                const checked = save.done.includes(id);
                if (only && checked) return null;
                return <label key={id} className="flex min-h-11 cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" className="h-5 w-5 shrink-0 accent-teal-400" disabled={mode === "loading"} checked={checked}
                    onChange={() => update({...save, done: checked ? save.done.filter(d => d !== id) : [...save.done, id]})} />
                  <span className={checked ? "line-through" : ""}>{label}</span>
                </label>;
              })}
            </div>
            {slug === "hotel" && <label className="block text-sm">Hotel room notes · doorway only / checked / rescued
              <textarea className="mt-2 block w-full rounded-lg border border-slate-500 bg-transparent p-2 text-base" rows={2} maxLength={1500}
                placeholder="Room number — doorway only / checked / rescued" disabled={mode === "loading"} value={save.notes}
                onChange={e => update({...save, notes:e.target.value})} />
            </label>}
          </li>;
        })}
      </ol>
      <div className="mt-4 flex flex-wrap gap-2">
        {reset ? <><button type="button" className={button} onClick={() => {update(empty); setOnly(false)}}>Clear marks and notes</button>
          <button type="button" className={button} onClick={() => setReset(false)}>Cancel</button></> :
          <button type="button" className={button} disabled={mode === "loading"} onClick={() => setReset(true)}>Reset checklist</button>}
      </div>
      </details>
    </div>
  );
}

export function SparrowClues() {
  const clues = [
    ["One pickup at Pit 6", "Check the rim and the display", "playroom"],
    ["Three in the Hotel", "Revisit rooms seen only from the door", "hotel"],
    ["A bird under a picture", "Check the chair under the clock", "backroom"],
    ["One row of wooden seats", "Compare the lit and dark halls", "waiting-area"],
    ["One bird above the water", "Check the rail and slide separately", "poolroom"],
    ["An open red locker", "Sweep the dark classroom desks", "school"],
    ["A bird on a hanging screen", "Look above the cubicle desks", "office"],
  ] as const;
  return <nav aria-label="Find the missing Sparrow" className="not-prose my-6 rounded-2xl bg-slate-950 p-5 text-slate-100">
    <strong className="text-lg">19/20 · What do you remember?</strong>
    <ul className="mt-4 list-none space-y-2 border-l-2 border-teal-400/60 pl-3">
      {clues.map(([clue,action,id])=><li key={id}>
        <a href={"#"+id+"-sparrows"} className="block rounded-lg bg-slate-800 p-3 hover:bg-slate-700 focus-visible:outline-teal-300">
          <span className="block text-sm text-slate-200">{clue}</span>
          <span className="font-semibold text-teal-200">→ {action}</span>
        </a>
      </li>)}
    </ul>
    <a href="#sparrow-checklist" className="mt-4 inline-block text-teal-200 underline">Unsure? Compare your area totals</a>
  </nav>;
}

export function SparrowSightlines({spot}:{spot:"pit"|"hotel"}) {
  const pit=spot==="pit";
  return <div className="not-prose my-6 overflow-hidden rounded-2xl bg-slate-950">
    <svg className="block h-auto w-full" width="460" height="248" viewBox="0 0 460 248" role="img"
      aria-label={pit?"Side view of two heights at Ball Pit 6. Check the pink rim and the top of the overhead display.":"Top view of a guest room desk. Step to the side of the chair to see both back corners."}
      fontFamily="system-ui,sans-serif" fontSize="17" fill="#f1f5f9">
      <text x="20" y="30" fontSize="14" fontWeight="700" letterSpacing="1.5" fill="#99f6e4">{pit?"BALL PIT 6   /   SIDE VIEW":"HOTEL DESK   /   TOP VIEW"}</text>
      {pit ? <g>
        <path d="M22 52H438 M118 52V88" stroke="#64748b" strokeWidth="5"/>
        <rect x="54" y="88" width="132" height="46" rx="6" fill="#020617" stroke="#94a3b8" strokeWidth="2"/>
        <text x="120" y="119" textAnchor="middle" fontSize="23" fill="#5ee9ac" fontWeight="700">6</text>
        <rect x="28" y="195" width="178" height="42" rx="8" fill="#963561"/>
        <rect x="21" y="185" width="192" height="19" rx="8" fill="#f9a8d4"/>
        <path d="M160 82H232 M89 178H232" stroke="#5eead4" strokeWidth="2" strokeDasharray="5 4"/>
        <circle cx="160" cy="82" r="7" fill="#fef08a"/><circle cx="89" cy="178" r="7" fill="#fef08a"/>
        <text x="244" y="87" fontWeight="700">4 · Display top</text>
        <text x="244" y="111" fill="#cbd5e1">Above the digits</text>
        <text x="244" y="183" fontWeight="700">3 · Pink rim</text>
        <text x="244" y="207" fill="#cbd5e1">Along the edge</text>
      </g> : <g>
        <path d="M20 57H440" stroke="#64748b" strokeWidth="5"/>
        <rect x="47" y="65" width="232" height="66" rx="5" fill="#a16237"/>
        <rect x="306" y="65" width="130" height="147" rx="9" fill="#475569"/>
        <rect x="318" y="76" width="106" height="37" rx="10" fill="#cbd5e1"/>
        <text x="371" y="162" textAnchor="middle">Bed</text>
        <rect x="125" y="122" width="76" height="59" rx="7" fill="#633e2b" stroke="#fbc88d" strokeWidth="2"/>
        <text x="163" y="157" textAnchor="middle">Chair</text>
        <path d="M66 79L28 136L260 79" fill="none" stroke="#99f6e4" strokeDasharray="5 4" strokeWidth="2"/>
        <circle cx="66" cy="79" r="6" fill="#fef08a"/><circle cx="260" cy="79" r="6" fill="#fef08a"/>
        <text x="163" y="97" textAnchor="middle" fontWeight="700">Desk</text>
        <path d="M164 198H28V146l-8 10M28 146l8 10" stroke="#5eead4" strokeWidth="3" fill="none"/>
        <text x="21" y="231">Step aside to see both corners.</text>
      </g>}
    </svg>
  </div>;
}
