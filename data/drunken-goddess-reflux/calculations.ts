import { cards } from "./cards";
import { souls } from "./souls";
import type { CardRecord, Tier } from "./types";

export const OVERKILL_MARGIN = 10;
export const ABV_CAP = 99;
const int = (n: number) => Number.isSafeInteger(n);
const validMeter = (current: number, max: number) => int(current) && int(max) && max > 0 && current >= 0 && current < max;
export const getCard = (id: string): CardRecord | undefined => cards.find(c => c.id === id);
export type LiveThresholds = Partial<Record<Tier, number>>;
export type ActivationResult = { status: "ready"; tier: Tier; threshold: number } | { status: "unavailable" | "unknown" | "invalid"; reason: string };

/** Normal estimates are not an automatic live Pukey Kiss formula. */
export function referenceThreshold(cardId: string, tier: Tier, max: number): number | null {
  if (!int(max) || max <= 0) return null;
  const r = getCard(cardId)?.levels.find(l => l.tier === tier)?.requirement;
  return !r || r.mode === "passive" ? null : r.mode === "fixed" ? r.value : max >= r.belowMax ? max - r.belowMax : null;
}

/** Live thresholds are the numbers shown in-game; no inferred stacking of modifiers.
 * A manually selected modified mode needs a threshold for every unlocked tier.
 * Pukey Kiss always requires live threshold data, including in normal mode.
 */
export function effectiveTier(input: { cardId: string; unlockedTier: number; current: number; max: number; modified?: boolean; liveThresholds?: LiveThresholds }): ActivationResult {
  const c = getCard(input.cardId);
  if (!c || c.kind !== "playable" || !validMeter(input.current,input.max) || !int(input.unlockedTier) || input.unlockedTier < 0 || input.unlockedTier > 4)
    return { status:"invalid", reason:"Enter a playable card, a valid meter and its unlocked level." };
  if (input.unlockedTier === 0) return { status:"unavailable", reason:"This card is not unlocked." };
  const live = input.modified === true || c.id === "pukey-kiss" || input.liveThresholds !== undefined;
  const available = c.levels.filter(l => l.tier <= input.unlockedTier);
  const thresholds = available.map(l => ({tier:l.tier, threshold: live ? input.liveThresholds?.[l.tier] : referenceThreshold(c.id,l.tier,input.max)}));
  if (thresholds.some(l => l.threshold == null || !int(l.threshold))) return { status:"unknown", reason:"Enter the displayed requirement for each unlocked tier; do not assume a rule combination." };
  const best = thresholds.filter(l => l.threshold! <= input.current).sort((a,b)=>b.tier-a.tier)[0];
  return best ? {status:"ready",tier:best.tier,threshold:best.threshold!} : {status:"unavailable",reason:"Current Intoxication is below the available requirements."};
}

export type UpgradeAdvice = { status:"ready"; targetTier:Tier; purchaseRequired:boolean; soulId:string|null; coins:number; threshold:number; minimumMax:number; extraMaxNeeded:number; extraCurrentNeeded:number; illustrativeVirtuePurchases:number; illustrativeVirtueCost:number } | {status:"unknown"|"invalid"; reason:string};
/** Fixed-threshold normal rules. For an already unlocked tier, report the remaining activation gap.
 * For a future tier, allow only the next purchase; a hypothetical Virtue plan is not a guarantee of availability.
 */
export function upgradeAdvice(input:{cardId:string; unlockedTier:number; current:number; max:number; modified?:boolean; targetTier?:Tier}): UpgradeAdvice {
  const c=getCard(input.cardId);
  if (!c || c.kind!=="playable" || !validMeter(input.current,input.max) || !int(input.unlockedTier) || input.unlockedTier<0 || input.unlockedTier>4) return {status:"invalid",reason:"Invalid card, unlocked level or meter."};
  if(input.modified || c.id==="pukey-kiss") return {status:"unknown",reason:"The threshold is dynamic or modified; use the live card. Raising the maximum can also raise a relative requirement."};
  const targetTier=input.targetTier??Math.min(input.unlockedTier+1,4) as Tier;
  if(!int(targetTier)||targetTier<1||targetTier>4||targetTier>input.unlockedTier+1)return {status:"invalid",reason:"Choose an unlocked tier or the next upgrade."};
  const req=c.levels[targetTier-1]?.requirement;
  const purchaseRequired=targetTier>input.unlockedTier;
  const soul=purchaseRequired?souls.find(s=>s.unlocksTier===targetTier && s.cardIds?.includes(c.id)):undefined;
  if((purchaseRequired&&!soul)||!req||req.mode!=="fixed")return {status:"unknown",reason:"Check whether the basic card or its next soul is available."};
  const minimumMax=req.value+1, extraMaxNeeded=Math.max(0,minimumMax-input.max);
  const virtue=souls.find(s=>s.group==="virtue");
  if(!virtue?.maxGain)return {status:"unknown",reason:"No maximum-increase reference available."};
  const illustrativeVirtuePurchases=Math.ceil(extraMaxNeeded/virtue.maxGain);
  return {status:"ready",targetTier,purchaseRequired,soulId:soul?.id??null,coins:soul?.cost??0,threshold:req.value,minimumMax,extraMaxNeeded,extraCurrentNeeded:Math.max(0,req.value-input.current),illustrativeVirtuePurchases,illustrativeVirtueCost:illustrativeVirtuePurchases*virtue.cost};
}

export type GlassPreview = {status:"ready"; abv:number; multiplier:number; effectiveTier:Tier|null} | {status:"invalid"|"unknown"|"unavailable"; reason:string};
/** Positive-glass multiplication under unchanged normal requirements.
 * Negative base values may pass through without Blessing. The signed multiplier/floor behavior is not asserted.
 * Does not assume cards are in hand, a rule is affordable, or a glass is selected.
 */
export function blessingPreview(input:{abv:number; copies:number; current:number; max:number; unlockedTier:number; modified?:boolean}): GlassPreview {
  if(!int(input.abv)||input.abv>ABV_CAP||!int(input.copies)||input.copies<0||input.copies>99||!validMeter(input.current,input.max)||!int(input.unlockedTier)||input.unlockedTier<0||input.unlockedTier>4) return {status:"invalid",reason:"Enter a displayed integer ABV, valid meter, unlocked tier and card count."};
  if(input.copies===0) return {status:"ready",abv:input.abv,multiplier:1,effectiveTier:null};
  if(input.modified || input.abv<0) return {status:"unknown",reason:"Use the actual displayed glass after applying the effects; negative multiplication and rule ordering are not modeled."};
  const level=effectiveTier({cardId:"demons-blessing",current:input.current,max:input.max,unlockedTier:input.unlockedTier});
  if(level.status!=="ready") return {status:level.status,reason:level.reason};
  const mult=getCard("demons-blessing")!.levels[level.tier-1].multiplier!;
  let abv=input.abv;
  for(let i=0;i<input.copies;i++) abv=Math.min(ABV_CAP,abv*mult);
  return {status:"ready",abv,multiplier:mult,effectiveTier:level.tier};
}

export function thresholds(playerCurrent:number,playerMax:number,femmeCurrent:number,femmeMax:number) {
  if(!validMeter(playerCurrent,playerMax)||!validMeter(femmeCurrent,femmeMax)||!int(femmeMax+OVERKILL_MARGIN)) return null;
  return {safePlayerGain:playerMax-playerCurrent-1,normalGainNeeded:femmeMax-femmeCurrent,overkillGainNeeded:femmeMax+OVERKILL_MARGIN-femmeCurrent};
}
export type TurnPreview = {status:"ready"; result:"overkill"|"win"|"loss"|"draw"|"continues"; playerAfter:number; femmeAfter:number} | {status:"unknown"|"invalid";reason:string};
/** Gains must be effective NET gains at the point of normal win/loss evaluation.
 * No automatic effects for Last Call, Demon's Decree, Pukey Kiss, Bad Buzz, Liver, or mixed rules.
 * Do not use sum-only calculations when intermediate ordering can affect a turn.
 */
export function normalTurn(input:{playerCurrent:number;playerMax:number;femmeCurrent:number;femmeMax:number;playerGain:number;femmeGain:number;activeRuleIds?:string[]}):TurnPreview {
  const {playerCurrent,playerMax,femmeCurrent,femmeMax,playerGain,femmeGain}=input;
  if(!thresholds(playerCurrent,playerMax,femmeCurrent,femmeMax)||!int(playerGain)||!int(femmeGain))return {status:"invalid",reason:"Use valid current/maximum values and integer effective gains."};
  if(input.activeRuleIds?.length)return {status:"unknown",reason:"Active rules can change the outcome; compare the displayed thresholds without promising a win."};
  const playerAfter=playerCurrent+playerGain, femmeAfter=femmeCurrent+femmeGain;
  if(!int(playerAfter)||!int(femmeAfter)||playerAfter<0||femmeAfter<0)return {status:"unknown",reason:"The zero-floor behavior or arithmetic range needs the actual game result."};
  const p=playerAfter>=playerMax,f=femmeAfter>=femmeMax;
  return {status:"ready",result:p&&f?"draw":p?"loss":f?(femmeAfter>=femmeMax+OVERKILL_MARGIN?"overkill":"win"):"continues",playerAfter,femmeAfter};
}

/** Optional conditional Bell/Double-Fist comparison: use actual glass values, only nonnegative ordinary pours.
 * The Bell success and Double-Fist reductions must not be assumed for a probability result.
 */
export function selectedGlassGains(glasses:number[],playerIndices:number[],femmeIndices:number[]):{playerGain:number;femmeGain:number}|null {
  if(glasses.length!==3 || glasses.some(v=>!int(v)||v<0||v>ABV_CAP))return null;
  const used=[...playerIndices,...femmeIndices];
  if(!used.length||used.some(i=>!int(i)||i<0||i>=3)||new Set(used).size!==used.length)return null;
  if(!((playerIndices.length===1&&femmeIndices.length===1)||(playerIndices.length===1&&femmeIndices.length===2)||(playerIndices.length===2&&femmeIndices.length===1)))return null;
  return {playerGain:playerIndices.reduce((n,i)=>n+glasses[i],0),femmeGain:femmeIndices.reduce((n,i)=>n+glasses[i],0)};
}
