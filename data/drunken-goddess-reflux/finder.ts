import { cards } from "./cards";
import { liquors } from "./liquors";
import { souls } from "./souls";
import { deceptions } from "./deceptions";
export type EntityKind = "card" | "liquor" | "soul" | "deception";
export type FinderItem = { id:string; kind:EntityKind; name:string; text:string; relatedNames:string[] };
const names=(ids:string[])=>[...cards,...liquors,...souls,...deceptions].filter(x=>ids.includes(x.id)).map(x=>x.name);
export const finderItems:FinderItem[]=[
  ...cards.map(c=>({id:c.id,kind:"card" as const,name:c.name,text:[c.summary,c.bestUse,...c.levels.map(l=>l.effect)].join(" "),relatedNames:[...names([c.liquorId??"",...souls.filter(s=>s.cardIds?.includes(c.id)).map(s=>s.id)]),...(c.id==="demons-liver"?["Doping"]:c.id==="doping"?["Demon's Liver"]:c.id==="bad-buzz"?["Hangover"]:[])]})),
  ...liquors.map(l=>({id:l.id,kind:"liquor" as const,name:l.name,text:`${l.availability} ${l.baseAbv===null?"variable ABV":`ABV ${l.baseAbv}`}`,relatedNames:names([l.cardId??"",l.soulId??"",...souls.filter(s=>s.liquorId===l.id).map(s=>s.id)])})),
  ...souls.map(s=>({id:s.id,kind:"soul" as const,name:s.name,text:`${s.effect} ${s.acquisition} ${s.cost} coins ${s.group}`,relatedNames:names([...(s.cardIds??[]),s.liquorId??"",s.prerequisiteId??""])})),
  ...deceptions.map(r=>({id:r.id,kind:"deception" as const,name:r.name,text:`${r.effect} ${r.response} ${r.changeCost} coins`,relatedNames:r.id==="hangover"?["Bad Buzz"]:r.id==="armageddon"?["Water","Hellspirytus"]:r.id==="water-chaser"?["Water"]:r.id==="astaquila"?["Astaquila"]:[]})),
];
const normalize=(s:string)=>s.normalize("NFKC").toLowerCase().replace(/[’']/g,"").replace(/[‐‑–—]/g,"-").trim();
export function findEntities(query:string,kind?:EntityKind):FinderItem[]{
  const terms=normalize(query).split(/\s+/).filter(Boolean);
  return finderItems.filter(x=>(!kind||x.kind===kind)&&terms.every(t=>normalize([x.name,x.text,...x.relatedNames].join(" ")).includes(t)));
}
