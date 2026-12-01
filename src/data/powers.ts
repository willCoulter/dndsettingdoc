/**
 * The twelve Paths of Power: the single source for /powers and the homepage
 * PowerPaths section. Text fields may contain <em>/<strong> markup.
 * Generated from docs/powers-page-copy.md (section III); edit either, but
 * keep them in step.
 */
import type { ImageMetadata } from "astro";
import authorityImg from "../assets/authority.jpg";
import compassionImg from "../assets/compassion.jpg";
import ambitionImg from "../assets/ambition.jpg";
import zealImg from "../assets/zeal.jpg";
import vigilImg from "../assets/vigil.jpg";
import decayImg from "../assets/decay.jpg";
import creationImg from "../assets/creation.jpg";
import guileImg from "../assets/guile.jpg";
import justiceImg from "../assets/justice.jpg";
import reasonImg from "../assets/reason.jpg";
import loyaltyImg from "../assets/loyalty.jpg";
import mysteryImg from "../assets/mystery.jpg";

export interface Power {
  name: string;
  /** Action economy and frequency, e.g. "Bonus action, PB/LR" */
  use: string;
  text: string;
  options?: { label: string; text: string }[];
  passive?: string;
  /** Replaces part of the effect at 9th level */
  at9?: string;
}

export interface Path {
  id: string;
  name: string;
  epithet: string;
  color: string;
  image: ImageMetadata;
  blurb: string;
  role: string;
  gifts: Power[];
  majors: Power[];
  deep: Power[];
  apotheosis: Power[];
}

export type TierKey = "gifts" | "majors" | "deep" | "apotheosis";

export const tiers: { key: TierKey; label: string; gate: string }[] = [
  { key: "gifts", label: "Gifts", gate: "Open to anyone" },
  { key: "majors", label: "Major powers", gate: "2 Sparks in this path" },
  { key: "deep", label: "Deep power", gate: "4 Sparks in this path" },
  { key: "apotheosis", label: "Apotheosis", gate: "6 Sparks in this path · 9th level" },
];

export const paths: Path[] = [
  {
    "id": "authority",
    "image": authorityImg,
    "name": "Authority",
    "epithet": "The Shard That Stayed",
    "color": "var(--color-gold)",
    "blurb": "The shard of law, oath and rightful rule, and for an age the only one that answered. Its heirs speak, and the world treats it as binding.",
    "role": "control. Commands, fear, and refusing to fall.",
    "gifts": [
      {
        "name": "The Unbroken Word",
        "use": "Passive",
        "text": "Gain proficiency in Persuasion or Intimidation. If you already have it, gain expertise instead."
      },
      {
        "name": "Steady Hand",
        "use": "Passive",
        "text": "You and allies within 10 ft of you have advantage on saves against being frightened while you're conscious."
      },
      {
        "name": "Borrowed Crown",
        "use": "PB/LR",
        "text": "When you make a Charisma check to claim rank, permission or authority, you have advantage. On a success, the target doesn't question the claim again until it sees proof otherwise."
      }
    ],
    "majors": [
      {
        "name": "Word of Command",
        "use": "Bonus action, PB/LR",
        "at9": "two creatures.",
        "text": "One creature within 30 ft that can hear you makes a Wisdom save or obeys a one-word command on its next turn, as the <em>command</em> spell."
      },
      {
        "name": "Mantle of the Closed Seat",
        "use": "Action, 1/SR",
        "text": "Up to three creatures within 30 ft make a Wisdom save or are frightened of you until the end of your next turn."
      }
    ],
    "deep": [
      {
        "name": "The Last Verdict",
        "use": "Reaction, 1/LR",
        "text": "When you're reduced to 0 HP, drop to 1 HP instead. The creature that did it makes a Wisdom save or can't target you with attacks or harmful spells for 1 minute. It repeats the save at the end of each of its turns."
      }
    ],
    "apotheosis": [
      {
        "name": "Imperium",
        "use": "Action, 1/LR",
        "passive": "you can't be charmed or frightened.",
        "text": "Speak an edict of ten words or fewer. Each creature you choose within 60 ft that can hear and understand you makes a Wisdom save or obeys it for 1 minute. It can't be made to harm itself, and it repeats the save at the end of each of its turns and whenever it takes damage."
      }
    ]
  },
  {
    "id": "compassion",
    "image": compassionImg,
    "name": "Compassion",
    "epithet": "The Sheltering Shard",
    "color": "var(--color-verdigris)",
    "blurb": "The shard of mercy and protection. Its heirs heal what shouldn't heal, and hold a line everyone else has given up on.",
    "role": "healing and protection.",
    "gifts": [
      {
        "name": "Mending Touch",
        "use": "Bonus action, PB/LR",
        "text": "Touch a creature. It regains 1d6 + your proficiency bonus HP, and you learn what caused its wounds."
      },
      {
        "name": "A Kind Face",
        "use": "Passive",
        "text": "Advantage on Insight and Persuasion checks with creatures that are frightened, grieving or hurt."
      },
      {
        "name": "Shared Burden",
        "use": "Action, PB/LR",
        "text": "Touch a creature to end one of these conditions on it: blinded, deafened, frightened or poisoned. You suffer that condition for 1 minute instead."
      }
    ],
    "majors": [
      {
        "name": "Caltara's Mercy",
        "use": "Reaction, 1/SR",
        "text": "When a creature you can see within 30 ft drops to 0 HP, it drops to 1 HP instead."
      },
      {
        "name": "The Open Hand",
        "use": "Action, 1/LR",
        "text": "Touch up to PB creatures. For 8 hours they can't be charmed or possessed, and they have advantage on saves against being frightened."
      }
    ],
    "deep": [
      {
        "name": "The Unbroken Vigil",
        "use": "Action, 1/LR",
        "passive": "allies who spend Hit Dice during a short rest with you regain an extra 1d8 per die.",
        "text": "Up to six creatures you choose within 30 ft regain 3d8 + your Spark modifier HP, and each ends one condition on itself: charmed, frightened or poisoned."
      }
    ],
    "apotheosis": [
      {
        "name": "Sanctuary Unbroken",
        "use": "Action, 1/LR",
        "passive": "creatures you heal with a Spark power also gain temporary HP equal to your proficiency bonus.",
        "text": "For 1 minute, allies within 30 ft of you can't drop below 1 HP. When it ends, each ally still in range regains HP equal to five times your proficiency bonus."
      }
    ]
  },
  {
    "id": "ambition",
    "image": ambitionImg,
    "name": "Ambition",
    "epithet": "The Climbing Shard",
    "color": "var(--color-blood-bright)",
    "blurb": "The conviction that what you want should, eventually, become what you have. It has never once been satisfied with enough.",
    "role": "striker. Momentum from kills, and taking what others have.",
    "gifts": [
      {
        "name": "Hunger's Edge",
        "use": "PB/LR",
        "text": "When a creature damages you, you have advantage on your next attack roll against it before the end of your next turn."
      },
      {
        "name": "The First Step",
        "use": "1/SR",
        "text": "Say a goal out loud. The GM tells you one concrete next step toward it: a lead, not an answer."
      },
      {
        "name": "Worth Watching",
        "use": "Passive",
        "text": "Gain proficiency in Persuasion or Performance. Anyone you've spoken to remembers your name and face."
      }
    ],
    "majors": [
      {
        "name": "The Climbing Oath",
        "use": "Passive",
        "text": "Once per turn, when you reduce a creature to 0 HP, gain temporary HP equal to your proficiency bonus + Spark modifier, and you can move up to half your speed without provoking opportunity attacks."
      },
      {
        "name": "Eyes on the Throne",
        "use": "Action, 1/LR",
        "text": "One creature within 30 ft makes a Wisdom save. On a failure, you learn what it wants most right now. On a success, it knows you tried."
      }
    ],
    "deep": [
      {
        "name": "What I Am Owed",
        "use": "Reaction, 1/LR",
        "text": "When a creature within 60 ft regains HP, gains temporary HP, or gains a beneficial spell of 4th level or lower cast by someone else, you take it instead. The healing, the temporary HP or the spell's effect applies to you."
      }
    ],
    "apotheosis": [
      {
        "name": "The Seized Crown",
        "use": "1/LR",
        "passive": "once per turn, add your proficiency bonus to damage against a creature whose current HP is higher than yours.",
        "text": "When you reduce a creature to 0 HP, take one of its traits until your next long rest: a sense, a resistance, a movement mode or one of its actions. It uses your Spark DC and attack bonus."
      }
    ]
  },
  {
    "id": "zeal",
    "image": zealImg,
    "name": "Zeal",
    "epithet": "The Burning Shard",
    "color": "var(--color-ember-bright)",
    "blurb": "Devotion sharp enough to cut. Its heirs don't ask permission to believe, and the world has a habit of answering them anyway.",
    "role": "radiant damage and rallying allies.",
    "gifts": [
      {
        "name": "Unshaken",
        "use": "Passive",
        "text": "Advantage on saves against being charmed or frightened."
      },
      {
        "name": "Small Miracles",
        "use": "At will",
        "text": "You know the <em>thaumaturgy</em> cantrip, using your Spark ability. A flame you light with it can't be put out by nonmagical means for 24 hours."
      },
      {
        "name": "The Devoted Mark",
        "use": "Passive",
        "text": "You can tell on sight whether a creature is devoted to a faith or cause, though not which. You have advantage on Persuasion checks with anyone who shares yours."
      }
    ],
    "majors": [
      {
        "name": "Holy Fervour",
        "use": "Bonus action, PB/LR",
        "at9": "add 1d6 more.",
        "text": "For 1 minute, once per turn when you hit with an attack or damaging cantrip, add radiant damage equal to your Spark modifier."
      },
      {
        "name": "The Burning Vow",
        "use": "Action, 1/SR",
        "text": "Allies within 30 ft who can hear you gain temporary HP equal to your proficiency bonus + Spark modifier, and advantage on saves against charm and fear for 1 minute."
      }
    ],
    "deep": [
      {
        "name": "The Final Sermon",
        "use": "Action, 1/LR",
        "options": [
          {
            "label": "In battle",
            "text": "holy fire fills a 30 ft radius around you. Enemies in it make a Dexterity save, taking 6d6 radiant damage on a failure or half on a success. Allies in it gain temporary HP equal to half the damage rolled."
          },
          {
            "label": "Before a crowd",
            "text": "a Persuasion or Intimidation check you make to sway a crowd that's already wavering counts as a natural 20."
          }
        ],
        "text": "Choose one:"
      }
    ],
    "apotheosis": [
      {
        "name": "The Living Pyre",
        "use": "Bonus action, 1/LR",
        "passive": "resistance to fire and radiant damage.",
        "text": "For 1 minute, you burn with holy fire in a 20 ft aura. Allies in it add your Spark modifier to their damage and can't be charmed or frightened. Enemies who start their turn in it take 3d8 radiant damage."
      }
    ]
  },
  {
    "id": "vigil",
    "image": vigilImg,
    "name": "Vigil",
    "epithet": "The Watching Shard",
    "color": "var(--color-bronze)",
    "blurb": "The shard that never rests. Its heirs stand the post nobody relieves them from, and see what waits in the dark before it arrives.",
    "role": "defence and awareness. Initiative, guarding allies, tracking.",
    "gifts": [
      {
        "name": "The Watcher's Instinct",
        "use": "Passive",
        "text": "Add your Spark modifier to initiative. You have advantage on Perception checks to notice hidden creatures."
      },
      {
        "name": "Sleepless",
        "use": "Passive",
        "text": "You don't need sleep. You gain the benefits of a long rest from 4 hours of light activity."
      },
      {
        "name": "Stand the Post",
        "use": "Passive",
        "text": "You stay aware of your surroundings while unconscious, though you still can't act. When you keep watch, the camp can't be surprised."
      }
    ],
    "majors": [
      {
        "name": "The Long Watch",
        "use": "Reaction, PB/LR",
        "text": "When a creature you can see within 30 ft attacks an ally, it has disadvantage on the attack."
      },
      {
        "name": "The Unclosing Eye",
        "use": "Passive",
        "text": "You can't be surprised while conscious. On your first turn of a combat, you have advantage on attacks against creatures that haven't acted yet."
      }
    ],
    "deep": [
      {
        "name": "None Shall Pass Unmarked",
        "use": "Bonus action, 1/LR",
        "text": "Mark up to three creatures within 60 ft. For 1 hour you know their direction and distance, they gain no benefit from being invisible or hidden from you, and they provoke opportunity attacks from you even if they Disengage."
      }
    ],
    "apotheosis": [
      {
        "name": "The Watch Without End",
        "use": "1 minute ritual, 1/LR",
        "passive": "you get one extra reaction each round, usable only for Vigil powers or opportunity attacks.",
        "text": "Ward a place up to a quarter mile across for 24 hours. You know whenever a creature enters or leaves it, and as an action you can see and hear from any point inside it."
      }
    ]
  },
  {
    "id": "decay",
    "image": decayImg,
    "name": "Decay",
    "epithet": "The Withering Shard",
    "color": "var(--color-rot)",
    "blurb": "The right to end what has overstayed. Its heirs feel the rot beneath every gilded thing, and could hasten it if they chose to.",
    "role": "debuffs and necrotic damage. Stops healing, wears enemies down.",
    "gifts": [
      {
        "name": "Withering Touch",
        "use": "At will",
        "text": "You know the <em>chill touch</em> cantrip, using your Spark ability."
      },
      {
        "name": "The Smell of Endings",
        "use": "Passive",
        "text": "Advantage on Medicine and Insight checks to tell whether a creature is poisoned, diseased, dying or undead, and on saves against disease."
      },
      {
        "name": "Rendered Unto Dust",
        "use": "Action, 1/SR",
        "text": "Touch a nonmagical object no larger than a 5 ft cube. Rope rots through, iron rusts, a wooden door goes soft enough to push through. Food and drink you touch can spoil within the hour if you want them to."
      }
    ],
    "majors": [
      {
        "name": "Withering Grasp",
        "use": "PB/LR",
        "at9": "3d6.",
        "text": "When you hit with an attack, deal an extra 2d6 necrotic damage, and the target can't regain HP until the start of your next turn."
      },
      {
        "name": "The Last Harvest",
        "use": "Reaction, PB/LR",
        "text": "When a creature you can see within 30 ft drops to 0 HP, regain 2d8 HP."
      }
    ],
    "deep": [
      {
        "name": "The Patient Rot",
        "use": "Action, 1/LR",
        "options": [
          {
            "label": "On a creature",
            "text": "one within 60 ft makes a Constitution save. On a failure, for 1 minute it loses its damage resistances and takes 2d6 necrotic damage at the start of each of its turns. It repeats the save at the end of each of its turns."
          },
          {
            "label": "On an object",
            "text": "an object or structure you touch, no larger than a 10 ft cube, ages a century in an instant."
          }
        ],
        "text": "Choose one:"
      }
    ],
    "apotheosis": [
      {
        "name": "The Final Season",
        "use": "Action, 1/LR",
        "passive": "your necrotic damage ignores resistance.",
        "text": "Touch a creature, object or magical effect. A creature makes a Constitution save. On a failure it takes 8d10 necrotic damage and its HP maximum drops by the same amount until its next long rest. On a success it takes half and its maximum doesn't drop. An object no larger than a 10 ft cube crumbles to dust, and a spell of 5th level or lower ends."
      }
    ]
  },
  {
    "id": "creation",
    "image": creationImg,
    "name": "Creation",
    "epithet": "The Shaping Shard",
    "color": "var(--color-ember)",
    "blurb": "The hand that first drew order out of formless stuff. Its heirs shape what doesn't exist yet, and nothing in the Republic's ledgers accounts for it.",
    "role": "battlefield control and utility. Walls, cover, tools from nothing.",
    "gifts": [
      {
        "name": "Steady Hands",
        "use": "Passive",
        "text": "Gain proficiency with one set of artisan's tools, or expertise if you have it. You craft in half the usual time."
      },
      {
        "name": "The Maker's Eye",
        "use": "Passive",
        "text": "After handling an object for a minute, you know how it was made and whether it's magical, though not what it does."
      },
      {
        "name": "Seed of Something",
        "use": "At will",
        "text": "You know the <em>mending</em> cantrip. As an action, you can make a seed sprout to maturity over a minute."
      }
    ],
    "majors": [
      {
        "name": "The First Word",
        "use": "Action, PB/LR",
        "at9": "two cubes.",
        "text": "Shape a 5 ft cube of earth, stone or wood within 30 ft into a wall, a ramp, stairs or a pillar. It gives cover and lasts until destroyed."
      },
      {
        "name": "What Was Not, Now Is",
        "use": "Action, 1/SR",
        "text": "Choose one: conjure a nonmagical item worth up to 25 gp that you could carry, lasting 1 hour; or restore a broken object up to Large size to perfect condition."
      }
    ],
    "deep": [
      {
        "name": "The Shaped Field",
        "use": "Action, 1/LR",
        "text": "Reshape up to four 10 ft cubes of earth, stone or wood within 120 ft into walls, trenches, bridges or pillars. The change is permanent. Creatures in the area make a Dexterity save or fall prone and are pushed to the nearest open space."
      }
    ],
    "apotheosis": [
      {
        "name": "Let There Be",
        "use": "1 minute, 1/LR",
        "passive": "items from <em>What Was Not, Now Is</em> are permanent.",
        "text": "Make something from nothing. Either a permanent nonmagical object or structure that fits in a 20 ft cube, or a Medium construct ally that obeys you for 24 hours and uses a stat block your GM provides."
      }
    ]
  },
  {
    "id": "guile",
    "image": guileImg,
    "name": "Guile",
    "epithet": "The Veiled Shard",
    "color": "var(--color-parchment-dim)",
    "blurb": "The gift of being underestimated until it's far too late. Its heirs write the story others believe and let the truth catch up whenever it likes.",
    "role": "evasion and deception. Slipping away, redirecting harm, rewriting stories.",
    "gifts": [
      {
        "name": "Always a Way Out",
        "use": "Bonus action, PB/LR",
        "text": "Take the Disengage or Hide action. After a minute in a place, you also know its nearest exit and best hiding spot."
      },
      {
        "name": "The Practiced Lie",
        "use": "Passive",
        "text": "Gain proficiency in Deception. You have advantage on checks to keep up a story you prepared in advance."
      },
      {
        "name": "Second Set of Books",
        "use": "1/SR",
        "text": "Over 10 minutes, forge or falsify a simple document. Anyone examining it closely needs an Investigation check against your Spark DC to spot the forgery."
      }
    ],
    "majors": [
      {
        "name": "The Trap Already Sprung",
        "use": "Reaction, PB/LR",
        "text": "When a creature you can see targets you with an attack, choose another creature within 5 ft of you. The attack targets that creature instead."
      },
      {
        "name": "Borrowed Face",
        "use": "Action, 1/SR",
        "text": "For 1 hour you look and sound like any humanoid you've seen. Anyone who knew them well can make an Insight check against your Spark DC to notice something is off."
      }
    ],
    "deep": [
      {
        "name": "The Convenient Truth",
        "use": "1/LR",
        "text": "Tell a lie of 25 words or fewer. Up to PB creatures who hear it make a Wisdom save or believe it for 8 hours. A creature shown clear evidence against it gets a new save."
      }
    ],
    "apotheosis": [
      {
        "name": "The Official Account",
        "use": "Action, 1/LR",
        "passive": "magic can't detect your lies or force you to tell the truth.",
        "text": "Rewrite what happened in the last minute. Each creature you choose within 60 ft makes a Wisdom save or remembers events the way you describe them, permanently. A creature that succeeds knows something tried to change its memory."
      }
    ]
  },
  {
    "id": "justice",
    "image": justiceImg,
    "name": "Justice",
    "epithet": "The Weighing Shard",
    "color": "var(--color-gold-bright)",
    "blurb": "The claim to weigh a matter clean of favour, kinship or coin. Strangers trust its heirs without knowing why, and anyone with something to hide feels it.",
    "role": "single-target punisher. Mark the guilty, retaliate, bind.",
    "gifts": [
      {
        "name": "Small Reckoning",
        "use": "Reaction, PB/LR",
        "text": "When a creature within 30 ft hits an ally, it takes radiant damage equal to your proficiency bonus + Spark modifier."
      },
      {
        "name": "Impartial Eye",
        "use": "Passive",
        "text": "Gain proficiency in Insight. You have advantage on Insight checks to tell whether a creature believes it's in the right."
      },
      {
        "name": "The Fair Hearing",
        "use": "Passive",
        "text": "When you formally present a grievance or accusation, you have advantage on Persuasion checks if you can show evidence for it."
      }
    ],
    "majors": [
      {
        "name": "Sentence Carried Out",
        "use": "Bonus action, PB/LR",
        "at9": "2d8.",
        "text": "Mark a creature you saw harm someone in the last minute. For 1 minute, your first hit against it each turn deals an extra 1d8 radiant damage."
      },
      {
        "name": "The Even Scale",
        "use": "Action, 1/SR",
        "text": "For 10 minutes, when a creature within 30 ft deliberately lies to you, it makes a Charisma save. On a failure, you know it lied, though not what the truth is."
      }
    ],
    "deep": [
      {
        "name": "The Bound Verdict",
        "use": "Action, 1/LR",
        "text": "A creature you can see within 60 ft makes a Wisdom save. On a failure it's held in chains of light for 1 minute: restrained, and taking 2d6 radiant damage at the start of each of its turns. It repeats the save at the end of each of its turns. Out of combat, you can instead make it truthfully answer one question about a wrong it committed."
      }
    ],
    "apotheosis": [
      {
        "name": "The Unappealable Verdict",
        "use": "Bonus action, 1/LR",
        "passive": "<em>Sentence Carried Out</em> has no use limit.",
        "text": "Name a creature and a wrong you know it committed. For 24 hours you know where it is within a mile, it can't hide from you, your attacks against it score a critical hit on a 19 or 20, and it has disadvantage on saves against your Spark powers."
      }
    ]
  },
  {
    "id": "reason",
    "image": reasonImg,
    "name": "Reason",
    "epithet": "The Measuring Shard",
    "color": "var(--color-gold-dim)",
    "blurb": "Certainty that a problem, held long enough, will yield to a clear enough mind. Its heirs solve what the rest of the Republic has stopped trying to.",
    "role": "support through probability. Bends rolls, reads enemies.",
    "gifts": [
      {
        "name": "The Second Look",
        "use": "1/SR",
        "text": "When you fail an Intelligence or Wisdom check, reroll it and use the new result."
      },
      {
        "name": "No Wasted Motion",
        "use": "Passive",
        "text": "Gain proficiency in Investigation. Out of combat, tasks you've planned in advance take half the usual time."
      },
      {
        "name": "Show Your Work",
        "use": "Bonus action, PB/LR",
        "text": "Take the Help action. If it helps an Intelligence or Wisdom check, the helped creature also adds your Spark modifier."
      }
    ],
    "majors": [
      {
        "name": "The Foreseen Flaw",
        "use": "Reaction, PB/LR",
        "at9": "d8.",
        "text": "When a creature you can see within 60 ft makes an attack roll or saving throw, roll a d6 and add it to or subtract it from the result. You can do this after seeing the roll, before the outcome is known."
      },
      {
        "name": "Working Backward",
        "use": "10 minutes, 1/LR",
        "text": "Study a scene. The GM describes the physical sequence of events there in the last 24 hours, but not who was involved or why."
      }
    ],
    "deep": [
      {
        "name": "The Clean Solution",
        "use": "Bonus action, 1/LR",
        "text": "Study a creature within 60 ft. You learn its AC, its weakest saving throw and one of its damage vulnerabilities, resistances or immunities. For 1 minute, your first attack against it each turn has advantage."
      }
    ],
    "apotheosis": [
      {
        "name": "Quod Erat Demonstrandum",
        "use": "Passive",
        "text": "When you finish a long rest, roll three d20s and record them. You can replace any attack roll, saving throw or ability check made by you or a creature you can see with one of these, before or after the roll. Each recorded roll can be used once. You also have advantage on Intelligence and Wisdom saves."
      }
    ]
  },
  {
    "id": "loyalty",
    "image": loyaltyImg,
    "name": "Loyalty",
    "epithet": "The Sworn Shard",
    "color": "var(--color-steel)",
    "blurb": "The power that turns a sworn word into armour. Its heirs stand where they're placed, and the line holds around them.",
    "role": "tank and bodyguard. Takes hits meant for others, punishes whoever drops an ally.",
    "gifts": [
      {
        "name": "Shoulder to Shoulder",
        "use": "Passive",
        "text": "While an ally is within 5 ft of you, you gain +1 AC."
      },
      {
        "name": "The Unturned Coat",
        "use": "Passive",
        "text": "Advantage on saves against being charmed, and against any effect that would make you harm or abandon an ally."
      },
      {
        "name": "Keeper of Trusts",
        "use": "1/SR",
        "text": "An object someone entrusted to you can't be found by magic for 24 hours. You always know where it is."
      }
    ],
    "majors": [
      {
        "name": "Where You Stand, I Stand",
        "use": "Reaction, PB/LR",
        "text": "When an ally within 30 ft is targeted by an attack, move up to your speed toward them without provoking opportunity attacks. If you end within 5 ft of them, you become the target instead."
      },
      {
        "name": "The Sworn Bond",
        "use": "Action, 1/LR",
        "text": "Bond with a willing creature for 24 hours. You know its direction and distance and whether it's hurt, frightened or in danger, and you can speak to each other telepathically within a mile."
      }
    ],
    "deep": [
      {
        "name": "Not While I Draw Breath",
        "use": "Reaction, 1/LR",
        "text": "When an ally within 30 ft drops to 0 HP, for 1 minute you have advantage on attacks against the creature that did it, your hits against it deal extra damage equal to your Spark modifier, and it has disadvantage on attacks against anyone but you."
      }
    ],
    "apotheosis": [
      {
        "name": "The Unbroken Line",
        "use": "Passive + 1/LR",
        "text": "On a long rest, swear yourself to up to five allies. When a sworn ally within 60 ft takes damage, you can use your reaction to take it instead, with resistance to it. Once per long rest, when a sworn ally drops to 0 HP, teleport beside them: they return to half their HP maximum, and you both gain temporary HP equal to your level."
      }
    ]
  },
  {
    "id": "mystery",
    "image": mysteryImg,
    "name": "Mystery",
    "epithet": "The Unknowable Shard",
    "color": "var(--color-amethyst)",
    "blurb": "Power over what must not yet be known. Its heirs learn things no one taught them and keep things no one can take.",
    "role": "information and counter-information. Hiding, sealing, asking.",
    "gifts": [
      {
        "name": "The Itch of Hidden Things",
        "use": "Passive",
        "text": "Advantage on Investigation and Perception checks to find hidden doors, compartments and caches."
      },
      {
        "name": "The Gist of It",
        "use": "1/SR",
        "text": "Skim a page of writing in a language or cipher you can't read and grasp its general meaning, though not its exact words."
      },
      {
        "name": "One Secret, Always",
        "use": "1/SR",
        "text": "After a minute of conversation, you can tell whether a creature is deliberately keeping something from you, unless it succeeds on a Charisma save. You never learn what."
      }
    ],
    "majors": [
      {
        "name": "Shrouded",
        "use": "Reaction, PB/LR",
        "text": "When you're targeted by an attack, you blur out of focus. You're heavily obscured until the start of your next turn, so the attack and any others against you have disadvantage."
      },
      {
        "name": "The Secret's Keeper",
        "use": "Action, 1/LR",
        "text": "Seal one piece of information a creature knows. A willing creature, or one that fails a Wisdom save, can't reveal it by any means for 7 days."
      }
    ],
    "deep": [
      {
        "name": "The Unwritten Page",
        "use": "10 minutes, 1/LR",
        "passive": "your thoughts can't be read, and divination can't locate you unless you allow it.",
        "text": "Ask the GM one question about a creature, place or object you've touched. You get a true answer of five words or fewer, though it may be cryptic."
      }
    ],
    "apotheosis": [
      {
        "name": "What Was Hidden",
        "use": "10 minutes, 1/LR",
        "text": "Ask the GM three questions about anything you've seen, touched or been told. They answer truthfully, though not always plainly. The GM can rule a question beyond the shard's reach; if so, it doesn't use up one of your three."
      }
    ]
  }
];
