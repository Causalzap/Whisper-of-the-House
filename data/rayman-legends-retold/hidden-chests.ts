// Rayman Legends Retold — hidden key/chest collection data, v1.2.
// Supersedes v1.0 and the v1.1 review candidate for this dataset.
// Six recorded chests, 3 complete keys and 12 fragments (15 pickup points).
// Mystic Mesa and Mount Elysium counts/locations follow the supplied visual reconciliation.
// Retains all original v1.0 stable IDs and the original storage namespace.
// See CHEST-DATA-UPDATE-V1.2.md for evidence limits and remaining integration checks.
// No new component API or repository integration is implied.
// Sir Rayelot / Sir Rayealot remains unresolved: use the descriptive reward.

export type HiddenPickupKind = "key" | "fragment";
export interface HiddenPickup {
  id: string;
  kind: HiddenPickupKind;
  label: string;
  location: string;
  route: string;
}
export interface HiddenChest {
  id: string;
  location: string;
  route: string;
}
export interface HiddenChestRealm {
  id: string;
  name: string;
  rewardName: string | null;
  rewardHero: string | null;
  rewardDescription: string | null;
  detailHref: string;
  pickups: readonly HiddenPickup[];
  chest: HiddenChest;
}

export const raymanLegendsRetoldHiddenChestRealms: readonly HiddenChestRealm[] = [
  {
    "id": "old-teensie-kingdom",
    "name": "Old Teensie Kingdom",
    "rewardName": null,
    "rewardHero": "Rayman",
    "rewardDescription": "Armored knight outfit",
    "detailHref": "#old-teensie-kingdom",
    "pickups": [
      {
        "id": "old-teensie-kingdom-key",
        "kind": "key",
        "label": "Golden Key",
        "location": "High in the tree canopy to the right of the balloon merchant.",
        "route": "Follow the blue mushrooms toward the large tree and climb into its branches. Reach the key below a horizontal branch, beside a hanging vine."
      }
    ],
    "chest": {
      "id": "old-teensie-kingdom-chest",
      "location": "Low rock alcove above the water, with lily pads and a candle.",
      "route": "Return left from the tree. Near Ropes Course, break the bridge with a downward attack to access the waterway; swim right to the alcove and approach the chest with the key."
    }
  },
  {
    "id": "the-stinkbog",
    "name": "The Stinkbog",
    "rewardName": "Glombrox",
    "rewardHero": "Globox",
    "rewardDescription": "Blue-purple Globox outfit",
    "detailHref": "#the-stinkbog",
    "pickups": [
      {
        "id": "the-stinkbog-key",
        "kind": "key",
        "label": "Golden Key",
        "location": "Left bank of the frog pond, above a torch next to wooden boards.",
        "route": "From the green Tree of Tranquility portal, go left into the water. Leap up at the wooden bank to collect the key."
      }
    ],
    "chest": {
      "id": "the-stinkbog-chest",
      "location": "Mossy ledge at a pointed stone tower window.",
      "route": "Take the key right past the balloon merchant and bamboo platforms. Use the vine and updraft route near Castle in the Clouds - Invaded, then cross the broken walls by the narrow waterfall to reach the window ledge. Move quickly; the key is timed."
    }
  },
  {
    "id": "mystic-mesa",
    "name": "Mystic Mesa",
    "rewardName": "Victor Velour",
    "rewardHero": "Grand Minimus",
    "rewardDescription": null,
    "detailHref": "#mystic-mesa",
    "pickups": [
      {
        "id": "mystic-mesa-watermelon-fragment",
        "kind": "fragment",
        "label": "Fragment 1",
        "location": "At the right foot of the giant watermelon, beneath the slanted fork handle.",
        "route": "Go right from the night-time balloon merchant, cross the watermelon and drop beside the fork."
      },
      {
        "id": "mystic-mesa-pipe-fragment",
        "kind": "fragment",
        "label": "Fragment 2",
        "location": "On the right horizontal pipe in the underground shaft, just left of the glowing blue mushroom.",
        "route": "Enter the shaft below the blue level portal. Follow the air currents between the pipes, then move right along the horizontal pipe to collect the fragment."
      },
      {
        "id": "mystic-mesa-high-wire-fragment",
        "kind": "fragment",
        "label": "Fragment 3",
        "location": "Above the blue bounce mushroom near the left end of the first hanging chain.",
        "route": "Return toward the giant watermelon and follow the desert path to the blue bounce mushroom. Bounce up to collect the floating gold fragment near the first chain."
      },
      {
        "id": "mystic-mesa-chain-fragment",
        "kind": "fragment",
        "label": "Fragment 4",
        "location": "Beside the end post of the second hanging chain, left of the wooden tower near the large yellow star.",
        "route": "Follow the elevated chain route toward the wooden tower beside the guitar. Jump toward the fragment by the star and end post, then descend to the chest after the key assembles."
      }
    ],
    "chest": {
      "id": "mystic-mesa-chest",
      "location": "Raised wooden platform at the foot of the tower, next to a giant guitar.",
      "route": "After assembling the key, descend to the platform with the flags and guitar, then approach the chest."
    }
  },
  {
    "id": "the-iron-shell",
    "name": "The Iron Shell",
    "rewardName": "Teensie Beach",
    "rewardHero": "Grand Minimus",
    "rewardDescription": "Hawaiian-style shirt and gold crown",
    "detailHref": "#the-iron-shell",
    "pickups": [
      {
        "id": "the-iron-shell-key",
        "kind": "key",
        "label": "Golden Key",
        "location": "Top of the large red-coral rock arch below the coast near Gloo Gloo.",
        "route": "Dive from the coast near Gloo Gloo and the waterfall. Find the red-coral rock arch surrounded by round grates and wreckage. Approach the small pirate-hat crab at the top of the arch and strike it to release the key, then collect it."
      }
    ],
    "chest": {
      "id": "the-iron-shell-chest",
      "location": "Dry wooden platform in the lantern-lit chamber above the red-lit underwater pipes.",
      "route": "Carry the key around the lower left side of the coral arch into the red-lit pipe area. Surface in the chamber and approach the chest on the wooden platform."
    }
  },
  {
    "id": "mount-elysium",
    "name": "Mount Elysium",
    "rewardName": "Flaming Teensy",
    "rewardHero": "Grand Minimus",
    "rewardDescription": null,
    "detailHref": "#mount-elysium",
    "pickups": [
      {
        "id": "mount-elysium-outer-wall-fragment",
        "kind": "fragment",
        "label": "Fragment 1",
        "location": "At the projecting tip of the orange-cracked outer lava wall.",
        "route": "From the blue portal platform with white columns and drapery, cross the lava gap and run up the curved rock to its upper edge."
      },
      {
        "id": "mount-elysium-inner-wall-fragment",
        "kind": "fragment",
        "label": "Fragment 2",
        "location": "At the upper inner arch of the lava cavern below the chained portal platform.",
        "route": "Descend into the cavern, turn back at the bottom, and follow the curved orange-cracked inner wall upward."
      },
      {
        "id": "mount-elysium-lava-recess-fragment",
        "kind": "fragment",
        "label": "Fragment 3",
        "location": "Dark recess on the sloping rock on the right side of the lava chamber, below the blue portal platform and down-left of the glowing blue mushroom.",
        "route": "After collecting the inner-wall fragment, cross the lava chamber toward the sloping rock on the right. Collect the gold piece in the recess before heading back left."
      },
      {
        "id": "mount-elysium-pavilion-curtain-fragment",
        "kind": "fragment",
        "label": "Fragment 4",
        "location": "Far left of the cloud pavilion beside the translucent curtain between the white columns, near the heart sculpture.",
        "route": "Climb the left curved wall and use the yellow bounce point to return to the balloon merchant. Head left past the columns and braziers, the blue portal and the pink vortex portal. Jump left into the pavilion, then jump up beside the left column and curtain to collect the last fragment."
      }
    ],
    "chest": {
      "id": "mount-elysium-chest",
      "location": "White-column pavilion in the clouds, on the stone platform in front of the arrow-pierced heart sculpture.",
      "route": "After collecting the fourth fragment beside the curtain in the pavilion, approach the chest in front of the heart sculpture with the assembled key."
    }
  },
  {
    "id": "land-of-the-livid-dead",
    "name": "Land of the Livid Dead",
    "rewardName": "The First King",
    "rewardHero": "Grand Minimus",
    "rewardDescription": "Silver crown and green-purple outfit",
    "detailHref": "#land-of-the-livid-dead",
    "pickups": [
      {
        "id": "land-of-the-livid-dead-darkroot-fragment",
        "kind": "fragment",
        "label": "Fragment 1",
        "location": "Below the projecting stone shelf along the purple curved root near A Light in the Deep.",
        "route": "Move left of the portal. Use Fairy Radiance on the root, climb the illuminated curve, and purify the fragment before collecting it."
      },
      {
        "id": "land-of-the-livid-dead-gear-room-fragment",
        "kind": "fragment",
        "label": "Fragment 2",
        "location": "Small wooden-framed opening high in the gear room, above the moving beam.",
        "route": "Use Fairy Radiance on the corrupted gears to activate the wooden mechanisms. Reach the rotating beam, ride it up and jump into the ceiling opening."
      },
      {
        "id": "land-of-the-livid-dead-brain-bounce-pad-key-fragment",
        "kind": "fragment",
        "label": "Fragment 3",
        "location": "Inside the purple curve above the left brain-shaped bounce pad in the underground chamber.",
        "route": "Activate the corrupted root with Fairy Radiance, use the bounce pad below it to rise, then purify and collect the fragment."
      },
      {
        "id": "land-of-the-livid-dead-graveyard-fragment",
        "kind": "fragment",
        "label": "Fragment 4",
        "location": "Far left of the surface graveyard, beside a green-eyed decoration and the buried plant.",
        "route": "Use Fairy Radiance on the buried plant, perform a downward attack above it, then purify the revealed fragment before taking it."
      }
    ],
    "chest": {
      "id": "land-of-the-livid-dead-chest",
      "location": "Underground stone chamber with two white candles and a blue mushroom beside the platform.",
      "route": "Return toward Betilla and the Tree of Tranquility portal. Descend through the opening near the corrupted root and use the nearby mushroom to reach the chest."
    }
  }
];

export const RAYMAN_HIDDEN_CHESTS_STORAGE_KEY = "rayman-legends-retold-hidden-chests-v1";
export const raymanHiddenChestTotals = {
  realms: raymanLegendsRetoldHiddenChestRealms.length,
  keys: raymanLegendsRetoldHiddenChestRealms.flatMap((r) => r.pickups).filter((p) => p.kind === "key").length,
  fragments: raymanLegendsRetoldHiddenChestRealms.flatMap((r) => r.pickups).filter((p) => p.kind === "fragment").length,
  pickups: raymanLegendsRetoldHiddenChestRealms.reduce((n, r) => n + r.pickups.length, 0),
  chests: raymanLegendsRetoldHiddenChestRealms.length,
};
