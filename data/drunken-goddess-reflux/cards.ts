import type { CardRecord } from "./types";

export const cards: CardRecord[] = [
  {
    "id": "check",
    "name": "Check",
    "kind": "playable",
    "role": "Information",
    "summary": "Inspect a hidden glass",
    "bestUse": "Locate safe pours or a target for a multiplier",
    "levels": [
      {
        "tier": 1,
        "requirement": {
          "mode": "fixed",
          "value": 1
        },
        "effect": "Reveal one glass",
        "extraRevealChancePercent": 0
      },
      {
        "tier": 2,
        "requirement": {
          "mode": "fixed",
          "value": 13
        },
        "effect": "Reveal one; 30% chance of another",
        "extraRevealChancePercent": 30
      },
      {
        "tier": 3,
        "requirement": {
          "mode": "fixed",
          "value": 25
        },
        "effect": "Reveal one; 60% chance of another",
        "extraRevealChancePercent": 60
      },
      {
        "tier": 4,
        "requirement": {
          "mode": "fixed",
          "value": 37
        },
        "effect": "Reveal one; 90% chance of another",
        "extraRevealChancePercent": 90
      }
    ],
    "upgradeGroup": "Lost",
    "liquorId": null,
    "endsPreparation": false,
    "durationTurns": null
  },
  {
    "id": "double-fist",
    "name": "Double-Fist",
    "kind": "playable",
    "role": "Control",
    "summary": "Choose two glasses for yourself",
    "bestUse": "Leave one strong glass for Femme",
    "levels": [
      {
        "tier": 1,
        "requirement": {
          "mode": "fixed",
          "value": 2
        },
        "effect": "Select two glasses",
        "halveChancePercent": 0
      },
      {
        "tier": 2,
        "requirement": {
          "mode": "fixed",
          "value": 14
        },
        "effect": "Select two; 10% chance to halve ABV",
        "halveChancePercent": 10
      },
      {
        "tier": 3,
        "requirement": {
          "mode": "fixed",
          "value": 26
        },
        "effect": "Select two; 25% chance to halve ABV",
        "halveChancePercent": 25
      },
      {
        "tier": 4,
        "requirement": {
          "mode": "fixed",
          "value": 38
        },
        "effect": "Select two; 50% chance to halve ABV",
        "halveChancePercent": 50
      }
    ],
    "upgradeGroup": "Lost",
    "liquorId": null,
    "endsPreparation": true,
    "durationTurns": null
  },
  {
    "id": "cool-off",
    "name": "Cool Off",
    "kind": "playable",
    "role": "Defense",
    "summary": "Lower current Intoxication and its maximum",
    "bestUse": "Gain breathing room at the cost of future tolerance",
    "levels": [
      {
        "tier": 1,
        "requirement": {
          "mode": "fixed",
          "value": 2
        },
        "effect": "Current −8; maximum −3",
        "currentReduction": 8,
        "maxReduction": 3
      },
      {
        "tier": 2,
        "requirement": {
          "mode": "fixed",
          "value": 14
        },
        "effect": "Current −8; maximum −2",
        "currentReduction": 8,
        "maxReduction": 2
      },
      {
        "tier": 3,
        "requirement": {
          "mode": "fixed",
          "value": 26
        },
        "effect": "Current −8; maximum −1",
        "currentReduction": 8,
        "maxReduction": 1
      },
      {
        "tier": 4,
        "requirement": {
          "mode": "fixed",
          "value": 38
        },
        "effect": "Current −10; maximum −1",
        "currentReduction": 10,
        "maxReduction": 1
      }
    ],
    "upgradeGroup": "Lost",
    "liquorId": null,
    "endsPreparation": false,
    "durationTurns": null
  },
  {
    "id": "demons-blessing",
    "name": "Demon's Blessing",
    "kind": "playable",
    "role": "Offense",
    "summary": "Multiply the ABV of one glass",
    "bestUse": "Build a finishing drink or reach 99 ABV",
    "levels": [
      {
        "tier": 1,
        "requirement": {
          "mode": "fixed",
          "value": 10
        },
        "effect": "ABV ×2",
        "multiplier": 2
      },
      {
        "tier": 2,
        "requirement": {
          "mode": "fixed",
          "value": 22
        },
        "effect": "ABV ×3",
        "multiplier": 3
      },
      {
        "tier": 3,
        "requirement": {
          "mode": "fixed",
          "value": 34
        },
        "effect": "ABV ×4",
        "multiplier": 4
      },
      {
        "tier": 4,
        "requirement": {
          "mode": "fixed",
          "value": 46
        },
        "effect": "ABV ×5",
        "multiplier": 5
      }
    ],
    "upgradeGroup": "Greedy",
    "liquorId": "mammotreau",
    "endsPreparation": false,
    "durationTurns": null
  },
  {
    "id": "bell-of-confusion",
    "name": "Bell of Confusion",
    "kind": "playable",
    "role": "Control",
    "summary": "Attempt to make Femme drink two glasses",
    "bestUse": "Combine two pours into a finishing turn",
    "levels": [
      {
        "tier": 1,
        "requirement": {
          "mode": "fixed",
          "value": 10
        },
        "effect": "Two-glass effect: 50% success",
        "successPercent": 50
      },
      {
        "tier": 2,
        "requirement": {
          "mode": "fixed",
          "value": 22
        },
        "effect": "Two-glass effect: 70% success",
        "successPercent": 70
      },
      {
        "tier": 3,
        "requirement": {
          "mode": "fixed",
          "value": 34
        },
        "effect": "Two-glass effect: 90% success",
        "successPercent": 90
      },
      {
        "tier": 4,
        "requirement": {
          "mode": "fixed",
          "value": 46
        },
        "effect": "Two-glass effect: 100% success",
        "successPercent": 100
      }
    ],
    "upgradeGroup": "Slothful",
    "liquorId": "belphemead",
    "endsPreparation": true,
    "durationTurns": null
  },
  {
    "id": "breakthrough",
    "name": "Breakthrough",
    "kind": "playable",
    "role": "Defense",
    "summary": "Break one glass and skip your own drink",
    "bestUse": "Avoid a losing selection",
    "levels": [
      {
        "tier": 1,
        "requirement": {
          "mode": "fixed",
          "value": 2
        },
        "effect": "Break a glass; skip drinking"
      },
      {
        "tier": 2,
        "requirement": {
          "mode": "fixed",
          "value": 14
        },
        "effect": "Same; 50% chance of one Check"
      },
      {
        "tier": 3,
        "requirement": {
          "mode": "fixed",
          "value": 26
        },
        "effect": "Same; gain one Check"
      },
      {
        "tier": 4,
        "requirement": {
          "mode": "fixed",
          "value": 38
        },
        "effect": "Same; gain two Checks"
      }
    ],
    "upgradeGroup": "Wrathful",
    "liquorId": "satavodka",
    "endsPreparation": true,
    "durationTurns": null
  },
  {
    "id": "doping",
    "name": "Doping",
    "kind": "playable",
    "role": "Defense",
    "summary": "Draw Demon's Liver based on glasses already drunk",
    "bestUse": "Reduce later Intoxication gains",
    "levels": [
      {
        "tier": 1,
        "requirement": {
          "mode": "fixed",
          "value": 1
        },
        "effect": "Draw matching Liver cards; each reduces gain by 1",
        "gainReduction": 1
      },
      {
        "tier": 2,
        "requirement": {
          "mode": "fixed",
          "value": 13
        },
        "effect": "Draw matching Liver cards; each reduces gain by 2",
        "gainReduction": 2
      },
      {
        "tier": 3,
        "requirement": {
          "mode": "fixed",
          "value": 25
        },
        "effect": "Draw matching Liver cards; each reduces gain by 3",
        "gainReduction": 3
      },
      {
        "tier": 4,
        "requirement": {
          "mode": "fixed",
          "value": 37
        },
        "effect": "Draw matching Liver cards; each reduces gain by 4",
        "gainReduction": 4
      }
    ],
    "upgradeGroup": "Gluttonous",
    "liquorId": "beelzebourbon",
    "endsPreparation": false,
    "durationTurns": null
  },
  {
    "id": "heaven-or-hell",
    "name": "Heaven or Hell",
    "kind": "playable",
    "role": "Control",
    "summary": "Flip to change a glass into Water or Hellspirytus",
    "bestUse": "Create a defensive or offensive pour",
    "levels": [
      {
        "tier": 1,
        "requirement": {
          "mode": "fixed",
          "value": 2
        },
        "effect": "Normal flip speed",
        "flipSpeedPercent": 100
      },
      {
        "tier": 2,
        "requirement": {
          "mode": "fixed",
          "value": 14
        },
        "effect": "50% of normal flip speed",
        "flipSpeedPercent": 50
      },
      {
        "tier": 3,
        "requirement": {
          "mode": "fixed",
          "value": 26
        },
        "effect": "25% of normal flip speed",
        "flipSpeedPercent": 25
      },
      {
        "tier": 4,
        "requirement": {
          "mode": "fixed",
          "value": 38
        },
        "effect": "10% of normal flip speed",
        "flipSpeedPercent": 10
      }
    ],
    "upgradeGroup": "Prideful",
    "liquorId": "lucifabsinthe",
    "endsPreparation": false,
    "durationTurns": null
  },
  {
    "id": "pukey-kiss",
    "name": "Pukey Kiss",
    "kind": "playable",
    "role": "Offense",
    "summary": "Redirect this turn’s incoming Intoxication to Femme",
    "bestUse": "Use a strong glass while avoiding its gain; obtain the Goddess Fragment",
    "levels": [
      {
        "tier": 1,
        "requirement": {
          "mode": "relative",
          "belowMax": 4
        },
        "effect": "Redirect gain; next hand empty",
        "nextHandChecks": 0
      },
      {
        "tier": 2,
        "requirement": {
          "mode": "relative",
          "belowMax": 3
        },
        "effect": "Redirect gain; next hand contains only 1 Check",
        "nextHandChecks": 1
      },
      {
        "tier": 3,
        "requirement": {
          "mode": "relative",
          "belowMax": 2
        },
        "effect": "Redirect gain; next hand contains only 2 Checks",
        "nextHandChecks": 2
      },
      {
        "tier": 4,
        "requirement": {
          "mode": "relative",
          "belowMax": 1
        },
        "effect": "Redirect gain; next hand contains only 3 Checks",
        "nextHandChecks": 3
      }
    ],
    "upgradeGroup": "Lustful",
    "liquorId": "asmoretto",
    "endsPreparation": true,
    "durationTurns": null
  },
  {
    "id": "resetting-shot",
    "name": "Resetting Shot",
    "kind": "playable",
    "role": "Information",
    "summary": "Replace cards with others from the same pool",
    "bestUse": "Exchange an unsuitable hand",
    "levels": [
      {
        "tier": 1,
        "requirement": {
          "mode": "fixed",
          "value": 2
        },
        "effect": "Replace hand"
      },
      {
        "tier": 2,
        "requirement": {
          "mode": "fixed",
          "value": 14
        },
        "effect": "Replace; 25% chance of Check"
      },
      {
        "tier": 3,
        "requirement": {
          "mode": "fixed",
          "value": 26
        },
        "effect": "Replace; 50% chance of Check"
      },
      {
        "tier": 4,
        "requirement": {
          "mode": "fixed",
          "value": 38
        },
        "effect": "Replace; guaranteed Check"
      }
    ],
    "upgradeGroup": "Envious",
    "liquorId": "leviavit",
    "endsPreparation": false,
    "durationTurns": null
  },
  {
    "id": "bad-buzz",
    "name": "Bad Buzz",
    "kind": "effect",
    "role": "Penalty",
    "summary": "Increase your Intoxication gain per glass",
    "bestUse": "Account for the penalty before choosing",
    "levels": [
      {
        "tier": 1,
        "requirement": {
          "mode": "passive"
        },
        "effect": "Gain +1 per glass",
        "gainChange": 1
      },
      {
        "tier": 2,
        "requirement": {
          "mode": "passive"
        },
        "effect": "Gain +2 per glass",
        "gainChange": 2
      },
      {
        "tier": 3,
        "requirement": {
          "mode": "passive"
        },
        "effect": "Gain +3 per glass",
        "gainChange": 3
      },
      {
        "tier": 4,
        "requirement": {
          "mode": "passive"
        },
        "effect": "Gain +4 per glass",
        "gainChange": 4
      }
    ],
    "upgradeGroup": null,
    "liquorId": null,
    "endsPreparation": false,
    "durationTurns": 2
  },
  {
    "id": "demons-liver",
    "name": "Demon's Liver",
    "kind": "effect",
    "role": "Defense",
    "summary": "Reduce your Intoxication gain per glass",
    "bestUse": "Increase your margin on subsequent drinking turns",
    "levels": [
      {
        "tier": 1,
        "requirement": {
          "mode": "passive"
        },
        "effect": "Gain −1 per glass",
        "gainChange": -1
      },
      {
        "tier": 2,
        "requirement": {
          "mode": "passive"
        },
        "effect": "Gain −2 per glass",
        "gainChange": -2
      },
      {
        "tier": 3,
        "requirement": {
          "mode": "passive"
        },
        "effect": "Gain −3 per glass",
        "gainChange": -3
      },
      {
        "tier": 4,
        "requirement": {
          "mode": "passive"
        },
        "effect": "Gain −4 per glass",
        "gainChange": -4
      }
    ],
    "upgradeGroup": null,
    "liquorId": null,
    "endsPreparation": false,
    "durationTurns": 2
  }
];
