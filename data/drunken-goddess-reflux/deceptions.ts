import type { DeceptionRecord } from "./types";

export const deceptions: DeceptionRecord[] = [
  {
    "id": "double",
    "name": "Double",
    "kind": "rules",
    "storyLevels": [
      1,
      2
    ],
    "changeCost": 100,
    "effect": "Drink ABV, coins earned/spent and progress toward the next Deception are doubled.",
    "response": "Recheck values after the rule activates; do not multiply the displayed value again."
  },
  {
    "id": "triple",
    "name": "Triple",
    "kind": "rules",
    "storyLevels": [
      3,
      4,
      5
    ],
    "changeCost": 100,
    "effect": "Drink ABV and coins earned/spent are tripled; another Deception comes next turn.",
    "response": "Use the larger pours for a finish, or change the rule if your own margin is too small."
  },
  {
    "id": "water-chaser",
    "name": "Water Chaser",
    "kind": "drinks",
    "storyLevels": [
      1,
      2
    ],
    "changeCost": 50,
    "effect": "Adds Water (base ABV −3) to the pool.",
    "response": "Find the negative-ABV glass to reduce incoming gain."
  },
  {
    "id": "hellspirytus",
    "name": "Hellspirytus",
    "kind": "drinks",
    "storyLevels": [
      1
    ],
    "changeCost": 100,
    "effect": "Adds Hellspirytus (base ABV 9) to the pool.",
    "response": "Locate the strongest glass before committing to a selection."
  },
  {
    "id": "astaquila",
    "name": "Astaquila",
    "kind": "drinks",
    "storyLevels": [
      3,
      4,
      5
    ],
    "changeCost": 200,
    "effect": "Halves Femme’s Intoxication and adds a drink with that reduced value as its base ABV.",
    "response": "Read the new opponent total and the actual ABV before committing.",
    "availabilityNote": "Additional prerequisites may apply."
  },
  {
    "id": "chaos-trick",
    "name": "Chaos Trick",
    "kind": "cards",
    "storyLevels": [
      1,
      2,
      3,
      4,
      5
    ],
    "changeCost": 100,
    "effect": "Replaces Drunken Deception cards in your hand randomly; Bad Buzz and Demon's Liver are excluded.",
    "response": "Check the changed hand before planning a combo."
  },
  {
    "id": "sudden-death",
    "name": "Sudden Death",
    "kind": "drinks",
    "storyLevels": [
      2,
      3,
      4,
      5
    ],
    "changeCost": 100,
    "effect": "Restricts bottle choices to drinks of ABV 5 or more.",
    "response": "If every available glass would lose, seek Breakthrough or a rule change before committing."
  },
  {
    "id": "brain-fog",
    "name": "Brain Fog",
    "kind": "cards",
    "storyLevels": [
      2,
      3,
      4,
      5
    ],
    "changeCost": 200,
    "effect": "Adds 20 to card activation requirements.",
    "response": "Check the new threshold; replace the rule if it makes your required card unreachable.",
    "thresholdDelta": 20
  },
  {
    "id": "armageddon",
    "name": "Armageddon",
    "kind": "drinks",
    "storyLevels": [
      3,
      4,
      5
    ],
    "changeCost": 200,
    "effect": "Limits the pool to Water (−3) and Hellspirytus (9) before other modifiers.",
    "response": "Use Check to identify the safe glass or a finishing target."
  },
  {
    "id": "limit",
    "name": "Limit",
    "kind": "cards",
    "storyLevels": [
      3,
      4,
      5
    ],
    "changeCost": 200,
    "effect": "Allows only one randomly selected type of Drunken Deception this turn.",
    "response": "Read the allowed type before relying on a multi-card combination."
  },
  {
    "id": "demons-decree",
    "name": "Demon's Decree",
    "kind": "rules",
    "storyLevels": [
      3,
      4,
      5
    ],
    "changeCost": 200,
    "effect": "Femme loses Intoxication equal to the ABV she drinks instead of gaining it.",
    "response": "Avoid planning a normal positive-ABV finish; consider changing the rule."
  },
  {
    "id": "last-call",
    "name": "Last Call",
    "kind": "rules",
    "storyLevels": [
      3,
      4,
      5
    ],
    "changeCost": 300,
    "effect": "Only Overkill defeats Femme; a non-Overkill excess can reset her to maximum minus 6.",
    "response": "Aim at maximum +10 and survive your own selection."
  },
  {
    "id": "hangover",
    "name": "Hangover",
    "kind": "cards",
    "storyLevels": [
      4,
      5
    ],
    "changeCost": 200,
    "effect": "Turns a random card in your hand into Bad Buzz.",
    "response": "Account for the added gain and check what remains in your hand."
  },
  {
    "id": "femmes-blessing",
    "name": "Femme's Blessing",
    "kind": "rules",
    "storyLevels": [
      4,
      5
    ],
    "changeCost": 300,
    "effect": "Your Max Intoxication falls by 10 unless your drink is stronger than Femme’s.",
    "response": "Compare both pours and the new maximum; a normally safe drink may no longer be safe."
  },
  {
    "id": "trick-tax",
    "name": "Trick Tax",
    "kind": "rules",
    "storyLevels": [
      2,
      3,
      4,
      5
    ],
    "changeCost": 200,
    "effect": "Playing Drunken Deception requires coins.",
    "response": "Check the live card cost and reserve coins for the effects you need."
  }
];
