import type { SoulRecord } from "./types";

export const souls: SoulRecord[] = [
  {
    "id": "prideful-soul-i",
    "name": "Prideful Soul I",
    "group": "sin",
    "cost": 50,
    "effect": "Add Lucifabsinthe to the drink pool; drinking it gives Heaven or Hell on the next draw.",
    "acquisition": "Find a glowing object during bar exploration after a win.",
    "family": "Prideful",
    "rank": 1,
    "prerequisiteId": null,
    "cardIds": [
      "heaven-or-hell"
    ],
    "liquorId": "lucifabsinthe",
    "unlocksTier": 1,
    "duration": null
  },
  {
    "id": "prideful-soul-ii",
    "name": "Prideful Soul II",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.2 of Heaven or Hell when its activation threshold is met.",
    "acquisition": "Swallow Prideful Soul I first; explore the bar for the next rank.",
    "family": "Prideful",
    "rank": 2,
    "prerequisiteId": "prideful-soul-i",
    "cardIds": [
      "heaven-or-hell"
    ],
    "liquorId": "lucifabsinthe",
    "unlocksTier": 2,
    "duration": null
  },
  {
    "id": "prideful-soul-iii",
    "name": "Prideful Soul III",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.3 of Heaven or Hell when its activation threshold is met.",
    "acquisition": "Swallow Prideful Soul II first; explore the bar for the next rank.",
    "family": "Prideful",
    "rank": 3,
    "prerequisiteId": "prideful-soul-ii",
    "cardIds": [
      "heaven-or-hell"
    ],
    "liquorId": "lucifabsinthe",
    "unlocksTier": 3,
    "duration": null
  },
  {
    "id": "prideful-soul-iv",
    "name": "Prideful Soul IV",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.MAX of Heaven or Hell when its activation threshold is met.",
    "acquisition": "Swallow Prideful Soul III first; explore the bar for the next rank.",
    "family": "Prideful",
    "rank": 4,
    "prerequisiteId": "prideful-soul-iii",
    "cardIds": [
      "heaven-or-hell"
    ],
    "liquorId": "lucifabsinthe",
    "unlocksTier": 4,
    "duration": null
  },
  {
    "id": "prideful-soul-v",
    "name": "Prideful Soul V",
    "group": "sin",
    "cost": 50,
    "effect": "Make Lucifabsinthe more likely during the next round.",
    "acquisition": "Swallow Prideful Soul IV first; explore the bar for the next rank.",
    "family": "Prideful",
    "rank": 5,
    "prerequisiteId": "prideful-soul-iv",
    "cardIds": [
      "heaven-or-hell"
    ],
    "liquorId": "lucifabsinthe",
    "unlocksTier": null,
    "duration": "next-round"
  },
  {
    "id": "slothful-soul-i",
    "name": "Slothful Soul I",
    "group": "sin",
    "cost": 50,
    "effect": "Add Belphemead to the drink pool; drinking it gives Bell of Confusion on the next draw.",
    "acquisition": "Find a glowing object during bar exploration after a win.",
    "family": "Slothful",
    "rank": 1,
    "prerequisiteId": null,
    "cardIds": [
      "bell-of-confusion"
    ],
    "liquorId": "belphemead",
    "unlocksTier": 1,
    "duration": null
  },
  {
    "id": "slothful-soul-ii",
    "name": "Slothful Soul II",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.2 of Bell of Confusion when its activation threshold is met.",
    "acquisition": "Swallow Slothful Soul I first; explore the bar for the next rank.",
    "family": "Slothful",
    "rank": 2,
    "prerequisiteId": "slothful-soul-i",
    "cardIds": [
      "bell-of-confusion"
    ],
    "liquorId": "belphemead",
    "unlocksTier": 2,
    "duration": null
  },
  {
    "id": "slothful-soul-iii",
    "name": "Slothful Soul III",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.3 of Bell of Confusion when its activation threshold is met.",
    "acquisition": "Swallow Slothful Soul II first; explore the bar for the next rank.",
    "family": "Slothful",
    "rank": 3,
    "prerequisiteId": "slothful-soul-ii",
    "cardIds": [
      "bell-of-confusion"
    ],
    "liquorId": "belphemead",
    "unlocksTier": 3,
    "duration": null
  },
  {
    "id": "slothful-soul-iv",
    "name": "Slothful Soul IV",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.MAX of Bell of Confusion when its activation threshold is met.",
    "acquisition": "Swallow Slothful Soul III first; explore the bar for the next rank.",
    "family": "Slothful",
    "rank": 4,
    "prerequisiteId": "slothful-soul-iii",
    "cardIds": [
      "bell-of-confusion"
    ],
    "liquorId": "belphemead",
    "unlocksTier": 4,
    "duration": null
  },
  {
    "id": "slothful-soul-v",
    "name": "Slothful Soul V",
    "group": "sin",
    "cost": 50,
    "effect": "Make Belphemead more likely during the next round.",
    "acquisition": "Swallow Slothful Soul IV first; explore the bar for the next rank.",
    "family": "Slothful",
    "rank": 5,
    "prerequisiteId": "slothful-soul-iv",
    "cardIds": [
      "bell-of-confusion"
    ],
    "liquorId": "belphemead",
    "unlocksTier": null,
    "duration": "next-round"
  },
  {
    "id": "lustful-soul-i",
    "name": "Lustful Soul I",
    "group": "sin",
    "cost": 50,
    "effect": "Add Asmoretto to the drink pool; drinking it gives Pukey Kiss on the next draw.",
    "acquisition": "Complete a first One Night visit; then look for the soul in the bar.",
    "family": "Lustful",
    "rank": 1,
    "prerequisiteId": null,
    "cardIds": [
      "pukey-kiss"
    ],
    "liquorId": "asmoretto",
    "unlocksTier": 1,
    "duration": null
  },
  {
    "id": "lustful-soul-ii",
    "name": "Lustful Soul II",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.2 of Pukey Kiss when its activation threshold is met.",
    "acquisition": "Swallow Lustful Soul I first; explore the bar for the next rank.",
    "family": "Lustful",
    "rank": 2,
    "prerequisiteId": "lustful-soul-i",
    "cardIds": [
      "pukey-kiss"
    ],
    "liquorId": "asmoretto",
    "unlocksTier": 2,
    "duration": null
  },
  {
    "id": "lustful-soul-iii",
    "name": "Lustful Soul III",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.3 of Pukey Kiss when its activation threshold is met.",
    "acquisition": "Swallow Lustful Soul II first; explore the bar for the next rank.",
    "family": "Lustful",
    "rank": 3,
    "prerequisiteId": "lustful-soul-ii",
    "cardIds": [
      "pukey-kiss"
    ],
    "liquorId": "asmoretto",
    "unlocksTier": 3,
    "duration": null
  },
  {
    "id": "lustful-soul-iv",
    "name": "Lustful Soul IV",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.MAX of Pukey Kiss when its activation threshold is met.",
    "acquisition": "Swallow Lustful Soul III first; explore the bar for the next rank.",
    "family": "Lustful",
    "rank": 4,
    "prerequisiteId": "lustful-soul-iii",
    "cardIds": [
      "pukey-kiss"
    ],
    "liquorId": "asmoretto",
    "unlocksTier": 4,
    "duration": null
  },
  {
    "id": "lustful-soul-v",
    "name": "Lustful Soul V",
    "group": "sin",
    "cost": 50,
    "effect": "Make Asmoretto more likely during the next round.",
    "acquisition": "Swallow Lustful Soul IV first; explore the bar for the next rank.",
    "family": "Lustful",
    "rank": 5,
    "prerequisiteId": "lustful-soul-iv",
    "cardIds": [
      "pukey-kiss"
    ],
    "liquorId": "asmoretto",
    "unlocksTier": null,
    "duration": "next-round"
  },
  {
    "id": "wrathful-soul-i",
    "name": "Wrathful Soul I",
    "group": "sin",
    "cost": 50,
    "effect": "Add Satavodka to the drink pool; drinking it gives Breakthrough on the next draw.",
    "acquisition": "Find a glowing object during bar exploration after a win.",
    "family": "Wrathful",
    "rank": 1,
    "prerequisiteId": null,
    "cardIds": [
      "breakthrough"
    ],
    "liquorId": "satavodka",
    "unlocksTier": 1,
    "duration": null
  },
  {
    "id": "wrathful-soul-ii",
    "name": "Wrathful Soul II",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.2 of Breakthrough when its activation threshold is met.",
    "acquisition": "Swallow Wrathful Soul I first; explore the bar for the next rank.",
    "family": "Wrathful",
    "rank": 2,
    "prerequisiteId": "wrathful-soul-i",
    "cardIds": [
      "breakthrough"
    ],
    "liquorId": "satavodka",
    "unlocksTier": 2,
    "duration": null
  },
  {
    "id": "wrathful-soul-iii",
    "name": "Wrathful Soul III",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.3 of Breakthrough when its activation threshold is met.",
    "acquisition": "Swallow Wrathful Soul II first; explore the bar for the next rank.",
    "family": "Wrathful",
    "rank": 3,
    "prerequisiteId": "wrathful-soul-ii",
    "cardIds": [
      "breakthrough"
    ],
    "liquorId": "satavodka",
    "unlocksTier": 3,
    "duration": null
  },
  {
    "id": "wrathful-soul-iv",
    "name": "Wrathful Soul IV",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.MAX of Breakthrough when its activation threshold is met.",
    "acquisition": "Swallow Wrathful Soul III first; explore the bar for the next rank.",
    "family": "Wrathful",
    "rank": 4,
    "prerequisiteId": "wrathful-soul-iii",
    "cardIds": [
      "breakthrough"
    ],
    "liquorId": "satavodka",
    "unlocksTier": 4,
    "duration": null
  },
  {
    "id": "wrathful-soul-v",
    "name": "Wrathful Soul V",
    "group": "sin",
    "cost": 50,
    "effect": "Make Satavodka more likely during the next round.",
    "acquisition": "Swallow Wrathful Soul IV first; explore the bar for the next rank.",
    "family": "Wrathful",
    "rank": 5,
    "prerequisiteId": "wrathful-soul-iv",
    "cardIds": [
      "breakthrough"
    ],
    "liquorId": "satavodka",
    "unlocksTier": null,
    "duration": "next-round"
  },
  {
    "id": "greedy-soul-i",
    "name": "Greedy Soul I",
    "group": "sin",
    "cost": 50,
    "effect": "Add Mammotreau to the drink pool; drinking it gives Demon's Blessing on the next draw.",
    "acquisition": "Find a glowing object during bar exploration after a win.",
    "family": "Greedy",
    "rank": 1,
    "prerequisiteId": null,
    "cardIds": [
      "demons-blessing"
    ],
    "liquorId": "mammotreau",
    "unlocksTier": 1,
    "duration": null
  },
  {
    "id": "greedy-soul-ii",
    "name": "Greedy Soul II",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.2 of Demon's Blessing when its activation threshold is met.",
    "acquisition": "Swallow Greedy Soul I first; explore the bar for the next rank.",
    "family": "Greedy",
    "rank": 2,
    "prerequisiteId": "greedy-soul-i",
    "cardIds": [
      "demons-blessing"
    ],
    "liquorId": "mammotreau",
    "unlocksTier": 2,
    "duration": null
  },
  {
    "id": "greedy-soul-iii",
    "name": "Greedy Soul III",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.3 of Demon's Blessing when its activation threshold is met.",
    "acquisition": "Swallow Greedy Soul II first; explore the bar for the next rank.",
    "family": "Greedy",
    "rank": 3,
    "prerequisiteId": "greedy-soul-ii",
    "cardIds": [
      "demons-blessing"
    ],
    "liquorId": "mammotreau",
    "unlocksTier": 3,
    "duration": null
  },
  {
    "id": "greedy-soul-iv",
    "name": "Greedy Soul IV",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.MAX of Demon's Blessing when its activation threshold is met.",
    "acquisition": "Swallow Greedy Soul III first; explore the bar for the next rank.",
    "family": "Greedy",
    "rank": 4,
    "prerequisiteId": "greedy-soul-iii",
    "cardIds": [
      "demons-blessing"
    ],
    "liquorId": "mammotreau",
    "unlocksTier": 4,
    "duration": null
  },
  {
    "id": "greedy-soul-v",
    "name": "Greedy Soul V",
    "group": "sin",
    "cost": 50,
    "effect": "Make Mammotreau more likely during the next round.",
    "acquisition": "Swallow Greedy Soul IV first; explore the bar for the next rank.",
    "family": "Greedy",
    "rank": 5,
    "prerequisiteId": "greedy-soul-iv",
    "cardIds": [
      "demons-blessing"
    ],
    "liquorId": "mammotreau",
    "unlocksTier": null,
    "duration": "next-round"
  },
  {
    "id": "envious-soul-i",
    "name": "Envious Soul I",
    "group": "sin",
    "cost": 50,
    "effect": "Add Leviavit to the drink pool; drinking it gives Resetting Shot on the next draw.",
    "acquisition": "Unlock four other House Specials; then look for the soul in the bar.",
    "family": "Envious",
    "rank": 1,
    "prerequisiteId": null,
    "cardIds": [
      "resetting-shot"
    ],
    "liquorId": "leviavit",
    "unlocksTier": 1,
    "duration": null
  },
  {
    "id": "envious-soul-ii",
    "name": "Envious Soul II",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.2 of Resetting Shot when its activation threshold is met.",
    "acquisition": "Swallow Envious Soul I first; explore the bar for the next rank.",
    "family": "Envious",
    "rank": 2,
    "prerequisiteId": "envious-soul-i",
    "cardIds": [
      "resetting-shot"
    ],
    "liquorId": "leviavit",
    "unlocksTier": 2,
    "duration": null
  },
  {
    "id": "envious-soul-iii",
    "name": "Envious Soul III",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.3 of Resetting Shot when its activation threshold is met.",
    "acquisition": "Swallow Envious Soul II first; explore the bar for the next rank.",
    "family": "Envious",
    "rank": 3,
    "prerequisiteId": "envious-soul-ii",
    "cardIds": [
      "resetting-shot"
    ],
    "liquorId": "leviavit",
    "unlocksTier": 3,
    "duration": null
  },
  {
    "id": "envious-soul-iv",
    "name": "Envious Soul IV",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.MAX of Resetting Shot when its activation threshold is met.",
    "acquisition": "Swallow Envious Soul III first; explore the bar for the next rank.",
    "family": "Envious",
    "rank": 4,
    "prerequisiteId": "envious-soul-iii",
    "cardIds": [
      "resetting-shot"
    ],
    "liquorId": "leviavit",
    "unlocksTier": 4,
    "duration": null
  },
  {
    "id": "envious-soul-v",
    "name": "Envious Soul V",
    "group": "sin",
    "cost": 50,
    "effect": "Make Leviavit more likely during the next round.",
    "acquisition": "Swallow Envious Soul IV first; explore the bar for the next rank.",
    "family": "Envious",
    "rank": 5,
    "prerequisiteId": "envious-soul-iv",
    "cardIds": [
      "resetting-shot"
    ],
    "liquorId": "leviavit",
    "unlocksTier": null,
    "duration": "next-round"
  },
  {
    "id": "gluttonous-soul-i",
    "name": "Gluttonous Soul I",
    "group": "sin",
    "cost": 50,
    "effect": "Add Beelzebourbon to the drink pool; drinking it gives Doping on the next draw.",
    "acquisition": "Find a glowing object during bar exploration after a win.",
    "family": "Gluttonous",
    "rank": 1,
    "prerequisiteId": null,
    "cardIds": [
      "doping"
    ],
    "liquorId": "beelzebourbon",
    "unlocksTier": 1,
    "duration": null
  },
  {
    "id": "gluttonous-soul-ii",
    "name": "Gluttonous Soul II",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.2 of Doping when its activation threshold is met.",
    "acquisition": "Swallow Gluttonous Soul I first; explore the bar for the next rank.",
    "family": "Gluttonous",
    "rank": 2,
    "prerequisiteId": "gluttonous-soul-i",
    "cardIds": [
      "doping"
    ],
    "liquorId": "beelzebourbon",
    "unlocksTier": 2,
    "duration": null
  },
  {
    "id": "gluttonous-soul-iii",
    "name": "Gluttonous Soul III",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.3 of Doping when its activation threshold is met.",
    "acquisition": "Swallow Gluttonous Soul II first; explore the bar for the next rank.",
    "family": "Gluttonous",
    "rank": 3,
    "prerequisiteId": "gluttonous-soul-ii",
    "cardIds": [
      "doping"
    ],
    "liquorId": "beelzebourbon",
    "unlocksTier": 3,
    "duration": null
  },
  {
    "id": "gluttonous-soul-iv",
    "name": "Gluttonous Soul IV",
    "group": "sin",
    "cost": 50,
    "effect": "Unlock Lv.MAX of Doping when its activation threshold is met.",
    "acquisition": "Swallow Gluttonous Soul III first; explore the bar for the next rank.",
    "family": "Gluttonous",
    "rank": 4,
    "prerequisiteId": "gluttonous-soul-iii",
    "cardIds": [
      "doping"
    ],
    "liquorId": "beelzebourbon",
    "unlocksTier": 4,
    "duration": null
  },
  {
    "id": "gluttonous-soul-v",
    "name": "Gluttonous Soul V",
    "group": "sin",
    "cost": 50,
    "effect": "Make Beelzebourbon more likely during the next round.",
    "acquisition": "Swallow Gluttonous Soul IV first; explore the bar for the next rank.",
    "family": "Gluttonous",
    "rank": 5,
    "prerequisiteId": "gluttonous-soul-iv",
    "cardIds": [
      "doping"
    ],
    "liquorId": "beelzebourbon",
    "unlocksTier": null,
    "duration": "next-round"
  },
  {
    "id": "benevolent-soul",
    "name": "Benevolent Soul",
    "group": "virtue",
    "cost": 50,
    "effect": "Max Intoxication +5",
    "acquisition": "Bar exploration.",
    "maxGain": 5,
    "minStoryLevel": null
  },
  {
    "id": "hopeful-soul",
    "name": "Hopeful Soul",
    "group": "virtue",
    "cost": 50,
    "effect": "Max Intoxication +5",
    "acquisition": "Bar exploration from story Level 2.",
    "maxGain": 5,
    "minStoryLevel": 2
  },
  {
    "id": "faithful-soul",
    "name": "Faithful Soul",
    "group": "virtue",
    "cost": 50,
    "effect": "Max Intoxication +5",
    "acquisition": "Bar exploration from story Level 3.",
    "maxGain": 5,
    "minStoryLevel": 3
  },
  {
    "id": "just-soul",
    "name": "Just Soul",
    "group": "virtue",
    "cost": 50,
    "effect": "Max Intoxication +5",
    "acquisition": "Bar exploration from story Level 4.",
    "maxGain": 5,
    "minStoryLevel": 4
  },
  {
    "id": "prudent-soul",
    "name": "Prudent Soul",
    "group": "virtue",
    "cost": 50,
    "effect": "Max Intoxication +5",
    "acquisition": "Bar exploration from story Level 4.",
    "maxGain": 5,
    "minStoryLevel": 4
  },
  {
    "id": "courageous-soul",
    "name": "Courageous Soul",
    "group": "virtue",
    "cost": 50,
    "effect": "Max Intoxication +5",
    "acquisition": "Bar exploration from story Level 5.",
    "maxGain": 5,
    "minStoryLevel": 5
  },
  {
    "id": "disciplined-soul",
    "name": "Disciplined Soul",
    "group": "virtue",
    "cost": 50,
    "effect": "Max Intoxication +5",
    "acquisition": "Bar exploration from story Level 5.",
    "maxGain": 5,
    "minStoryLevel": 5
  },
  {
    "id": "lost-soul-i",
    "name": "Lost Soul I",
    "group": "lost",
    "cost": 50,
    "effect": "Unlock Lv.2 for Check, Double-Fist and Cool Off.",
    "acquisition": "Bar exploration; buy Lost Souls in order.",
    "rank": 1,
    "prerequisiteId": null,
    "cardIds": [
      "check",
      "double-fist",
      "cool-off"
    ],
    "unlocksTier": 2
  },
  {
    "id": "lost-soul-ii",
    "name": "Lost Soul II",
    "group": "lost",
    "cost": 50,
    "effect": "Unlock Lv.3 for Check, Double-Fist and Cool Off.",
    "acquisition": "Bar exploration; buy Lost Souls in order.",
    "rank": 2,
    "prerequisiteId": "lost-soul-i",
    "cardIds": [
      "check",
      "double-fist",
      "cool-off"
    ],
    "unlocksTier": 3
  },
  {
    "id": "lost-soul-iii",
    "name": "Lost Soul III",
    "group": "lost",
    "cost": 50,
    "effect": "Unlock Lv.MAX for Check, Double-Fist and Cool Off.",
    "acquisition": "Bar exploration; buy Lost Souls in order.",
    "rank": 3,
    "prerequisiteId": "lost-soul-ii",
    "cardIds": [
      "check",
      "double-fist",
      "cool-off"
    ],
    "unlocksTier": 4
  },
  {
    "id": "cursed-soul-i",
    "name": "Cursed Soul I",
    "group": "cursed",
    "cost": 10,
    "effect": "Max Intoxication +5; one additional free drink Change per turn.",
    "acquisition": "Restroom mirror after losing with a candle remaining; collect in order.",
    "rank": 1,
    "prerequisiteId": null,
    "maxGain": 5,
    "freeChanges": 1
  },
  {
    "id": "cursed-soul-ii",
    "name": "Cursed Soul II",
    "group": "cursed",
    "cost": 10,
    "effect": "Max Intoxication +8; one additional free drink Change per turn.",
    "acquisition": "Restroom mirror after losing with a candle remaining; collect in order.",
    "rank": 2,
    "prerequisiteId": "cursed-soul-i",
    "maxGain": 8,
    "freeChanges": 1
  },
  {
    "id": "cursed-soul-iii",
    "name": "Cursed Soul III",
    "group": "cursed",
    "cost": 10,
    "effect": "Max Intoxication +12; one additional free drink Change per turn.",
    "acquisition": "Restroom mirror after losing with a candle remaining; collect in order.",
    "rank": 3,
    "prerequisiteId": "cursed-soul-ii",
    "maxGain": 12,
    "freeChanges": 1
  },
  {
    "id": "blessed-soul",
    "name": "Blessed Soul",
    "group": "temporary",
    "cost": 50,
    "effect": "Starting hand +1; card Intoxication requirements −3.",
    "acquisition": "Bar exploration; effect applies only to the next round.",
    "duration": "next-round",
    "startingHandGain": 1,
    "thresholdDelta": -3
  },
  {
    "id": "drunkards-soul",
    "name": "Drunkard's Soul",
    "group": "temporary",
    "cost": 50,
    "effect": "Max Intoxication +6.",
    "acquisition": "Bar exploration; effect applies only to the next round.",
    "duration": "next-round",
    "maxGain": 6
  },
  {
    "id": "misers-soul",
    "name": "Miser's Soul",
    "group": "temporary",
    "cost": 50,
    "effect": "Double coins gained.",
    "acquisition": "Bar exploration; effect applies only to the next round.",
    "duration": "next-round",
    "coinGainMultiplier": 2
  },
  {
    "id": "intolerant-soul",
    "name": "Intolerant Soul",
    "group": "temporary",
    "cost": 50,
    "effect": "One extra free drink Change per turn.",
    "acquisition": "Bar exploration; effect applies only to the next round.",
    "duration": "next-round",
    "freeChanges": 1
  },
  {
    "id": "silver-soul",
    "name": "Silver Soul",
    "group": "key",
    "cost": 0,
    "effect": "Obtain the Silver Key and increase maximum hand size by 1.",
    "acquisition": "Wall mirror after the third victory in story Level 1.",
    "maxHandGain": 1,
    "minStoryLevel": 1
  },
  {
    "id": "golden-soul",
    "name": "Golden Soul",
    "group": "key",
    "cost": 0,
    "effect": "Obtain the Golden Key and increase maximum hand size by 1.",
    "acquisition": "Wall mirror after the third victory in story Level 2.",
    "maxHandGain": 1,
    "minStoryLevel": 2
  }
];
