import type { LiquorRecord } from "./types";

export const liquors: LiquorRecord[] = [
  {
    "id": "hellmouth",
    "name": "Hellmouth",
    "baseAbv": 1,
    "kind": "basic",
    "availability": "Ordinary drink pool",
    "cardId": null,
    "soulId": null
  },
  {
    "id": "hellquila",
    "name": "Hellquila",
    "baseAbv": 5,
    "kind": "basic",
    "availability": "Ordinary drink pool",
    "cardId": null,
    "soulId": null
  },
  {
    "id": "water",
    "name": "Water",
    "baseAbv": -3,
    "kind": "special",
    "availability": "Water Chaser, Armageddon or Heaven or Hell",
    "cardId": null,
    "soulId": null
  },
  {
    "id": "hellspirytus",
    "name": "Hellspirytus",
    "baseAbv": 9,
    "kind": "special",
    "availability": "Hellspirytus, Armageddon or Heaven or Hell",
    "cardId": null,
    "soulId": null
  },
  {
    "id": "lucifabsinthe",
    "name": "Lucifabsinthe",
    "baseAbv": 1,
    "kind": "house-special",
    "availability": "Prideful Soul I",
    "cardId": "heaven-or-hell",
    "soulId": "prideful-soul-i"
  },
  {
    "id": "belphemead",
    "name": "Belphemead",
    "baseAbv": 1,
    "kind": "house-special",
    "availability": "Slothful Soul I",
    "cardId": "bell-of-confusion",
    "soulId": "slothful-soul-i"
  },
  {
    "id": "asmoretto",
    "name": "Asmoretto",
    "baseAbv": 1,
    "kind": "house-special",
    "availability": "Lustful Soul I",
    "cardId": "pukey-kiss",
    "soulId": "lustful-soul-i"
  },
  {
    "id": "satavodka",
    "name": "Satavodka",
    "baseAbv": 5,
    "kind": "house-special",
    "availability": "Wrathful Soul I",
    "cardId": "breakthrough",
    "soulId": "wrathful-soul-i"
  },
  {
    "id": "mammotreau",
    "name": "Mammotreau",
    "baseAbv": 5,
    "kind": "house-special",
    "availability": "Greedy Soul I",
    "cardId": "demons-blessing",
    "soulId": "greedy-soul-i"
  },
  {
    "id": "leviavit",
    "name": "Leviavit",
    "baseAbv": 5,
    "kind": "house-special",
    "availability": "Envious Soul I",
    "cardId": "resetting-shot",
    "soulId": "envious-soul-i"
  },
  {
    "id": "beelzebourbon",
    "name": "Beelzebourbon",
    "baseAbv": 5,
    "kind": "house-special",
    "availability": "Gluttonous Soul I",
    "cardId": "doping",
    "soulId": "gluttonous-soul-i"
  },
  {
    "id": "astaquila",
    "name": "Astaquila",
    "baseAbv": null,
    "kind": "rule-special",
    "availability": "Astaquila rule; ABV follows Femme’s halved Intoxication",
    "cardId": null,
    "soulId": null
  }
];
