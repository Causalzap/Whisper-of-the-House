"use client";

import { useId, useState } from "react";

const control = "w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600";
const goals = [
  ["perdition", "PERDITION"], ["lussuria", "LUSSURIA"], ["riveder-le-stelle", "RIVEDER LE STELLE"],
  ["cocytus", "COCYTUS"], ["darling-died", "DARLING DIED"], ["self-pollution", "SELF-POLLUTION"],
  ["pandoras-box", "PANDORA'S BOX"], ["behold-hell-is-within-you", "BEHOLD, HELL IS WITHIN YOU"],
  ["goddess-regained", "GODDESS REGAINED"], ["paradise-lost", "PARADISE LOST"], ["a-toast-to-hell", "A TOAST TO HELL"],
] as const;
type Goal = typeof goals[number][0];
type Answer = "unknown" | "yes" | "no";
type Stage = "unknown" | "1" | "2" | "3" | "4" | "final" | "post" | "5";
type Count = "unknown" | "0" | "1" | "2" | "3";
export type RouteState = {
  goal: Goal; stage: Stage; recovered: Answer; fragment: Answer; riveder: Answer; paradise: Answer;
  room: Count; souls: Count; paintings: Count; candles: "unknown" | "none" | "remaining"; completed: boolean;
};
export const initialRoute: RouteState = { goal:"goddess-regained", stage:"unknown", recovered:"unknown", fragment:"unknown", riveder:"unknown", paradise:"unknown", room:"unknown", souls:"unknown", paintings:"unknown", candles:"unknown", completed:false };
export type RoutePlan = { title: string; detail: string; href: string; caution?: string };
const plan = (title: string, detail: string, href: string, caution?: string): RoutePlan => ({ title, detail, href, caution });
const restore = (href: string) => plan("Check the restored story state", "Check Continue and your current Story Level, Round and inventory. If the required branch is not available, consult its steps before choosing New Game.", href, "Do not assume that Continue or New Game resets room visits, restores keys or returns to a particular round.");
const early = (stage: Stage, href: string) => stage === "1" ? plan("Obtain the Silver Key", "Win three matches in Level 1, then interact with the Silver Soul at the wall mirror. Challenge Femme to advance.", href) : plan("Obtain the Golden Key", "Win three matches in Level 2, then collect the Golden Soul at the wall mirror. Challenge Femme to enter Level 3.", href);
const recovery = (s: RouteState, href: string): RoutePlan | null => s.stage === "1" || s.stage === "2" ? early(s.stage,href) : s.stage !== "3" ? restore(href) : s.recovered === "unknown" ? plan("Check both recovered keys", "Verify whether both keys are available again after the third Level 3 victory. Their earlier achievements do not establish current possession.", href) : s.recovered === "no" ? plan("Recover both keys", "Complete the first three Level 3 victories and collect the Silver and Golden Keys when Femme releases them.", href) : null;
function fragmentStep(s: RouteState, href: string): RoutePlan {
  if(s.fragment === "unknown") return plan("Check for the Goddess Fragment", "Inspect your current key possession. If you have the fragment, skip the room and liquor unlock steps.", href);
  if(s.room === "unknown") return plan("Check your One Night progress", "If you have completed a room visit, look for Lustful Soul I. Otherwise win by Overkill in Level 3 or later and enter Femme's room.", href);
  if(s.room === "0") return plan("Unlock the room route", "Win by Overkill in Level 3 or later, then choose Enter the room behind the counter.", "#femmes-room");
  return plan("Collect the Goddess Fragment", "Find Lustful Soul I (50 coins), drink Asmoretto, use Pukey Kiss in a match and win. Click the fragment when it appears. If you already hold Pukey Kiss, use it in a winning match without repeating the unlock steps.", href);
}

/** Conditional next-action planner. The player reports current state; no save-state inference. */
export function getEndingPlan(s: RouteState): RoutePlan {
  const href = `#${s.goal}`;
  if (s.completed) return plan("This ending is already collected", "Choose another target if you are collecting additional endings.", href);
  if (["perdition","darling-died","self-pollution"].includes(s.goal)) {
    if (s.stage === "unknown") return plan("Check your current Story Level", "Use this route in the main story. Choose the current stage before attempting a deliberate loss or reducing your maximum.", href);
    if (!["1","2","3","4"].includes(s.stage)) return restore(href);
  }
  if (s.goal === "perdition") return s.candles === "unknown" ? plan("Check the candle count", "PERDITION requires losing while no candles remain.", href) : s.candles === "none" ? plan("Lose with no candles remaining", "A defeat without spare lives triggers PERDITION.", href, "Check Continue after the ending. Avoid sacrificing a valuable late-game route solely for this ending.") : plan("Use up remaining lives first", "PERDITION occurs only on a loss when no candles remain. Consider collecting it on an earlier attempt instead of discarding a promising run.", href);
  if (s.goal === "darling-died") return s.candles !== "remaining" ? plan("You need a spare candle", "Check that you can lose and enter the restroom instead of triggering PERDITION. Player LEVEL 3 unlocks the first candle.", href) : plan("Lose by Overkill, then use the stairs", "Finish at least 10 above your own maximum while losing, then take the restroom exit toward the bar. The staircase event may require repeated attempts.", href, "Keep a candle available before each attempt.");
  if (s.goal === "self-pollution") return plan("Plan the final Cool Off activation", "Use Cool Off repeatedly, aiming for a Max Intoxication of zero before glass selection. Stop if the ending triggers earlier. Aim to reach a maximum of 3 before your final basic use; a maximum of 1 or 2 may prevent activation.", href, "No fixed use count is guaranteed. Check the active card requirements and reductions. This can weaken the current run; leave it until other objectives are finished if necessary.");
  if (s.stage === "unknown") return plan("Check your current Story Level", "Choose the stage actually shown in the game, not your permanent player LEVEL.", href);
  if (s.goal === "a-toast-to-hell" && s.stage === "5") return plan("Clear 99 Showdowns in Hell", "Win to advance or pay for the available round skips. Clear the challenge for A TOAST TO HELL.", href);
  if (s.goal === "a-toast-to-hell" && s.paradise === "yes") return plan("Enter 99 Showdowns in Hell", "When you return to the title screen, choose the mode unlocked by PARADISE LOST. Clear the challenge for A TOAST TO HELL.", href, "Do not start a New Game just to enter the challenge.");
  if (s.stage === "5" || s.stage === "post") return restore(href);
  if (s.goal === "lussuria" || s.goal === "pandoras-box") {
    if (s.stage === "final") return restore(href);
    if (s.goal === "pandoras-box" && s.paintings !== "unknown" && s.paintings !== "0") {
      if (s.paintings === "1") return plan("Examine the restroom painting", "After examining the room painting, examine the next painting in the restroom. Return to the bar afterward.", "#painting-two");
      if (s.paintings === "2") return plan("Examine the painting beside the armour", "Interact with the third painting in the bar, then confirm the message to trigger PANDORA'S BOX.", "#painting-three");
      return plan("Check the final painting message", "If all three paintings have been examined in order, confirm the final message. If the ending is still missing, check whether the last interaction completed.", "#painting-three");
    }
    if (s.stage === "1" || s.stage === "2") return early(s.stage,href);
    if (s.goal === "lussuria") {
      if (s.room === "unknown") return plan("Check your One Night visits", "The third One Night visit triggers LUSSURIA. Use the actual visit count where known; do not infer a reset from New Game.", href);
      if (s.room === "3") return plan("Check the ending result", "If three One Night visits have completed, look for LUSSURIA. Do not assume the next visit or a restart will reset the count.", href);
      return plan("Visit Femme's room after another Overkill", `You report ${s.room} completed visit(s). Obtain an Overkill victory in Level 3 or later and choose Enter the room. The third visit is the target.`, href, "Examine the first painting on an earlier visit if you also want PANDORA'S BOX.");
    }
    if (s.paintings === "unknown") return plan("Check which painting was examined last", "The order is Femme's room, restroom, then the bar painting beside the armour.", "#pandoras-box");
    if (s.room === "2" || s.room === "3") {
      return plan(
        "Check room access before collecting the first painting",
        "Your next One Night visit may trigger LUSSURIA instead of allowing normal exploration. Check your current room access and available save before attempting another visit.",
        "#painting-one",
        "Do not assume that Continue or New Game resets the visit count."
      );
    }
    return plan("Examine the first painting in Femme's room", "Win by Overkill in Level 3 or later, enter the room and examine its painting during normal exploration. The restroom painting follows it.", "#painting-one", "If you already have two One Night visits, avoid assuming a third visit will allow ordinary room exploration.");
  }
  if (s.goal === "riveder-le-stelle" || s.goal === "cocytus" || s.goal === "behold-hell-is-within-you") {
    const next = recovery(s,href); if(next) return next;
    if(s.goal === "behold-hell-is-within-you") {
      if(s.fragment === "yes") return plan("Choose Fear the pain of reality", "At the stool choose I want to close Hell, then Fear the pain of reality.", href);
      if(s.fragment === "unknown") return plan("Check the Goddess Fragment", "With it, choose Fear the pain of reality. Without it, the Close Hell branch requires RIVEDER LE STELLE to have been seen.", href);
      if(s.riveder === "yes") return plan("Check the Close Hell option", "After RIVEDER LE STELLE, choose I want to close Hell without the fragment when the option is available.", href);
      if(s.riveder === "unknown") return plan("Check whether RIVEDER LE STELLE was collected", "The fragment-free route depends on that earlier ending. Inspect the current options before opening the door.", href);
      if(s.souls === "unknown" || s.souls === "3") return plan("Check the door branch first", "All three Cursed Souls change the door outcome. If the ordinary ending is unavailable, obtain the Goddess Fragment and use the Fear choice instead.", href);
      return plan("Collect RIVEDER LE STELLE first", "Open the door with both recovered keys and fewer than three Cursed Souls. Then check Continue and the Close Hell option.", "#riveder-le-stelle");
    }
    if (s.souls === "unknown") return plan("Check your Cursed Soul count", "The two door endings depend on whether you hold all three Cursed Souls.", href);
    if (s.goal === "riveder-le-stelle") return s.souls === "3" ? plan("The current door branch leads to COCYTUS", "Do not open the door expecting RIVEDER LE STELLE with all three souls. Check your available save and ending options first.", href, "No automatic removal of a Cursed Soul or guaranteed save recovery is assumed.") : plan("Open the door", "With both recovered keys and fewer than three Cursed Souls, choose I want to open the door.", href);
    if (s.souls === "3") return plan("Open the door with all three Cursed Souls", "Return to Femme at the stool with both recovered keys and choose I want to open the door to reach COCYTUS.", href, "This is the ending that unlocks I'm In, not the ordinary COCYTUS achievement.");
    if (s.candles !== "remaining") return plan("Prepare a spare candle", "Check your lives before deliberately losing. You need a candle to reach the restroom and collect the next Cursed Soul.", href, s.riveder !== "yes" ? "If you also want RIVEDER LE STELLE, obtain it before collecting the third soul." : undefined);
    return plan("Complete the Cursed Soul set", `You report ${s.souls} of 3 souls. Lose with a candle remaining and swallow the next soul at the restroom mirror. After each defeat, check your remaining candles before attempting the next loss. Once you have all three souls and both recovered keys, open the door.`, href, s.riveder !== "yes" ? "If you also want RIVEDER LE STELLE, collect it before swallowing Cursed Soul III. Recheck restored state after that ending." : undefined);
  }
  // The remaining targets are the final Level 4 choices (including the route to the post-story mode).
  const happy = s.goal === "paradise-lost" || s.goal === "a-toast-to-hell";
  if (s.stage === "final") return plan(happy ? "Choose Keep Toasting" : "Choose Close Hell", happy ? "Select the right glass and confirm with I'm sure. PARADISE LOST unlocks 99 Showdowns in Hell." : "Select the left glass and confirm with I'm sure to obtain GODDESS REGAINED.", happy ? "#paradise-lost" : "#goddess-regained");
  if (s.stage === "4") return plan("Complete Level 4", `Win the remaining matches until the final glass choice appears. Choose ${happy ? "Keep Toasting (right)" : "Close Hell (left)"}.`, href);
  if (s.stage === "1" || s.stage === "2") return early(s.stage,href);
  if (s.recovered !== "yes") return recovery(s,href) ?? restore(href);
  if (s.fragment !== "yes") return fragmentStep(s,"#goddess-fragment");
  return plan("Close Hell and enter Level 4", "Choose I want to close Hell, then Swallow the pain of reality. Win three matches in Level 4 and select your target glass.", "#close-hell");
}

function Choice({ label, value, options, onChange }: { label: string; value: string; options: readonly (readonly [string,string])[]; onChange: (v: string) => void }) {
  return <label className="block min-w-0 space-y-1 text-sm"><span>{label}</span><select className={control} value={value} onChange={e => onChange(e.target.value)}>{options.map(([v,l]) => <option key={v} value={v}>{l}</option>)}</select></label>;
}
const yesNo = [["unknown","Not sure"],["yes","Yes"],["no","No"]] as const;
const count = [["unknown","Not sure"],["0","0"],["1","1"],["2","2"],["3","3"]] as const;
const stages = [["unknown","Not sure"],["1","Level 1"],["2","Level 2"],["3","Level 3"],["4","Level 4"],["final","Final glass choice"],["post","After an ending / title screen"],["5","99 Showdowns in Hell"]] as const;

export default function EndingRoutePlanner() {
  const id = useId();
  const [state,setState] = useState<RouteState>(initialRoute);
  const update = <K extends keyof RouteState>(key:K,value:RouteState[K]) => setState(s => ({...s,[key]:value}));
  const next = getEndingPlan(state);
  const door = ["riveder-le-stelle","cocytus","behold-hell-is-within-you"].includes(state.goal);
  const final = ["goddess-regained","paradise-lost","a-toast-to-hell"].includes(state.goal);
  const room = ["lussuria","pandoras-box"].includes(state.goal);
  return <section className="not-prose my-8 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm sm:p-6" aria-labelledby={`${id}-title`}>
    <div className="flex flex-wrap items-center justify-between gap-2"><h3 id={`${id}-title`} className="text-lg font-semibold">Ending Route Planner</h3><button type="button" className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-600" onClick={() => setState(initialRoute)}>Reset</button></div>
    <p className="mt-1 text-sm text-slate-600">Choose an ending and report your current game state. This planner suggests your next action, not a guaranteed shortest route. Spoilers follow.</p>
    <div className="my-4 space-y-3">
      <Choice label="Target ending" value={state.goal} options={goals} onChange={v => setState(s => ({ ...s, goal:v as Goal, completed:false }))}/>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={state.completed} onChange={e => update("completed", e.target.checked)}/>Already collected this ending</label>
      {!state.completed && <>
        <Choice label="Current story progress" value={state.stage} options={stages} onChange={v => setState(s => ({ ...s, stage:v as Stage, recovered:"unknown", fragment:"unknown", room:"unknown", souls:"unknown", paintings:"unknown", candles:"unknown" }))}/>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {(door || final) && state.stage === "3" && <Choice label="Both keys recovered in Level 3?" value={state.recovered} options={yesNo} onChange={v=>update("recovered",v as Answer)}/>}
          {(final || state.goal === "behold-hell-is-within-you") && state.stage === "3" && <Choice label="Currently hold Goddess Fragment?" value={state.fragment} options={yesNo} onChange={v=>update("fragment",v as Answer)}/>}
          {door && state.stage === "3" && <><Choice label="Cursed Souls currently held" value={state.souls} options={count} onChange={v=>update("souls",v as Count)}/><Choice label="Already seen RIVEDER LE STELLE?" value={state.riveder} options={yesNo} onChange={v=>update("riveder",v as Answer)}/></>}
          {((room && ["3","4"].includes(state.stage)) || (final && state.stage === "3" && state.fragment !== "yes")) && <Choice label="Completed One Night visits (if known)" value={state.room} options={count} onChange={v=>update("room",v as Count)}/>}
          {state.goal === "pandoras-box" && ["3","4","final"].includes(state.stage) && <Choice label="Paintings examined in order" value={state.paintings} options={count} onChange={v=>update("paintings",v as Count)}/>}
          {(state.goal === "darling-died" || state.goal === "perdition" || (state.goal === "cocytus" && state.stage === "3" && state.souls !== "3")) && <Choice label="Current candles" value={state.candles} options={[["unknown","Not sure"],["none","None"],["remaining","At least one"]]} onChange={v=>update("candles",v as RouteState["candles"])}/>}
          {state.goal === "a-toast-to-hell" && <Choice label="Already seen PARADISE LOST?" value={state.paradise} options={yesNo} onChange={v=>update("paradise",v as Answer)}/>}
        </div>
      </>}
    </div>
    <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm" aria-live="polite"><p className="text-xs font-medium text-slate-600">Next action</p><p className="font-semibold">{next.title}</p><p>{next.detail}</p>{next.caution && <p className="border-l-2 border-amber-400 pl-3 text-slate-700">{next.caution}</p>}<a className="inline-block font-medium text-sky-800 underline underline-offset-2" href={next.href}>View the relevant steps</a></div>
    <p className="mt-3 text-xs text-slate-600">Recheck your current state after Continue, New Game or an ending. This tool does not read your save or infer persistent counters.</p>
  </section>;
}
