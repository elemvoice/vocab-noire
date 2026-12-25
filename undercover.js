window.UNDERCOVER_MISSIONS = [	

  // ==========================================
  // B2 ADULTS -- MISSION 1: THE DOCKSIDE SMUGGLER (Captain Vance)
  // ==========================================

  {
    id: "m1",
    title: "Pier 9 Midnight Cargo",
    characterName: "Captain Vance",
    characterRole: "Harbor Smuggler",
    avatar: "images/npc_vance.png",
    groups: ["B2 Adults"],
    initialSuspicion: 20,
    briefing: "You are posing as a crooked customs broker at the foggy harbor. Convince Captain Vance to reveal where the stolen gold bullion is hidden before his ship sails.",
    steps: [
      {
        stageDirection: "Vance leans against a wooden crate, shielding his cigarette from the harbor wind, and eyes your clean shoes.",
        npcLine: "You don't look like the usual dockyard rats I deal with. Who sent you down here?",
        options: [
          {
            text: "I don't have a written note, but off the top of my head, I can name three shipments I cleared for your boss last month.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Fair enough. Only an insider knows about those midnight manifests.",
            explanation: "Used 'off the top of my head' naturally to prove insider knowledge."
          },
          {
            text: "I have a hunch that we can both make a lot of money tonight if you stop asking questions.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "I don't risk my ship on 'hunches', pal. Watch your tone.",
            explanation: "Grammatically correct, but sounding vague makes a smuggler nervous."
          },
          {
            text: "I am very keen of smuggling gold, so I decided to drop by and help.",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Keen of'? Nobody on the waterfront talks like a schoolboy. Are you a fed?",
            explanation: "Error: The correct collocation is 'keen on' (not 'keen of'), and the tone is way too naive."
          }
        ]
      },
      {
        stageDirection: "The captain glances nervously at a patrol boat's searchlight sweeping across the dark water.",
        npcLine: "The coast guard has been patrolling this pier all evening. How did you slip past them?",
        options: [
          {
            text: "A black patrol sedan was parked by the gate. It struck me as odd, so I steered clear of the main road and took the tunnels.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Smart move. Good instincts keep you breathing on these docks.",
            explanation: "Perfect combination of 'struck me as odd' and 'steered clear of'."
          },
          {
            text: "I tried to get away from the city center earlier because the traffic was terrible.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Traffic? At midnight? That sounds like a weak excuse.",
            explanation: "'Get away' works, but blaming traffic at midnight sounds unconvincing."
          },
          {
            text: "Honestly, the coast guard security was such a rip-off, so I just walked right through.",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "A rip-off? Did they charge you an entrance fee? You're talking nonsense!",
            explanation: "Error: 'A rip-off' means being overcharged for something, not 'easy' or 'weak'."
          }
        ]
      },
      {
        stageDirection: "Vance pulls a rusty revolver from his coat and spins the cylinder slowly.",
        npcLine: "My last buyer tried to cheat me with counterfeit bills. I'm appalled by how greedy people have become. Why are you different?",
        options: [
          {
            text: "Look, it all boils down to one thing: I want a long-term partnership, not a one-time payday.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's language I respect. Put your hands where I can see them anyway.",
            explanation: "'Boils down to' summarizes the core motive cleanly and persuasively."
          },
          {
            text: "I'm flabbergasted that anyone would dare to cheat a captain with your reputation!",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "Save the flattery for the politicians, kid.",
            explanation: "'Flabbergasted' is grammatically fine, but overly dramatic for a tough criminal."
          },
          {
            text: "You are really stretching your luck by pointing that gun at me, Captain!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "My luck? I'm the one holding the iron, pal!",
            explanation: "Error: 'Stretching your luck' means pushing your own good fortune too far, not testing someone else's patience."
          }
        ]
      },
      {
        stageDirection: "He holsters the gun and points toward a leaking wooden fishing boat tied to the pier.",
        npcLine: "My main cargo ship broke down. That run-down trawler is all we've got tonight. Can your crew handle it?",
        options: [
          {
            text: "Don't worry about the ship — we'll make do with the trawler and unload the crates before dawn.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "No excuses. That's what I like to hear.",
            explanation: "'Make do' fits perfectly for managing with limited or inferior resources."
          },
          {
            text: "We will make an effort to load it, though it might take ages with that tiny deck.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "We don't have 'ages' before the tide turns!",
            explanation: "Complaining that it will 'take ages' raises doubts about your competence."
          },
          {
            text: "Yes, my men will comply of your orders immediately.",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "'Comply of'? You sound like a precinct desk sergeant reciting a manual!",
            explanation: "Error: The correct preposition is 'comply with', and the word is too formal/police-like."
          }
        ]
      },
      {
        stageDirection: "Vance reaches inside his oilskin jacket and pulls out a salt-stained harbor map.",
        npcLine: "One last thing. If the harbor patrol flashes their lights at you in the fog, what's the play?",
        options: [
          {
            text: "We'll pretend we're hauling spoiled fish for the morning market. Nobody searches a stinking boat.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Haha! Clever. The gold is hidden under Ice Locker 4 at Pier 9. Don't be late.",
            explanation: "'Pretend' + 'spoiled' creates a completely believable cover story."
          },
          {
            text: "We'll just stick to the shallow channels where their heavy patrol boats can't follow.",
            type: "neutral",
            suspicionDelta: 5,
            points: 200,
            npcReply: "Risky, but it might work. Locker 4, Pier 9. Move.",
            explanation: "'Stick to' is used well, though slightly riskier than a cover story."
          },
          {
            text: "We'll hit full speed and try to get away of them in the dark.",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Outrun a patrol boat in a trawler? You're either an idiot or a cop! Deal's off!",
            explanation: "Error: The correct phrase is 'get away from' (not 'get away of')."
          }
        ]
      }
    ]
  },

  // ==========================================
  // MISSION 2: THE ART FORGER (Vivian Sterling)
  // ==========================================
  {
    id: "m2",
    title: "The Crimson Canvas",
    characterName: "Vivian Sterling",
    characterRole: "High-Society Art Forger",
    avatar: "images/npc_vivian.png",
    groups: ["B2 Adults"],
    initialSuspicion: 25,
    briefing: "Posing as a wealthy European art collector, infiltrate Vivian Sterling's private gallery and get her to admit the Renaissance painting is a forgery.",
    steps: [
      {
        stageDirection: "Vivian swirls a glass of champagne, studying your tailored suit with a razor-sharp gaze.",
        npcLine: "Private viewings at my gallery are strictly by invitation. How did a stranger like you hear about this piece?",
        options: [
          {
            text: "A mutual friend in Vienna gave me an insight into your private collection, and I flew here immediately.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Ah, Vienna. Very few people appreciate true Old Masters anymore.",
            explanation: "'An insight into' sounds sophisticated and natural for a wealthy collector."
          },
          {
            text: "I caught a glimpse of the painting in a newspaper article and decided to come see it.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "This piece has never been in the press. Who are you really?",
            explanation: "'Caught a glimpse of' is fine English, but contradicts the secrecy of the gallery."
          },
          {
            text: "I came here by coincidence while looking for an impulse purchase.",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Nobody stumbles into a locked penthouse gallery 'by coincidence'. Security!",
            explanation: "Error: Claiming you entered a secret private gallery 'by coincidence' blows your cover."
          }
        ]
      },
      {
        stageDirection: "She pulls back a velvet curtain, revealing a dimly lit oil portrait in a heavy gold frame.",
        npcLine: "They say this portrait dates back to 1540. Tell me honestly, what is your first impression?",
        options: [
          {
            text: "The brushwork is breathtaking, though the dark background feels slightly unsettling.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Spoken like a true connoisseur. You actually notice the emotional tension.",
            explanation: "'Breathtaking' and 'unsettling' show refined art-critic vocabulary."
          },
          {
            text: "It's pretty grand, I suppose, though old portraits didn't do much for me in the past.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "If old portraits don't do much for you, why are you offering half a million?",
            explanation: "Admitting it 'didn't do much for me' makes a supposed collector look suspicious."
          },
          {
            text: "Honestly, it looks rather hideous and run-down for something so expensive.",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "'Run-down'? You describe a building as run-down, not a Renaissance masterpiece!",
            explanation: "Error: 'Run-down' applies to neglected buildings/areas, not paintings."
          }
        ]
      },
      {
        stageDirection: "Vivian steps closer, lowering her voice as she inspects your reaction to the price tag.",
        npcLine: "The museum experts were skeptical about the varnish. Between us, why shouldn't I sell this to a less finicky buyer?",
        options: [
          {
            text: "Because a careless buyer will get caught, whereas I know how to steer clear of museum auditors.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Discretion is worth its weight in gold. I like how you think.",
            explanation: "'Steer clear of' signals that you know how to avoid official scrutiny."
          },
          {
            text: "I'm willing to go along with whatever price you ask if you throw in the frame.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "Money isn't the issue here—trust is.",
            explanation: "'Go along with' is accurate, though it misses her concern about discretion."
          },
          {
            text: "Because I can afford to undergo any police investigation without worrying.",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Police investigation? Why on earth would you bring up the police?!",
            explanation: "Error: Mentioning a police investigation immediately panics a criminal."
          }
        ]
      },
      {
        stageDirection: "She opens a mahogany desk drawer and pulls out a magnifying loupe.",
        npcLine: "Look at the signature in the corner. Does anything about it strike you as odd?",
        options: [
          {
            text: "The signature looks almost identical to the original, albeit the ink seems a bit too fresh.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "A sharp eye! Yes, I painted that signature myself three weeks ago.",
            explanation: "Masterful use of 'almost identical' and 'albeit' to nudge her into confessing."
          },
          {
            text: "It's a bit ambiguous, so it might take ages to verify its authenticity.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "We aren't verifying anything—this is an off-the-record sale.",
            explanation: "Valid vocabulary, but talking about verification makes her cautious."
          },
          {
            text: "I am completely flabbergasted and appalled by how fake this looks!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "How dare you insult my work in my own home! Get out before I call my guards!",
            explanation: "Error: Hostile, over-the-top reaction ruins the undercover rapport."
          }
        ]
      },
      {
        stageDirection: "Vivian smiles thinly, realizing you've figured out her secret, and reaches for a silver lighter.",
        npcLine: "So you know it's a forgery. Tell me, collector—what stops me from burning this canvas right now?",
        options: [
          {
            text: "Because you crave recognition as much as money, and I'm the only buyer who appreciates your genius.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "You understand an artist's psyche too well. Wire the funds, and the forgery is yours.",
            explanation: "'Crave' hits her psychological weakness directly—confession secured!"
          },
          {
            text: "If you destroy it, you'll miss out on a fortune and have to make do with nothing.",
            type: "neutral",
            suspicionDelta: 5,
            points: 200,
            npcReply: "I have plenty of money, darling, but I suppose burning art is a waste.",
            explanation: "Solid use of 'miss out on' and 'make do', though less persuasive than appealing to her ego."
          },
          {
            text: "Because destroying evidence is bound to get you evicted from this penthouse!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "'Evidence'? 'Evicted'? You're a detective! I knew it!",
            explanation: "Error: Using the word 'evidence' blows your undercover identity immediately."
          }
        ]
      }
    ]
  },

  // ==========================================
  // MISSION 3: THE CROOKED JUDGE (Judge Hawthorne)
  // ==========================================
  {
    id: "m3",
    title: "Chambers of Corruption",
    characterName: "Judge Hawthorne",
    characterRole: "Corrupt Magistrate",
    avatar: "images/npc_hawthorne.png",
    groups: ["B2 Adults"],
    initialSuspicion: 25,
    briefing: "Posing as a fixer for the city syndicate, meet Judge Hawthorne in his private chambers after hours to confirm he took a bribe to throw tomorrow's trial.",
    steps: [
      {
        stageDirection: "Judge Hawthorne locks the heavy oak door of his office and adjusts his wire-rimmed glasses.",
        npcLine: "Meeting in the courthouse at midnight is reckless. Why couldn't your boss wait until morning?",
        options: [
          {
            text: "The witness's surprise testimony hit the headlines tonight, so the boss felt an urge to settle this immediately.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Yes, those evening newspapers certainly complicated things.",
            explanation: "'Hit the headlines' and 'an urge' explain the urgency naturally."
          },
          {
            text: "The boss has been overwhelmed with chores lately and finally got round to sending me.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Chores? This is a federal racketeering trial, not laundry!",
            explanation: "Error in tone: 'Chores' refers to mundane household tasks, not mob business."
          },
          {
            text: "We wanted to treat you to a late-night visit by coincidence.",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'By coincidence'? You broke into my private chambers! Who sent you?",
            explanation: "Error: Contradictory nonsense—a planned midnight visit isn't 'by coincidence'."
          }
        ]
      },
      {
        stageDirection: "The judge pours himself a glass of scotch, his hand trembling slightly as he eyes the briefcase you're carrying.",
        npcLine: "The prosecutor has airtight bank records. Honestly, what plagues me is how I can dismiss the case without looking crooked.",
        options: [
          {
            text: "Claim the warrant was ambiguous and the detectives failed to comply with proper search rules.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Brilliant. A technicality! Nobody can touch me if I blame police procedure.",
            explanation: "'Ambiguous' and 'comply with' provide a realistic legal loophole."
          },
          {
            text: "Just pretend you didn't see the bank records and release the suspect anyway.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Are you mad? The appellate court would have me disbarred in a week!",
            explanation: "'Pretend' is grammatically right, but terrible advice for a judge."
          },
          {
            text: "You must assert yourself and demolish the prosecutor's certainty with pandemonium!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Pandemonium in my own courtroom? You sound completely unhinged!",
            explanation: "Error: 'Pandemonium' means wild chaos/uproar—no judge wants that in court."
          }
        ]
      },
      {
        stageDirection: "Hawthorne leans across his desk, tapping a silver letter opener against a stack of legal briefs.",
        npcLine: "The mayor has been trying to force me out of office for months. If this goes wrong, I'm ruined.",
        options: [
          {
            text: "Keep your nerve. Once the trial ends, you'll be affluent enough to retire to Europe permanently.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "A villa on the Riviera does sound rather tempting after this winter...",
            explanation: "'Affluent' accurately appeals to his greed and desire for luxury."
          },
          {
            text: "It's no wonder he wants you gone, considering how spoiled your reputation is.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Watch your tongue! I am still a sitting magistrate!",
            explanation: "Insulting the judge makes him defensive and suspicious."
          },
          {
            text: "Don't worry, we will put you up in a deprived slum on the outskirts if things go badly.",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "A deprived slum?! Is that a threat?! Get out of my chambers!",
            explanation: "Error: Offering a rich judge a 'deprived slum' sounds like an insult or threat."
          }
        ]
      },
      {
        stageDirection: "He opens your briefcase, checking the bundles of cash inside before looking back up.",
        npcLine: "This is only half of what we agreed upon. Where is the rest of my allowance?",
        options: [
          {
            text: "The rest is guaranteed to be wired shortly after you sign the dismissal order tomorrow.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Fair enough. Business is business. You'll have your ruling by noon.",
            explanation: "'Shortly after' clearly sets the timeline for the second payment."
          },
          {
            text: "In the end, you should just make do with this half until the boss feels generous.",
            type: "neutral",
            suspicionDelta: 25,
            points: 150,
            npcReply: "I don't 'make do' when risking a prison sentence! Tell your boss I want every cent.",
            explanation: "Telling a corrupt official to 'make do' with half a bribe nearly kills the deal."
          },
          {
            text: "Paying the full amount seemed like such a rip-off, so we kept the rest.",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "A rip-off?! You're wearing a wire, aren't you?! Bailiff!!",
            explanation: "Error: Calling a bribe 'such a rip-off' immediately provokes him."
          }
        ]
      },
      {
        stageDirection: "Hawthorne closes the briefcase and pulls out a stamped court document from his drawer.",
        npcLine: "Before I sign this dismissal, assure me your people won't leave any loose ends.",
        options: [
          {
            text: "We've already got rid of the ledger, so there's zero chance they can trace the bribe back to you.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Good. Here is the signed order. Now leave before the night watchman makes his rounds.",
            explanation: "'Got rid of' confirms the evidence is destroyed—mission accomplished!"
          },
          {
            text: "We'll stick to our usual routine and hope nobody notices the missing files.",
            type: "neutral",
            suspicionDelta: 5,
            points: 200,
            npcReply: "Hoping isn't good enough, but fine—take the paper and go.",
            explanation: "Acceptable, though less reassuring than confirming the ledger is gone."
          },
          {
            text: "Don't worry, I'll reveal the whole arrangement to the clerk first thing tomorrow.",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Reveal it to the clerk?! You ARE a federal agent! Guards!",
            explanation: "Error: 'Reveal' means making a secret known—the exact opposite of keeping quiet!"
          }
        ]
      }
    ]
  },

  // ==========================================
  // MISSION 4: THE JAZZ CLUB INFORMANT (Miles "Blue" Davis)
  // ==========================================
  {
    id: "m4",
    title: "Midnight at the Blue Note",
    characterName: "Miles 'Blue' Mercer",
    characterRole: "Jazz Pianist & Street Informant",
    avatar: "images/npc_miles.png",
    groups: ["B2 Adults"],
    initialSuspicion: 20,
    briefing: "Meet nervous informant Miles Mercer in a smoky jazz club basement. Calm his paranoia so he hands over the microfilm hidden inside his trumpet case.",
    steps: [
      {
        stageDirection: "Miles stops playing the piano, wipes sweat from his forehead, and glances toward the exit.",
        npcLine: "You're late, man. Two guys in dark coats walked in twenty minutes ago. I've got a bad feeling about tonight.",
        options: [
          {
            text: "Relax, I checked them out at the bar—they're just exhausted commuters waiting for the rain to stop.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Whew... alright. My nerves are shot after three days without sleep.",
            explanation: "'Commuters' logically explains ordinary travelers and calms his paranoia."
          },
          {
            text: "It's no wonder you're scared, considering how sinister this basement looks.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Hey, you're not helping my blood pressure here, pal!",
            explanation: "Calling the place 'sinister' only makes a paranoid informant more nervous."
          },
          {
            text: "You're just being a spoiled hoarder—nobody is following you!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "A spoiled hoarder?! What kind of crazy talk is that? I'm out of here!",
            explanation: "Error: Neither 'spoiled' nor 'hoarder' makes any sense in this context."
          }
        ]
      },
      {
        stageDirection: "He leans over the piano keys, speaking barely above a whisper while the bass player tunes up.",
        npcLine: "After the syndicate boss found out someone leaked the payroll, my old friends slowly grew distant from me. They know something.",
        options: [
          {
            text: "That's why getting out of town tonight is essential. Hand over the film, and we'll put you up in a safe house.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "A safe house sounds like paradise right about now.",
            explanation: "'Essential' and 'put you up' offer immediate safety and reassurance."
          },
          {
            text: "We can keep in touch after you flee the city on your own.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "On my own? I don't even have enough cash for a train ticket!",
            explanation: "Leaving him to 'flee' alone increases his panic."
          },
          {
            text: "You should go back and seek revenge on them instead of hiding here.",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Seek revenge? I'm a piano player, not a hitman! Are you trying to get me killed?",
            explanation: "Error: Telling a terrified musician to 'seek revenge' completely breaks trust."
          }
        ]
      },
      {
        stageDirection: "Miles clutches his leather instrument case tightly to his chest.",
        npcLine: "Before I give you this microfilm, tell me—did the captain really agree to drop my previous forgery charges?",
        options: [
          {
            text: "You have my word with complete certainty—as soon as we verify the film, your record is wiped clean.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Okay, okay. That's all I needed to hear.",
            explanation: "'Certainty' gives the anxious informant the firm guarantee he needs."
          },
          {
            text: "Apparently he intends to help you, though the legal paperwork is still a bit indefinite.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "'Apparently'? 'Indefinite'? I'm risking my life for 'apparently'?!",
            explanation: "'Apparently' and 'indefinite' sound non-committal and scare him."
          },
          {
            text: "I doubt we can afford to release you, albeit we might try.",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "You doubt it?! Forget the deal, I'm burning the film!",
            explanation: "Error: Expressing 'doubt' about keeping your promise destroys the negotiation."
          }
        ]
      },
      {
        stageDirection: "A waiter drops a tray of glasses nearby; Miles flinches violently.",
        npcLine: "Did you hear that?! What if they've cut us off from the street exit?",
        options: [
          {
            text: "Stay calm—it was just a clumsy waiter. Take a deep breath and stick to the plan.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Right... deep breath. Just a waiter. My stomach is in knots.",
            explanation: "'Stick to the plan' keeps him grounded during a false alarm."
          },
          {
            text: "If they invade the club, we'll just have to make do with the kitchen window.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Climb out a kitchen window?! My knees can't handle that!",
            explanation: "Hypothetical escape talk adds unnecessary panic."
          },
          {
            text: "Don't let the pandemonium blind you—let's roar at them!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Roar at them?! Have you lost your mind?!",
            explanation: "Error: Dramatic, nonsensical phrasing ('roar at them') makes no sense."
          }
        ]
      },
      {
        stageDirection: "Miles finally unlatches the brass bolt on his trumpet case and reaches inside the velvet lining.",
        npcLine: "Here it is. Once you walk out that door, what happens to me?",
        options: [
          {
            text: "Walk out the back alley in five minutes—my partner is waiting in a cab to take you somewhere cozy and safe.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Bless you, detective. Take the film and nail those guys.",
            explanation: "Clear instructions + 'cozy' reassurance closes the deal smoothly."
          },
          {
            text: "Just disguise yourself as a janitor and walk toward the outskirts of town.",
            type: "neutral",
            suspicionDelta: 10,
            points: 200,
            npcReply: "A janitor? Well, if it keeps me alive, I'll try it. Here's the film.",
            explanation: "Works, though less supportive than providing transport."
          },
          {
            text: "Honestly, your safety didn't do much for me—you're on your own now.",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "You double-crossing snake! Slams the case shut and bolts",
            explanation: "Error: Telling an informant his safety 'didn't do much for me' is an instant betrayal."
          }
        ]
      }
    ]
  },

  // ==========================================
  // MISSION 5: THE ROOKIE REPORTER (Clara Bell)
  // ==========================================
  {
    id: "m5",
    title: "Off the Record",
    characterName: "Clara Bell",
    characterRole: "Investigative Photojournalist",
    avatar: "images/npc_clara.png",
    groups: ["B2 Adults"],
    initialSuspicion: 20,
    briefing: "Up-and-coming reporter Clara Bell accidentally photographed the syndicate's getaway driver. Convince her to hand over the negatives before she publishes them and gets targeted.",
    steps: [
      {
        stageDirection: "Clara holds her flashbulb camera defensively, squinting at your trench coat under the streetlamp.",
        npcLine: "You're blocking my way to the printing press, mister. This photo is going to make my career—why should I stop?",
        options: [
          {
            text: "Because publishing that photo without police protection is a surefire way to put a target on your back.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "You think I'm scared of a few threats? Wait... how do you know what's on the film?",
            explanation: "'Surefire' emphasizes the guaranteed danger of publishing prematurely."
          },
          {
            text: "Because printing it right now would be a tedious chore for the night editors.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Are you kidding? Editors live for front-page scoops!",
            explanation: "'A chore' makes no sense for a major breaking news story."
          },
          {
            text: "Because I'm responsible for demolishing every camera on this street!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Touch my camera and I'll scream for the cops! Steps back",
            explanation: "Error: Threatening her immediately makes her treat you like a mob thug."
          }
        ]
      },
      {
        stageDirection: "She clutches the film roll tightly, glancing at the darkened windows across the street.",
        npcLine: "The city editor told me this scoop will hit the headlines by 6 AM. How do I know you're actually a detective and not working for the mob?",
        options: [
          {
            text: "If I worked for the mob, I wouldn't be trying to persuade you—I'd have already seized the camera.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Point taken. Mobsters don't usually ask politely in the rain.",
            explanation: "Smart contrast between 'persuade' and 'seized' proves your good intentions."
          },
          {
            text: "You'll just have to undergo a background check on me tomorrow morning.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Tomorrow morning is too late—my deadline is in two hours!",
            explanation: "'Undergo' is used awkwardly here and doesn't solve her immediate doubt."
          },
          {
            text: "I'm deeply appalled that you would envy my badge like that!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "'Envy your badge'? You're talking gibberish! Stay away from me!",
            explanation: "Error: 'Envy' means jealousy—completely wrong word for the situation."
          }
        ]
      },
      {
        stageDirection: "Clara's expression softens slightly as she realizes the danger, though her journalistic pride still resists.",
        npcLine: "I spent three weeks freezing on stakeouts to get this shot. Giving it up feels like throwing away my big opportunity.",
        options: [
          {
            text: "I sympathise with your hard work, Clara. Let us arrest the driver first, and you'll get the exclusive interview.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "An exclusive interview with the arrest team? Now that's tempting...",
            explanation: "'Sympathise' + offering an exclusive respects her ambition and builds trust."
          },
          {
            text: "Don't be so finicky—just hand over the film and go home to sleep.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "'Finicky'?! I'm trying to protect my source, not pick out wallpaper!",
            explanation: "Calling a dedicated reporter 'finicky' comes across as dismissive."
          },
          {
            text: "Your career is obsolete and spoiled anyway if you don't obey me.",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Nobody orders me to 'obey' them! Print is running with or without you!",
            explanation: "Error: Demanding she 'obey' you alienates an independent journalist."
          }
        ]
      },
      {
        stageDirection: "A black car slows down at the end of the block, its headlights illuminating the wet cobblestones.",
        npcLine: "Wait a second... that dark sedan has circled the block twice. Did someone tip them off?",
        options: [
          {
            text: "It's no wonder they're looking for you—your flashbulb lit up the whole alley! Step into the doorway.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Good catch! Ducks into the shadowed doorway beside you",
            explanation: "'It's no wonder' logically connects the camera flash to being spotted."
          },
          {
            text: "They're probably just lost tourists looking for a trendy high-rise hotel.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "In the warehouse district at 2 AM? Do I look naive to you?",
            explanation: "Dismissing real danger makes her doubt your detective instincts."
          },
          {
            text: "Let's stand in the middle of the street and greet them approvingly!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Are you suicidal?! Turns and bolts down the alley",
            explanation: "Error: Nonsensical reaction in a dangerous moment."
          }
        ]
      },
      {
        stageDirection: "As the sedan speeds away, Clara exhales and slowly opens the back of her camera.",
        npcLine: "Okay, you saved my neck. If I give you the film now, promise me the precinct won't bury the story.",
        options: [
          {
            text: "You have my word. Once we fulfil the arrest warrant at dawn, your name goes right on the front page.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Deal, detective. Hands over the film canister Don't forget that interview!",
            explanation: "'Fulfil' + keeping your promise seals the alliance cleanly."
          },
          {
            text: "We'll try to get round to calling your editor once the paperwork is finished.",
            type: "neutral",
            suspicionDelta: 10,
            points: 200,
            npcReply: "You better not forget, or I'll write a story about police incompetence. Here's the film.",
            explanation: "'Get round to' sounds casual, making her slightly wary, though she still hands it over."
          },
          {
            text: "Honestly, I intend to demolish the negatives as soon as I get back to my desk.",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Over my dead body! Snaps the camera shut and runs",
            explanation: "Error: Telling her you'll destroy her hard work instantly ruins the mission."
          }
        ]
      }
    ]
  },

  // ==========================================
  // MISSION 6: THE ALLEY CAT INFORMANT (Inspector Whiskers)
  // ==========================================
  {
    id: "m6",
    title: "Whiskers in the Rain",
    characterName: "Slick Whiskers",
    characterRole: "Alleyway Boss & Night Watch",
    avatar: "images/npc_whiskers.png",
    groups: ["B2 Adults"],
    initialSuspicion: 20,
    briefing: "Meet Slick Whiskers on the rainy rooftops behind the fish market. He saw who dumped the stolen jewelry box into the canal, but he only trades secrets for respect and sharp wits.",
    steps: [
      {
        stageDirection: "Whiskers adjusts his tiny trilby hat, flicks rainwater off his trench coat, and narrows his golden eyes.",
        npcLine: "You're heavy-footed for a night prowler, human. Why are you snooping around my alley at this hour?",
        options: [
          {
            text: "A jewel thief passed through here an hour ago, and I have a hunch you caught a glimpse of his face.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Purr... sharp instincts. Nothing moves in this alley without these eyes seeing it.",
            explanation: "Smooth use of 'a hunch' and 'caught a glimpse of' strokes his pride."
          },
          {
            text: "I came here by coincidence while trying to get away from the noisy main street.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Nobody climbs a fire escape in the pouring rain 'by coincidence'.",
            explanation: "Using 'by coincidence' sounds unconvincing to a street-smart informant."
          },
          {
            text: "I am keen of exploring hideous slums and litter piles at midnight!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Slums'? 'Litter piles'? This is my territory, pal! *Hisses and arches back*",
            explanation: "Error: Wrong preposition ('keen of' instead of 'keen on') plus insulting his turf."
          }
        ]
      },
      {
        stageDirection: "He licks a paw nonchalantly while glancing down at a dumpster behind the seafood restaurant.",
        npcLine: "Maybe I saw a guy in a wet overcoat, and maybe I didn't. What's in it for me if I jog my memory?",
        options: [
          {
            text: "Name your price—I'll treat you to the freshest salmon from the market before the trucks even unload.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Fresh salmon? Now you're speaking my native tongue, detective.",
            explanation: "'Treat you to' hits the exact right incentive for the character."
          },
          {
            text: "If you cooperate, we'll put you up in a cozy shelter down by the precinct.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "A shelter? Do I look like a house cat to you?!",
            explanation: "Offering a shelter insults an independent street boss."
          },
          {
            text: "Honestly, paying informants is such a rip-off, so you'll just have to make do with nothing.",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Make do with nothing? Then you can solve your own case! *Turns tail*",
            explanation: "Error: Refusing to pay while calling it 'a rip-off' kills the negotiation."
          }
        ]
      },
      {
        stageDirection: "Whiskers hops onto a wooden shipping crate, leaning closer to whisper.",
        npcLine: "The guy was panicked. He tried to bolt the back door, dropped a heavy velvet box, and muttered something sinister.",
        options: [
          {
            text: "Did you notice anything distinctive about him, or was his appearance too ambiguous in the dark?",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Not ambiguous at all—he had a bright red scar across his left wrist and smelled like cheap cigars.",
            explanation: "'Ambiguous' prompts him to give specific, useful details."
          },
          {
            text: "It's no wonder he panicked if he was overwhelmed by the sirens.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "There weren't any sirens yet—he was scared of his own partner.",
            explanation: "Grammatically fine, though misses the chance to ask for visual details."
          },
          {
            text: "I'm completely flabbergasted that you didn't seize the box and undergo a search!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Do I look like I have opposable thumbs, genius?!",
            explanation: "Error: Nonsensical expectation + awkward misuse of 'undergo'."
          }
        ]
      },
      {
        stageDirection: "A distant thunderclap rumbles over the harbor; Whiskers flicks an ear toward the canal.",
        npcLine: "Before he fled, he tossed the velvet box off the bridge. If you don't hurry, the current will sweep it away.",
        options: [
          {
            text: "Getting divers down there immediately is essential—thanks for the solid insight, Whiskers.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Pleasure doing business with a pro.",
            explanation: "'Essential' and 'insight' validate his help and keep momentum high."
          },
          {
            text: "We'll get round to checking the canal once it stops raining.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "By then that box will be halfway to the ocean!",
            explanation: "'Get round to' sounds far too lazy for an urgent lead."
          },
          {
            text: "I doubt the box is bound to sink, albeit water is slimy.",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "What are you babbling about? Have you lost your mind?",
            explanation: "Error: Completely incoherent mashup of vocabulary."
          }
        ]
      },
      {
        stageDirection: "Whiskers tips his tiny hat with one paw before melting back into the shadows.",
        npcLine: "One last warning, detective: steer clear of the warehouse on 4th Street tonight. Big trouble brewing there.",
        options: [
          {
            text: "Noted. I'll stick to the canal recovery tonight and leave 4th Street to the SWAT unit.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Smart human. Don't forget my salmon at dawn!",
            explanation: "'Stick to' shows discipline and closes the mission cleanly."
          },
          {
            text: "Actually, I intend to invade that warehouse alone right after I leave here.",
            type: "neutral",
            suspicionDelta: 15,
            points: 200,
            npcReply: "Nine lives wouldn't save you in there, pal. Suit yourself.",
            explanation: "Reckless choice, though grammatically valid."
          },
          {
            text: "Your warning didn't do much for me—I'm stretching my luck tonight!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Then don't come crying to me when you get burned! *Vanishes into the dark*",
            explanation: "Error: Dismissing an informant's warning ('didn't do much for me') ruins your relationship."
          }
        ]
      }
    ]
  },

  // ==========================================
  // MISSION 7: THE FORENSIC CHEMIST (Dr. Evelyn Vance)
  // ==========================================
  {
    id: "m7",
    title: "The Bitter Vial",
    characterName: "Dr. Aris Thorne",
    characterRole: "Black-Market Chemist",
    avatar: "images/npc_thorne.png",
    groups: ["B2 Adults"],
    initialSuspicion: 25,
    briefing: "Posing as a desperate syndicate lieutenant, visit underground chemist Dr. Thorne in his hidden lab to identify the rare toxin used to poison the city's district attorney.",
    steps: [
      {
        stageDirection: "Dr. Thorne adjusts his magnifying loupe, peering through a bubbling glass flask without looking up.",
        npcLine: "My laboratory isn't listed in any directory. Who told you I synthesize specialty compounds?",
        options: [
          {
            text: "Your reputation in the underworld dates back to the twenties—everyone knows you're the best in this field.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Flattery backed by historical accuracy. You've done your homework.",
            explanation: "'Dates back to' and 'in this field' appeal directly to his scientific ego."
          },
          {
            text: "I encountered your assistant at a trendy bar and persuaded him to give me your address.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "I work alone! I don't have an assistant. Who sent you?!",
            explanation: "Inventing a fake assistant raises immediate red flags."
          },
          {
            text: "I found your lab by coincidence while decluttering this run-down building.",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Decluttering a secret subterranean lab?! You're a cop! *Reaches for an acid vial*",
            explanation: "Error: Absurd cover story using 'decluttering'."
          }
        ]
      },
      {
        stageDirection: "Thorne sets down his pipette and points at a locked steel cabinet lined with warning labels.",
        npcLine: "The toxin you're asking about causes severe nausea within minutes and leaves zero trace. Why do you need it?",
        options: [
          {
            text: "Someone inside our organization betrayed the boss, and he wants to seek revenge quietly.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Ah, internal housecleaning. Discreet and efficient.",
            explanation: "'Seek revenge' fits the criminal pretext logically and convincingly."
          },
          {
            text: "We just want to acquire a bottle as an impulse purchase for future emergencies.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Lethal neurotoxins are hardly an 'impulse purchase', my friend.",
            explanation: "'Impulse purchase' sounds frivolous for a deadly poison."
          },
          {
            text: "We intend to release it into the city water supply to create pandemonium!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Mass poisoning?! I'm a businessman, not a lunatic! Get out!",
            explanation: "Error: Way too extreme and theatrical—even black-market dealers draw lines."
          }
        ]
      },
      {
        stageDirection: "He pulls a small amber bottle from the shelf, holding it up to the dim desk lamp.",
        npcLine: "Synthesizing this formula is extremely finicky work—one wrong degree of heat and the whole lab explodes. My fee is ten thousand.",
        options: [
          {
            text: "Money isn't an obstacle—the boss is affluent enough to pay double if you confirm you made a batch last week.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Last week? Yes, I sold two vials to a gentleman with a silver cane. Why do you ask?",
            explanation: "'Obstacle' and 'affluent' smoothly trick him into admitting the recent sale."
          },
          {
            text: "Ten thousand is a bit of a rip-off, so can we make do with a smaller sample?",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "I don't haggle over hazardous materials.",
            explanation: "Haggling with a paranoid chemist slows down the interrogation."
          },
          {
            text: "I am appalled by your prices and refuse to comply of your demands!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "'Comply of'? You talk like a courtroom bailiff! This meeting is over!",
            explanation: "Error: Wrong preposition ('comply with') plus aggressive police-like phrasing."
          }
        ]
      },
      {
        stageDirection: "Thorne suddenly pauses, squinting suspiciously at your phrasing about last week's batch.",
        npcLine: "Wait a minute... why do you care who bought a batch from me last week? What plagues you about that?",
        options: [
          {
            text: "Because the traitor might have bought it from you first—it strikes me as odd that you'd sell to outsiders.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Fair point. He paid in unmarked gold coins, so I didn't ask questions.",
            explanation: "'Strikes me as odd' turns suspicion back onto the buyer naturally."
          },
          {
            text: "Just give me the antidote formula off the top of your head before I lose my patience.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Antidote? Why would a hitman ask for an antidote?!",
            explanation: "Asking for an antidote directly exposes that you're trying to save the victim."
          },
          {
            text: "I'm flabbergasted that you didn't keep records in compliance with health laws!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "'In compliance with health laws'?! You're a federal inspector! Pulls the alarm switch",
            explanation: "Error: Citing health law compliance in an illegal lab blows your cover instantly."
          }
        ]
      },
      {
        stageDirection: "Thorne writes down the chemical compound name on a slip of paper, keeping one hand near his desk drawer.",
        npcLine: "Here is the compound structure. Tell me, how do I know your boss won't try to force me out of town after this?",
        options: [
          {
            text: "Because a chemist of your skill is essential to our future operations—you're completely safe with us.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Good. Mutual benefit is the best insurance. Leave the cash on the table.",
            explanation: "'Essential' reassures him of his value and secures the antidote formula."
          },
          {
            text: "We'll keep in touch and let you know if any trouble occurs.",
            type: "neutral",
            suspicionDelta: 5,
            points: 200,
            npcReply: "See that you do. Now take the paper and leave.",
            explanation: "Acceptable closing, though slightly less reassuring."
          },
          {
            text: "You're stretching your luck asking for guarantees—we might demolish this place tomorrow.",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Try it and I'll blow us both sky-high! Throws smoke flask and escapes",
            explanation: "Error: Threatening him right as he hands over the clue ruins the mission."
          }
        ]
      }
    ]
  },

  // ==========================================
  // MISSION 8: THE NIGHT TRAIN BLACKMAILER (Countess Orlova)
  // ==========================================
  {
    id: "m8",
    title: "Express to Midnight",
    characterName: "Countess Orlova",
    characterRole: "Aristocratic Blackmailer",
    avatar: "images/npc_orlova.png",
    groups: ["B2 Adults"],
    initialSuspicion: 25,
    briefing: "Aboard the overnight sleeper train, confront Countess Orlova in the dining car and recover the stolen diplomatic letters before the train crosses the border.",
    steps: [
      {
        stageDirection: "The Countess sips tea from fine porcelain as the train rattles through the dark countryside.",
        npcLine: "This dining car is reserved for first-class passengers only. What brings a detective into my carriage?",
        options: [
          {
            text: "Let's drop the act, Countess—I get the impression you already know why I boarded at the last station.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Direct and perceptive. Very well, sit down before the tea gets cold.",
            explanation: "'Get the impression' sets a sharp, confident detective tone."
          },
          {
            text: "I was overwhelmed by the noisy commuters in second class, so I moved here.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "There are no 'commuters' on an international overnight express, monsieur.",
            explanation: "Calling overnight travelers 'commuters' sounds inaccurate."
          },
          {
            text: "I came to admire your grand, breathtaking outfit albeit you look sinister!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "How terribly rude! Steward, remove this man at once!",
            explanation: "Error: Clumsy, contradictory compliment/insult gets you thrown out."
          }
        ]
      },
      {
        stageDirection: "She opens a silver cigarette case, tapping a cigarette lightly on the tablecloth.",
        npcLine: "Those diplomatic letters contain scandals that could ruin three ministers. Why shouldn't I sell them to the highest bidder?",
        options: [
          {
            text: "Because blackmailing cabinet ministers is bound to end tragically for anyone who tries it.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "A melodramatic warning, yet... not entirely untrue.",
            explanation: "'Bound to' and 'end tragically' deliver a chilling, persuasive warning."
          },
          {
            text: "Because selling state secrets is a hideous crime and you must obey the law.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Spare me the moral lecture, detective. Laws are for little people.",
            explanation: "Preaching morality doesn't work on an aristocratic blackmailer."
          },
          {
            text: "Because the ministers are deprived and cannot afford your allowance!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Cabinet ministers 'deprived'? Do you take me for a fool?",
            explanation: "Error: Calling wealthy ministers 'deprived' makes zero sense."
          }
        ]
      },
      {
        stageDirection: "The train whistle shrieks in the distance; Orlova glances out at the dark pine trees flashing past.",
        npcLine: "Suppose I agree to hand over the letters. How do I know the ministry won't arrest me the moment we reach the border?",
        options: [
          {
            text: "The main thing is recovering the documents quietly—if you hand them over now, you're free to vanish abroad.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Quiet discretion. That is something an aristocrat can appreciate.",
            explanation: "'The main thing is' clarifies the deal and offers a clean exit."
          },
          {
            text: "We'll have to undergo a heated discussion with the ambassador once we arrive.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "I have no intention of meeting any ambassador in handcuffs!",
            explanation: "Mentioning a 'heated discussion' with officials scares her off."
          },
          {
            text: "I can assure you with certainty that you will be badly treated in prison!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Then I shall burn the letters in the stove right now! Stands up",
            explanation: "Error: Threatening her with prison destroys any chance of cooperation."
          }
        ]
      },
      {
        stageDirection: "She reaches into her fur muff, her fingers brushing against a wax-sealed envelope.",
        npcLine: "One detail still bothers me. How did your agency track me to this exact train carriage?",
        options: [
          {
            text: "Your forged passport was almost identical to a real one, except the stamp was upside down.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "A careless mistake by my forger. How embarrassing.",
            explanation: "'Almost identical' explains the deduction cleanly without bruising her ego."
          },
          {
            text: "We just got lucky and caught a glimpse of your luggage at the ticket booth.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "I never carry my own luggage, detective.",
            explanation: "Inaccurate detail makes her suspicious of your story."
          },
          {
            text: "Your plan came unstuck because your perfume caused nausea among the commuters!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "This is rare Parisian jasmine! How dare you insult me!",
            explanation: "Error: Insulting her perfume causes an immediate scene."
          }
        ]
      },
      {
        stageDirection: "As the train slows down approaching the border station, Orlova places the sealed envelope on the table.",
        npcLine: "You win this round, detective. Take the letters—and give this whole affair an uplifting ending by forgetting my name.",
        options: [
          {
            text: "Agreed. Step off on the left platform, steer clear of the main terminal, and we never met.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Farewell, detective. Slips into the corridor mist as the train halts",
            explanation: "'Steer clear of' provides a smart escape route and completes the mission."
          },
          {
            text: "I'll go along with that, albeit I might mention your disguise in my report.",
            type: "neutral",
            suspicionDelta: 10,
            points: 200,
            npcReply: "See that you keep it vague. Takes the envelope and leaves",
            explanation: "Works, though mentioning a report makes her slightly uneasy."
          },
          {
            text: "Actually, I'm going to seize your passport and hit the headlines with your arrest!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Tosses the envelope out the open train window into the river Good luck swimming for them!",
            explanation: "Error: Breaking the truce at the last second causes her to destroy the evidence."
          }
        ]
      }
    ]
  },

  // ==========================================
  // MISSION 9: THE UNDERGROUND CASINO BOSS (Madame Bella)
  // ==========================================
  {
    id: "m9",
    title: "High Stakes at the Mirage",
    characterName: "Bella Fontaine",
    characterRole: "Underground Casino Owner",
    avatar: "images/npc_bella.png",
    groups: ["B2 Adults"],
    initialSuspicion: 20,
    briefing: "Go undercover as a high-rolling gambler at Madame Bella's illegal roulette club to find out which city councilman is paying off massive gambling debts with stolen city funds.",
    steps: [
      {
        stageDirection: "Bella leans over the green velvet roulette table, watching you stack a tower of ivory chips.",
        npcLine: "You've been winning every spin for an hour, stranger. Are you just lucky, or are you cheating in my club?",
        options: [
          {
            text: "No tricks, Bella—I'm just stretching my luck tonight while the wheel is hot.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Haha! A gambler who knows when he's on a streak. Have a drink on the house.",
            explanation: "'Stretching my luck' sounds completely natural for a confident gambler."
          },
          {
            text: "I'm a professional in this field, so winning is just a routine chore for me.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "If you're a 'professional' card sharp, my bouncers will show you the alley.",
            explanation: "Calling gambling your 'field' makes a casino owner suspect cheating."
          },
          {
            text: "I'm winning by coincidence because your roulette table is run-down and spoiled!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "My tables are imported from Monte Carlo! Boys, check his pockets!",
            explanation: "Error: Insulting her expensive casino equipment triggers immediate hostility."
          }
        ]
      },
      {
        stageDirection: "She signals the bartender for two glasses of bourbon and lowers her voice over the jazz music.",
        npcLine: "Big spenders usually want something more than chips. What's your real game here?",
        options: [
          {
            text: "I'm looking to buy influence at City Hall, and I hear one of your regular VIPs is drowning in debt.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "You have sharp ears. Yes, a certain councilman owes me a small fortune.",
            explanation: "Smart criminal pretext that gets her talking about the corrupt official."
          },
          {
            text: "I fell in love with the atmosphere here and wanted to acquire a share of your club.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "The Mirage isn't for sale, darling.",
            explanation: "Not offensive, but doesn't lead her toward the target suspect."
          },
          {
            text: "I'm investigating who is responsible for stealing city tax money!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "An investigator?! Presses the hidden panic button under the bar",
            explanation: "Error: Openly admitting you're investigating theft blows your cover."
          }
        ]
      },
      {
        stageDirection: "Bella glances toward a shadowed VIP booth in the corner where a nervous man in a tuxedo is sweating.",
        npcLine: "That councilman is out of control at the tables. He promised to pay me tomorrow, but I have my doubts. Should I trust him?",
        options: [
          {
            text: "Not for a second—if you let him walk out without collateral, he'll try to get away with never paying.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Exactly what I was thinking. He already gave me a briefcase of city bonds as security.",
            explanation: "'Get away with' reinforces her distrust and gets her to reveal where the stolen bonds are."
          },
          {
            text: "He's an affluent politician, so it's no wonder he expects extra credit.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "Politicians are the worst payers in town.",
            explanation: "Valid observation, though less effective at making her spill details."
          },
          {
            text: "You should sympathise with his addiction and release all his debts immediately!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Are you his lawyer or something?! Get out of my sight!",
            explanation: "Error: Telling a ruthless casino boss to forgive debts sounds completely out of character."
          }
        ]
      },
      {
        stageDirection: "Suddenly, a loud argument erupts near the entrance as two drunk patrons knock over a poker table.",
        npcLine: "Ugh, look at that pandemonium by the door! Excuse me while my bouncers handle those fools.",
        options: [
          {
            text: "Take your time—I'll stay right here and steer clear of the commotion.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Stay put, I'll be right back. Walks toward the entrance, leaving her office door unlocked",
            explanation: "'Steer clear of' keeps you calm and gives you the opening to check the safe."
          },
          {
            text: "Let me help you knock them down and evict them from the building!",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "I pay big guys to do the muscle work, darling. Sit down.",
            explanation: "Drawing attention to yourself ruins the quiet infiltration."
          },
          {
            text: "This unsettling place is a hazard—I'm fleeing right now!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Running out with my chips? Stop him at the door!",
            explanation: "Error: Panicking over a minor bar fight makes you look guilty."
          }
        ]
      },
      {
        stageDirection: "Bella returns two minutes later, straightening her bracelet, right after you've photographed the stolen bonds in her office.",
        npcLine: "Sorry about the noise. Now, where were we? Were you planning to cash out your chips?",
        options: [
          {
            text: "Actually, I'll leave my winnings on the table for tomorrow night—keep in touch if the councilman folds.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "A classy high roller. You're welcome at the Mirage anytime.",
            explanation: "'Keep in touch' gives you a clean, natural exit with the evidence secured."
          },
          {
            text: "Yes, cash me out now—sitting in smoky clubs didn't do much for me tonight.",
            type: "neutral",
            suspicionDelta: 15,
            points: 200,
            npcReply: "Suit yourself. Cashier's window is on the left.",
            explanation: "A bit cold, though you still escape with the photos."
          },
          {
            text: "I'm calling the precinct right now to reveal your illegal casino!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Boys, lock the doors and smash his camera!",
            explanation: "Error: Announcing your arrest before leaving the room gets you trapped."
          }
        ]
      }
    ]
  },

  // ==========================================
  // MISSION 10: THE MOLE AT HEADQUARTERS (Lieutenant Vance / Internal Affairs)
  // ==========================================
  {
    id: "m10",
    title: "Shadow in the Precinct",
    characterName: "Inspector Sterling",
    characterRole: "Internal Affairs Suspect",
    avatar: "images/npc_sterling.png",
    groups: ["B2 Adults"],
    initialSuspicion: 30,
    briefing: "The toughest mission yet: you suspect senior Inspector Sterling is the mole leaking raid schedules to the mob. Corner him in the empty precinct archive without tipping him off too early.",
    steps: [
      {
        stageDirection: "Sterling stands by the metal filing cabinets late at night, holding a folder marked 'CONFIDENTIAL'.",
        npcLine: "The archive closed at eight, detective. What are you doing poking around the evidence room after hours?",
        options: [
          {
            text: "Just trying to declutter my cold-case files—I didn't expect to encounter anyone else down here.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Burning the midnight oil, eh? Dedication is rare these days.",
            explanation: "'Declutter' and 'encounter' provide a casual, believable excuse."
          },
          {
            text: "I had an urge to inspect the vault locks after hearing strange noises.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Strange noises? There's nobody down here except you and me.",
            explanation: "Sounding jumpy puts a veteran cop on high alert."
          },
          {
            text: "I'm looking for whoever is responsible for leaking our raid schedules!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Are you accusing a senior inspector in the dark, rookie? Watch your step!",
            explanation: "Error: Direct accusation without proof puts him immediately on the defensive."
          }
        ]
      },
      {
        stageDirection: "Sterling casually slips the confidential folder behind a pile of old traffic citations.",
        npcLine: "Speaking of leaks, the commissioner is appalled that the dock raid failed tonight. What do you think went wrong?",
        options: [
          {
            text: "It boils down to timing—the smugglers cleared out shortly after the warrant was signed at 6 PM.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Hmm... only four people in the building knew about that 6 PM signature.",
            explanation: "'Boils down to' and 'shortly after' subtly narrow down the suspect pool."
          },
          {
            text: "Apparently the smugglers were just lucky and fled by coincidence.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Organized crime doesn't survive on 'coincidence', detective.",
            explanation: "Playing naive doesn't press him at all."
          },
          {
            text: "I'm flabbergasted that you didn't precede the raid with a public announcement!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "A public announcement for a secret raid?! Have you lost your mind?",
            explanation: "Error: Nonsensical use of 'precede' and absurd tactical logic."
          }
        ]
      },
      {
        stageDirection: "Sterling eyes your badge, then glances at the landline telephone on the archive desk.",
        npcLine: "You're very observant for a junior officer. Be careful—digging into internal leaks can create a feeling of mystery that gets people hurt.",
        options: [
          {
            text: "I appreciate the warning, sir, though I'm not easily threatened when a case is this important.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Stubborn, aren't you? Just remember whose side you're on.",
            explanation: "'Threatened' shows courage while keeping the conversation professional."
          },
          {
            text: "I'm only trying to fulfil my duty and stick to the precinct handbook.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "The handbook won't save you from politics, kid.",
            explanation: "Safe, slightly rigid answer."
          },
          {
            text: "You're stretching your luck, Sterling—I know you're disguised as a crooked cop!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "That's it—you're suspended for insubordination! Hand over your badge!",
            explanation: "Error: Premature outburst + 'disguised' makes no sense here."
          }
        ]
      },
      {
        stageDirection: "You notice fresh green ink on Sterling's fingers—the exact same ink used to stamp the leaked raid map.",
        npcLine: "Why are you staring at my hands, detective? Did you find something in those files?",
        options: [
          {
            text: "Nothing major, sir—just an ambiguous signature on an old receipt that caught my eye.",
            type: "ideal",
            suspicionDelta: -15,
            points: 500,
            npcReply: "Old paperwork is full of smudges. Now lock up when you're done.",
            explanation: "Playing cool with 'ambiguous' keeps him from realizing you spotted the ink."
          },
          {
            text: "Your fingers are covered in green ink, which strikes me as odd!",
            type: "neutral",
            suspicionDelta: 25,
            points: 150,
            npcReply: "Quickly shoves hands into pockets I was fixing a leaky fountain pen!",
            explanation: "Pointing out the clue directly alerts him so he starts covering his tracks."
          },
          {
            text: "I'm going to seize your hands and reveal your slimy betrayal!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Draws his service revolver Step away from the door, detective!",
            explanation: "Error: Overly dramatic confrontation before backup arrives."
          }
        ]
      },
      {
        stageDirection: "Sterling walks toward the archive exit, pausing with his hand on the heavy steel door.",
        npcLine: "One last piece of advice: steer clear of the commissioner's office tomorrow morning. He doesn't like rookies with wild theories.",
        options: [
          {
            text: "Understood, Inspector. Have a quiet night—I'll wrap up here shortly.",
            type: "ideal",
            suspicionDelta: -10,
            points: 550,
            npcReply: "Goodnight, detective. Exits the archive, unaware you already photographed the hidden folder",
            explanation: "Calm, disciplined closing lets you take the evidence straight to the commissioner!"
          },
          {
            text: "Actually, I intend to present my insight to him first thing at dawn.",
            type: "neutral",
            suspicionDelta: 20,
            points: 200,
            npcReply: "Then you're making a grave mistake. Slams the door and hurries away",
            explanation: "Warning him gives him a head start to flee, though you still have the folder."
          },
          {
            text: "Your advice didn't do much for me—you're bound to be evicted from this precinct!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Pulls the fire alarm to trigger pandemonium and escapes with the folder",
            explanation: "Error: Taunting him lets him destroy the evidence and escape."
          }
        ]
      }
    ]
  },



 // ==========================================
  // ALICE: MISSION 1: THE DOCKSIDE SMUGGLER (Captain Vance)
  // ==========================================


  {
    id: "alice_m1",
    title: "Pier 9 Midnight Cargo",
    characterName: "Captain Vance",
    characterRole: "Harbor Smuggler",
    avatar: "images/npc_vance.png",
    groups: ["Alice"],
    initialSuspicion: 20,
    briefing: "You are posing as a crooked customs broker at the foggy harbor. Convince Captain Vance to reveal where the stolen gold bullion is hidden before his ship sails.",
    steps: [
      {
        stageDirection: "Vance leans against a wooden crate, shielding his cigarette from the harbor wind, and eyes your clean shoes.",
        npcLine: "You don't look like the usual dockyard rats I deal with. Who sent you down here?",
        options: [
          {
            text: "Hold on—I don't have a letter, but I'm sure you recognize the three midnight shipments I cleared for your boss last month.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Fair enough. Only an insider knows about those midnight manifests.",
            explanation: "'Hold on' and 'I'm sure' project calm confidence, while 'recognize' connects your past work to his crew."
          },
          {
            text: "I suppose we can both make a lot of money tonight if you don't waste time asking questions.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "I don't risk my ship on guesses, pal. Watch your tone.",
            explanation: "'Suppose' expresses uncertainty, which makes a cautious smuggler nervous."
          },
          {
            text: "Whatever! Leave me alone and let's just move the gold right now.",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Whatever'? Nobody on the waterfront talks like a spoiled kid. Are you a fed?",
            explanation: "'Whatever' shows indifference and 'leave me alone' is hostile—terrible when trying to build trust."
          }
        ]
      },
      {
        stageDirection: "The captain glances nervously at a patrol boat's searchlight sweeping across the dark water.",
        npcLine: "The coast guard has been patrolling this pier all evening. How did you slip past them?",
        options: [
          {
            text: "A patrol car was parked near the gate, so instead of taking the main road, I came through the tunnel below the bridge.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Smart move. Good instincts keep you breathing on these docks.",
            explanation: "'Instead of' and 'below' clearly describe a smart alternative route past the guards."
          },
          {
            text: "I found it difficult to drive through the city because of the thick fog tonight.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Fog doesn't explain how you got past armed guards at the gate.",
            explanation: "'Find it difficult' is used properly, but fails to answer his question about security."
          },
          {
            text: "Honestly, the guards looked like total weirdos, so I just walked right past them.",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Weirdos'? They carry rifles, pal! You're talking nonsense!",
            explanation: "'A weirdo' means an eccentric person and makes your cover story sound ridiculous."
          }
        ]
      },
      {
        stageDirection: "Vance pulls a rusty revolver from his coat and spins the cylinder slowly.",
        npcLine: "My last buyer tried to cheat me with fake bills. Why should I trust that you won't make a mistake like him?",
        options: [
          {
            text: "In my opinion, cheating a partner is useless when we can make ten times more working together.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's logic I respect. Put your hands where I can see them anyway.",
            explanation: "'In my opinion' introduces a reasonable argument, and 'useless' highlights why double-crossing makes no sense."
          },
          {
            text: "Just kidding—nobody here is going to cheat you! Take it easy, Captain.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "Save the jokes for later, kid. Business isn't a game.",
            explanation: "Saying 'just kidding' and 'take it easy' when a gun is drawn sounds too casual."
          },
          {
            text: "That's not the point! I'm proud that I never get along with honest people!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "What kind of amateur speech is that? Keep your hands up!",
            explanation: "Clumsy combination of 'that's not the point' and 'get along with' sounds unnatural and suspicious."
          }
        ]
      },
      {
        stageDirection: "He holsters the gun and points toward a leaking wooden fishing boat tied to the pier.",
        npcLine: "My main cargo ship broke down and needs time to repair. That small trawler is all we've got tonight. Can your crew handle it?",
        options: [
          {
            text: "It's a tough choice, but if we don't delay and make the most of the dark tide, we can load it before dawn.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "No excuses. That's what I like to hear.",
            explanation: "'A tough choice', 'delay', and 'make the most of' show realistic problem-solving under pressure."
          },
          {
            text: "We can try, though I expect it will take a couple of hours to move those heavy crates.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "We don't have 'a couple of hours' before the patrol comes back!",
            explanation: "'Expect' and 'a couple of' are fine, but suggesting a slow timeline worries him."
          },
          {
            text: "No problem, let's take a break first and decide tomorrow morning.",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "'Take a break'? The ship sails in an hour! Are you stalling for the cops?!",
            explanation: "Suggesting to 'take a break' during a time-sensitive smuggling run immediately blows your cover."
          }
        ]
      },
      {
        stageDirection: "Vance reaches inside his oilskin jacket and pulls out a salt-stained harbor map.",
        npcLine: "One last thing. If the harbor patrol flashes their lights at you in the fog, what's the play?",
        options: [
          {
            text: "We'll stay calm and explain that we're just local fishermen—it's clear they won't waste time searching an empty boat.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Haha! Clever. The gold is hidden under Ice Locker 4 at Pier 9. Don't be late.",
            explanation: "'Explain', 'clear', and 'waste' build a convincing cover story that earns his trust."
          },
          {
            text: "It depends on how close they get—maybe we can distract them with a flare.",
            type: "neutral",
            suspicionDelta: 5,
            points: 200,
            npcReply: "Risky, but it might work. Locker 4, Pier 9. Move.",
            explanation: "'It depends on' and 'distract' are logical, though a bit riskier than a quiet cover."
          },
          {
            text: "Never mind the patrol—I'll admit everything and confess if they stop us!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "'Admit' and 'confess'?! You're a cop! Deal's off!",
            explanation: "Using 'admit' and 'confess' confirms you plan to turn them in to the police."
          }
        ]
      }
    ]
  },

  // ==========================================
  // ALICE: MISSION 2: THE ART FORGER (Vivian Sterling)
  // ==========================================
  {
    id: "alice_m2",
    title: "The Crimson Canvas",
    characterName: "Vivian Sterling",
    characterRole: "High-Society Art Forger",
    avatar: "images/npc_vivian.png",
    groups: ["Alice"],
    initialSuspicion: 25,
    briefing: "Posing as a wealthy European art collector, infiltrate Vivian Sterling's private gallery and get her to admit the Renaissance painting is a forgery.",
    steps: [
      {
        stageDirection: "Vivian swirls a glass of champagne, studying your tailored suit with a razor-sharp gaze.",
        npcLine: "Private viewings at my gallery are strictly by invitation. How did a stranger like you discover this piece?",
        options: [
          {
            text: "I was wondering if you remember my uncle in Vienna—he told me I should come see your collection.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Ah, Vienna. Very few people appreciate true Old Masters anymore.",
            explanation: "'I was wondering' is a polite, sophisticated opener suitable for a wealthy collector."
          },
          {
            text: "I saw an advertisement in an art magazine and decided to visit your gallery.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "I never put advertisements in magazines. Who are you really?",
            explanation: "'Advertisement' is used correctly, but contradicts the secret nature of her gallery."
          },
          {
text: "I just moved house nearby and thought this dull building looked interesting.",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Nobody wanders into a locked penthouse gallery off the street. Security!",
explanation: "Calling her luxury gallery 'dull' and claiming you just 'moved house' ruins your cover."
}
]
},
{
stageDirection: "She pulls back a velvet curtain, revealing a dimly lit oil portrait in a heavy gold frame.",
npcLine: "They say this portrait belongs to a 16th-century royal family. Tell me honestly, what do you think?",
options: [
{
text: "In my opinion, the colors are amazing, though the dark reflection in the glass makes it a bit hard to see.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Spoken like a true connoisseur. Let me adjust the lamp for you.",
explanation: "'In my opinion', 'reflection', and 'a bit' sound natural and observant."
},
{
text: "It reminds me of a picture I saw in a museum review last week.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "If it looks like a museum piece, why are you offering so much cash?",
explanation: "'Reminds me of' and 'review' are accurate, though slightly lukewarm."
},
{
text: "Honestly, it looks disgusting and completely useless for my living room.",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'Disgusting' and 'useless'?! You have zero taste! Leave at once!",
explanation: "Insulting an artist's work as 'disgusting' and 'useless' destroys your rapport."
}
]
},
{
stageDirection: "Vivian steps closer, lowering her voice as she inspects your reaction to the price tag.",
npcLine: "The museum experts were difficult to persuade. Between us, why shouldn't I sell this to another buyer?",
options: [
{
text: "Because another buyer might change their mind and call the police, whereas I'm sure I want it.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Discretion is worth its weight in gold. I like how you think.",
explanation: "'Change their mind' and 'I'm sure' address her fear of a flaky buyer."
},
{
text: "Because I really envy your talent and promise to get along with your rules.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Flattery is nice, darling, but I care about safety.",
explanation: "'Envy' and 'get along with' are fine, though less convincing than guaranteeing discretion."
},
{
text: "Because other buyers are fragile weirdos who will vent to the newspapers!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "What on earth are you talking about? You sound completely erratic!",
explanation: "Calling wealthy collectors 'fragile weirdos' sounds unnatural and bizarre."
}
]
},
{
stageDirection: "She opens a mahogany desk drawer and pulls out a magnifying glass.",
npcLine: "Look closely at the artist's signature in the corner. Does anything seem strange to you?",
options: [
{
text: "Hold on—it turned out that the paint on the signature is much fresher than the rest of the canvas.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A sharp eye! Yes, I painted that signature myself three weeks ago.",
explanation: "'Hold on' and 'it turned out that' neatly lead her to confess the forgery."
},
{
text: "I find it difficult to read the letters without my glasses.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Look closer—only a true expert spots the detail.",
explanation: "'Find it difficult' is accurate, though it misses the clue she's hinting at."
},
{
text: "You made an embarrassing mistake—this is clearly a cheap board game picture!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "How dare you mock my work in my own home! Get out before I call my guards!",
explanation: "Calling her forgery 'embarrassing' and mocking her makes her hostile."
}
]
},
{
stageDirection: "Vivian smiles thinly, realizing you've figured out her secret, and reaches for a silver lighter.",
npcLine: "So you know I painted it. Tell me, collector—what stops me from burning this fragile canvas right now?",
options: [
{
text: "Don't waste a masterpiece—you should be proud of your skill, and I'm still ready to pay full price.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "You understand an artist's heart too well. Wire the funds, and the painting is yours.",
explanation: "'Waste' and 'proud' appeal to her ego and secure the evidence."
},
{
text: "If you burn it, we'll both lose out, so let's make the most of our deal.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "I suppose burning good work is a pity. Very well, let's finish the sale.",
explanation: "'Make the most of' works well, though appealing to her pride is stronger."
},
{
text: "Never mind the money—confess your crime right now and give up!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'Confess'?! You're a detective! I knew it!",
explanation: "Telling her to 'confess' and 'give up' immediately blows your undercover role."
}
]
}
]
},
// ==========================================
// ALICE: MISSION 3: THE CROOKED JUDGE (Judge Hawthorne)
// ==========================================
{
id: "alice_m3",
title: "Chambers of Corruption",
characterName: "Judge Hawthorne",
characterRole: "Corrupt Magistrate",
avatar: "images/npc_hawthorne.png",
groups: ["Alice"],
initialSuspicion: 25,
briefing: "Posing as a fixer for the city syndicate, meet Judge Hawthorne in his private chambers after hours to confirm he took a bribe to throw tomorrow's trial.",
steps: [
{
stageDirection: "Judge Hawthorne locks the heavy oak door of his office and adjusts his wire-rimmed glasses.",
npcLine: "Meeting in the courthouse at midnight is dangerous. Why couldn't your boss wait until morning?",
options: [
{
text: "Because the witness changed his mind tonight, so we couldn't delay coming here to see you.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Yes, that sudden change in the witness's story certainly complicated things.",
explanation: "'Changed his mind' and 'delay' explain the midnight urgency clearly."
},
{
text: "My boss had a busy schedule today and didn't want to rush things.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "A busy schedule? This is a major criminal trial, not a social club!",
explanation: "'Schedule' and 'rush' sound too casual for an urgent criminal matter."
},
{
text: "I was wondering if you wanted to vent about your day—just kidding!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "'Just kidding'?! You broke into my private chambers! Who sent you?",
explanation: "Joking around with a nervous judge destroys your credibility."
}
]
},
{
stageDirection: "The judge pours himself a glass of scotch, his hand trembling slightly as he eyes the briefcase you're carrying.",
npcLine: "The prosecutor has strong bank records. I find it difficult to dismiss the case without looking guilty.",
options: [
{
text: "In my opinion, you can explain that the police made a mistake with the search papers and throw the case out.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Brilliant. A paperwork error! Nobody can blame me if I follow the rules.",
explanation: "'In my opinion', 'explain', and 'made a mistake' offer a realistic legal loophole."
},
{
text: "Just pretend the records aren't clear and decide in our favor anyway.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Are you mad? The higher court would remove me in a week!",
explanation: "'Clear' and 'decide' are used well, but ignoring evidence outright is too risky for him."
},
{
text: "That's not the point! Just yawn during the trial and leave me alone!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Are you out of your mind?! You sound completely unprofessional!",
explanation: "Nonsensical and rude response that makes him doubt who sent you."
}
]
},
{
stageDirection: "Hawthorne leans across his desk, tapping a silver letter opener against a stack of legal briefs.",
npcLine: "The mayor is upset with me and wants me out of office. If this goes wrong, my career is over.",
options: [
{
text: "Take it easy—once you help us tomorrow, you'll own enough cash to move house to Europe.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "A quiet villa in Europe does sound rather nice after this winter...",
explanation: "'Take it easy', 'own', and 'move house' smoothly appeal to his desire for a safe retirement."
},
{
text: "It's a tough choice, I suppose, when you don't get along with the mayor.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "I don't need sympathy—I need guarantees!",
explanation: "Accurate use of 'tough choice' and 'get along with', though too passive."
},
{
text: "Everyone will envy you when you admit everything in front of the court!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'Admit everything'?! Is that a threat?! Get out of my chambers!",
explanation: "Suggesting he 'admit everything' sounds like a trap."
}
]
},
{
stageDirection: "He opens your briefcase, checking the bundles of cash inside before looking back up.",
npcLine: "This is only half of what we agreed upon. Where is the rest of the money?",
options: [
{
text: "I'm sure you'll get the other half right after you make the right choice in court tomorrow.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Fair enough. Business is business. You'll have your ruling by noon.",
explanation: "'I'm sure' and 'make a choice' reassure him about the second payment."
},
{
text: "It depends on how well the trial goes—for now, you'll have to make the most of this half.",
type: "neutral",
suspicionDelta: 25,
points: 150,
npcReply: "I don't 'make the most of' half a payment when risking prison! Tell your boss I want all of it.",
explanation: "'It depends on' sounds uncertain and makes the greedy judge nervous."
},
{
text: "Whatever—paying the full sum seemed unfair, so we kept the rest.",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "'Unfair'?! You're wearing a wire, aren't you?! Bailiff!!",
explanation: "Calling a bribe 'unfair' with 'whatever' immediately provokes him."
}
]
},
{
stageDirection: "Hawthorne closes the briefcase and pulls out a stamped court document from his drawer.",
npcLine: "Before I sign this paper, assure me your people won't leave any connection to me.",
options: [
{
text: "We already came up with a way to destroy the records, so nothing belongs to you on paper.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Good. Here is the signed order. Now leave before the night guard comes by.",
explanation: "'Came up with' and 'belongs' confirm he is protected—mission accomplished!"
},
{
text: "Don't waste energy worrying—we never make a mistake on jobs like this.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "I hope you're right. Take the paper and go.",
explanation: "Good use of 'waste' and 'make a mistake', though slightly less concrete."
},
{
text: "Actually, it turned out that I'm going to explain everything to the police tomorrow.",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Explain it to the police?! You ARE a detective! Guards!",
explanation: "Telling him you will report him to the police blows your cover."
}
]
}
]
},
// ==========================================
// ALICE: MISSION 4: THE JAZZ CLUB INFORMANT (Miles "Blue" Mercer)
// ==========================================
{
id: "alice_m4",
title: "Midnight at the Blue Note",
characterName: "Miles 'Blue' Mercer",
characterRole: "Jazz Pianist & Street Informant",
avatar: "images/npc_miles.png",
groups: ["Alice"],
initialSuspicion: 20,
briefing: "Meet nervous informant Miles Mercer in a smoky jazz club basement. Calm his paranoia so he hands over the microfilm hidden inside his trumpet case.",
steps: [
{
stageDirection: "Miles stops playing the piano, wipes sweat from his forehead, and glances toward the exit.",
npcLine: "You're late, man. Two guys in dark coats walked in a couple of minutes ago. I'm really upset and scared.",
options: [
{
text: "Take it easy—I checked them at the bar, and I'm sure they're just regular customers out of the rain.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Whew... alright. My nerves are shot after three days without sleep.",
explanation: "'Take it easy' and 'I'm sure' calm his panic immediately."
},
{
text: "They look a bit strange, so I suppose we should talk very quietly.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Strange?! You're not helping my blood pressure here, pal!",
explanation: "Agreeing they look 'a bit' strange feeds his paranoia."
},
{
text: "Stop acting like a weirdo and leave me alone with your silly stories!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "A weirdo?! Forget this, I'm out of here!",
explanation: "Insulting a terrified informant makes him bolt immediately."
}
]
},
{
stageDirection: "He leans over the piano keys, speaking barely above a whisper while the bass player tunes up.",
npcLine: "Ever since the gang realized someone leaked their secrets, nobody gets along with me anymore. They know.",
options: [
{
text: "That's why your survival comes first—give me the film, and we'll help you move house to a safe town.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A safe town sounds like paradise right about now.",
explanation: "'Survival' and 'move house' offer concrete protection and calm him down."
},
{
text: "I know you find it difficult, so don't give up yet.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Easy for you to say—you're not the one they're hunting!",
explanation: "'Find it difficult' and 'give up' are accurate, but don't offer a solution."
},
{
text: "It's embarrassing that you're scared—just go vent to the bartender instead.",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Embarrassing?! Are you trying to get me killed?",
explanation: "Calling his fear 'embarrassing' destroys all trust."
}
]
},
{
stageDirection: "Miles clutches his leather instrument case tightly to his chest.",
npcLine: "Before I give you this film, tell me—did the chief really agree to drop my old charges?",
options: [
{
text: "Yes, it turned out that your tip was so helpful that the chief agreed—it's completely fair.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Okay, okay. That's all I needed to hear.",
explanation: "'It turned out that' and 'fair' give him the clear confirmation he needs."
},
{
text: "Well, it depends on what is on the film, so I can't promise everything yet.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "'It depends'?! I'm risking my life for 'it depends'?!",
explanation: "'It depends on' sounds uncertain and scares an anxious witness."
},
{
text: "Just kidding—you'll have to confess to your old crimes first!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "You're joking about my freedom?! Forget the deal!",
explanation: "Saying 'just kidding' about his freedom ruins the negotiation."
}
]
},
{
stageDirection: "A waiter drops a tray of glasses nearby; Miles flinches violently.",
npcLine: "What was that noise?! Did someone just block the stairs above us?",
options: [
{
text: "Hold on—it was just a waiter dropping dishes. Don't let a small noise distract you.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Right... deep breath. Just a waiter. My stomach is in knots.",
explanation: "'Hold on' and 'distract' keep him focused during a false alarm."
},
{
text: "Never mind the noise—if they come down, we'll decide what to do.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Decide when they're shooting?! That's not a plan!",
explanation: "'Never mind' feels too dismissive when he is panicking."
},
{
text: "That's not the point—stop yawning and look at the reflection in the mirror!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Yawning?! I'm terrified, not sleepy! Have you lost your mind?!",
explanation: "Accusing a panicked man of 'yawning' makes no sense."
}
]
},
{
stageDirection: "Miles finally opens the latch on his trumpet case and reaches inside the velvet lining.",
npcLine: "Here it is. Once you walk out that door, what happens to me?",
options: [
{
text: "My partner is waiting in a car right outside—let's make the most of this quiet moment and get you out safely.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Bless you, detective. Take the film and nail those guys.",
explanation: "'Make the most of' urges smart action and closes the mission cleanly."
},
{
text: "Instead of using the front door, slip out through the kitchen below.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "Alright, through the kitchen. Here's the film.",
explanation: "'Instead of' and 'below' give a valid escape route, though less supportive."
},
{
text: "Whatever happens, happens—your safety is useless to me once I have the film.",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "You double-crossing snake! Slams the case shut and bolts",
explanation: "Calling his safety 'useless' with 'whatever' causes an instant betrayal."
}
]
}
]
},
// ==========================================
// ALICE: MISSION 5: THE ROOKIE REPORTER (Clara Bell)
// ==========================================
{
id: "alice_m5",
title: "Off the Record",
characterName: "Clara Bell",
characterRole: "Investigative Photojournalist",
avatar: "images/npc_clara.png",
groups: ["Alice"],
initialSuspicion: 20,
briefing: "Young reporter Clara Bell accidentally photographed the syndicate's getaway driver. Convince her to hand over the negatives before she publishes them and gets targeted.",
steps: [
{
stageDirection: "Clara holds her flashbulb camera defensively, squinting at your trench coat under the streetlamp.",
npcLine: "You're blocking my way to the newspaper office, mister. Why should I stop now?",
options: [
{
text: "Because I'm sure that printing that photo tonight will put your life in danger.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "You think I'm scared of a few threats? Wait... how do you know what's on the film?",
explanation: "'I'm sure' delivers a confident, serious warning that makes her pause."
},
{
text: "Because I was wondering if you could delay printing it until tomorrow morning.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Delay a front-page scoop? Are you kidding?!",
explanation: "'I was wondering' is polite, but too soft for an urgent life-or-death warning."
},
{
text: "Because your photos are dull and useless—just give up and go home!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Touch my camera and I'll scream for the cops! Steps back",
explanation: "Insulting her work as 'dull' and 'useless' immediately antagonizes her."
}
]
},
{
stageDirection: "She clutches the film roll tightly, glancing at the darkened windows across the street.",
npcLine: "My editor wants this story on the front page by 6 AM. How do I know you're really a detective?",
options: [
{
text: "Look at my badge—if I worked for the gang, I wouldn't be trying to persuade you politely in the rain.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Point taken. Mobsters don't usually ask nicely on the sidewalk.",
explanation: "'Persuade' highlights your peaceful approach and builds credibility."
},
{
text: "It's clear I'm a detective—just recognize my coat and trust me.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Anyone can buy a trench coat! That proves nothing.",
explanation: "'Clear' and 'recognize' are used fine, but the argument is weak."
},
{
text: "Leave me alone with your questions—you're making a huge mistake!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "If you're going to be rude, stay away from me!",
explanation: "'Leave me alone' sounds aggressive and makes her distrust you."
}
]
},
{
stageDirection: "Clara's expression softens slightly as she realizes the danger, though her pride still resists.",
npcLine: "I spent three weeks freezing on stakeouts for this shot. Giving it up feels like wasting all my hard work.",
options: [
{
text: "It's a tough choice, Clara, but if you let us arrest him first, you'll get the full exclusive interview.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "An exclusive interview with the arrest team? Now that sounds fair...",
explanation: "'A tough choice' shows empathy, and offering an exclusive respects her effort."
},
{
text: "Don't be upset—you'll discover another good story next week.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Next week?! This is the biggest story of the year!",
explanation: "Telling her not to be 'upset' dismisses her hard work."
},
{
text: "That's not the point—you're just proud and don't want to admit I'm right!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Nobody talks to me like that! I'm printing it tonight!",
explanation: "Accusing her of being too 'proud' to 'admit' she's wrong pushes her away."
}
]
},
{
stageDirection: "A black car slows down at the end of the block, its headlights illuminating the wet street.",
npcLine: "Hold on... that dark sedan has passed by twice. Did someone spot my camera flash?",
options: [
{
text: "In my opinion, they definitely saw the flash—step into this doorway before they notice us.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Good catch! Ducks into the shadowed doorway beside you",
explanation: "'In my opinion' gives a quick, decisive assessment of the threat."
},
{
text: "I suppose they might be lost, so let's wait a bit and see.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Wait in the open?! Do I look crazy to you?",
explanation: "'Suppose' and 'a bit' sound too hesitant when danger is right there."
},
{
text: "Never mind the car—it reminds me of my cousin's old taxi!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Are you blind?! That's a gang car! Turns and bolts down the alley",
explanation: "Saying 'never mind' to a dangerous car makes you look incompetent."
}
]
},
{
stageDirection: "As the sedan speeds away, Clara exhales and slowly opens the back of her camera.",
npcLine: "Okay, you saved me. If I give you the film now, promise you won't change your mind about my interview.",
options: [
{
text: "I promise—once we make the arrest at dawn, we'll make the most of your story on the front page.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Deal, detective. Hands over the film roll Don't forget!",
explanation: "'Make the most of' seals the partnership and completes the mission."
},
{
text: "It depends on what the captain says, though I'll try to arrange it.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "You better not forget, or I'll write about it anyway. Here's the film.",
explanation: "'It depends on' makes her slightly wary, though she still hands over the film."
},
{
text: "Just kidding—once I take the film, I'll pretend we never met!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Over my dead body! Snaps the camera shut and runs",
explanation: "Joking with 'just kidding' right at the end breaks trust completely."
}
]
}
]
},
{
    id: "alice_m6",
    title: "Whiskers in the Rain",
    characterName: "Slick Whiskers",
    characterRole: "Alleyway Boss & Night Watch",
    avatar: "images/npc_whiskers.png",
    groups: ["Alice"],
    initialSuspicion: 20,
    briefing: "Meet Slick Whiskers on the rainy rooftops behind the fish market. He saw who dumped the stolen jewelry box into the canal, but he only trades secrets for respect and sharp wits.",
    steps: [
      {
        stageDirection: "Whiskers adjusts his tiny trilby hat, flicks rainwater off his trench coat, and narrows his golden eyes.",
        npcLine: "You're heavy-footed for a night prowler, human. Why are you snooping around my alley at this hour?",
        options: [
          {
            text: "A jewel thief ran through here an hour ago, and I was wondering if you noticed which way he went.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Purr... polite and sharp. Nothing moves in this alley without these eyes seeing it.",
            explanation: "'I was wondering' is polite and respectful, which immediately wins over a proud informant."
          },
          {
            text: "I came up above the street because I found it difficult to walk in the rain.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Nobody climbs a fire escape in a storm just to stay dry, pal.",
            explanation: "'Above' and 'found it difficult' are accurate, but sound like a weak excuse."
          },
          {
            text: "Leave me alone—I'm just looking at my reflection in the puddles like a weirdo!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Weirdo'? Get off my roof before I scratch your trench coat! *Hisses*",
            explanation: "Calling yourself a 'weirdo' and telling him 'leave me alone' kills the conversation."
          }
        ]
      },
      {
        stageDirection: "He licks a paw nonchalantly while glancing down at a dumpster behind the seafood restaurant.",
        npcLine: "Maybe I saw a guy in a wet coat, and maybe I didn't. What's in it for me if I help you?",
        options: [
          {
            text: "It's only fair that I pay for good info—I'll bring you a couple of fresh fish from the market at dawn.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Fresh fish at dawn? Now you're speaking my language, detective.",
            explanation: "'Fair' and 'a couple of' offer a specific, appealing reward for the character."
          },
          {
            text: "If you help me, I'll persuade the captain to let you sleep inside the warm station.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Sleep at a police station? Do I look like a house pet to you?!",
            explanation: "'Persuade' is used well, but offering a police station insults a street boss."
          },
          {
            text: "Whatever—helping the police is a good deed, so don't waste my time asking for food.",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Don't waste YOUR time? Then solve your own mystery! *Turns tail*",
            explanation: "Using 'whatever' and refusing a reward immediately ends his cooperation."
          }
        ]
      },
      {
        stageDirection: "Whiskers hops onto a wooden shipping crate, leaning closer to whisper.",
        npcLine: "The guy was in a hurry. He dropped a heavy box, tried to repair the broken lock, and muttered angrily.",
        options: [
          {
            text: "Can you explain what he looked like? Was there anything clear you remember about his face?",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Very clear—he had a thick red scar above his left eyebrow and smelled like cheap cigars.",
            explanation: "'Explain' and 'clear' prompt him to share specific visual details."
          },
          {
            text: "I suppose he was upset because the box was too fragile to drop.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "He wasn't worried about the box—he was scared of being caught.",
            explanation: "'Suppose', 'upset', and 'fragile' make sense, though they miss asking for suspect details."
          },
          {
            text: "I'm sure he was just a kind neighbor who made a mistake!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "A kind neighbor running at 2 AM with a crowbar? Are you blind?!",
            explanation: "Calling a fleeing burglar 'kind' makes you sound completely naive."
          }
        ]
      },
      {
        stageDirection: "A distant thunderclap rumbles over the harbor; Whiskers flicks an ear toward the canal.",
        npcLine: "Before he ran off, he threw the box into the water below the bridge. If you delay, it will sink for good.",
        options: [
          {
            text: "You're right—we must rush and make the most of every second before the water ruins the clues.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's the spirit of a real investigator.",
            explanation: "'Rush' and 'make the most of' show urgency and validate his tip."
          },
          {
            text: "We'll take a break after this and search the water in the morning.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "In the morning that box will be halfway to the ocean!",
            explanation: "Suggesting to 'take a break' when evidence is sinking sounds far too slow."
          },
          {
            text: "Never mind the box—that's not the point of my walk tonight!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Then why did you climb up here to bother me?! *Hisses angrily*",
            explanation: "'Never mind' and 'that's not the point' dismiss the exact clue you came for."
          }
        ]
      },
      {
        stageDirection: "Whiskers tips his tiny hat with one paw before melting back into the shadows.",
        npcLine: "One last tip, human: stay away from the warehouse on 4th Street tonight. Big trouble is waiting there.",
        options: [
          {
            text: "I'm sure you're right—instead of going there alone, I'll bring the whole squad at dawn.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Smart human. Don't forget my fresh fish in the morning!",
            explanation: "'I'm sure' and 'instead of' show smart caution and wrap up the scene cleanly."
          },
          {
            text: "I'll decide later whether to check that building on my way back.",
            type: "neutral",
            suspicionDelta: 15,
            points: 200,
            npcReply: "Don't say I didn't warn you, pal.",
            explanation: "'Decide' is fine, though sounding careless makes him skeptical."
          },
          {
            text: "Just kidding—I love danger, so I'm going to break into that warehouse right now!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Nine lives wouldn't save you in there! *Vanishes into the dark*",
            explanation: "Ignoring a serious warning with 'just kidding' ruins your credibility."
          }
        ]
      }
    ]
  },

  // ==========================================
  // ALICE: MISSION 7: THE FORENSIC CHEMIST (Dr. Aris Thorne)
  // ==========================================
  {
    id: "alice_m7",
    title: "The Bitter Vial",
    characterName: "Dr. Aris Thorne",
    characterRole: "Black-Market Chemist",
    avatar: "images/npc_thorne.png",
    groups: ["Alice"],
    initialSuspicion: 25,
    briefing: "Posing as a desperate syndicate lieutenant, visit underground chemist Dr. Thorne in his hidden lab to identify the rare toxin used to poison the city's district attorney.",
    steps: [
      {
        stageDirection: "Dr. Thorne adjusts his magnifying glass, peering through a bubbling glass bottle without looking up.",
        npcLine: "My secret lab isn't listed anywhere. How did a stranger like you discover this place?",
        options: [
          {
            text: "Your skill is famous—even our top rivals envy your work, and my boss told me where to find you.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Flattery backed by truth. You've done your homework.",
            explanation: "'Envy' appeals directly to his scientific pride and explains how you found him."
          },
          {
            text: "I came up with a way to track your chemical deliveries to this basement.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Tracked my deliveries?! That sounds like police work. Who sent you?!",
            explanation: "'Came up with' is accurate, but admitting you tracked him makes him paranoid."
          },
          {
            text: "I was looking for a dull board game shop and walked into this disgusting cellar by mistake!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "A board game shop?! You're a cop! *Reaches for a bottle of acid*",
explanation: "Calling his lab 'disgusting' and using a silly cover story blows your cover."
}
]
},
{
stageDirection: "Thorne sets down his dropper and points at a locked steel cabinet lined with warning labels.",
npcLine: "The poison you're asking about works in minutes and leaves zero trace. Why do you need it?",
options: [
{
text: "Someone in our crew couldn't keep a secret, and for our survival, the boss needs him gone quietly.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Ah, internal security. Discreet and necessary.",
explanation: "'Survival' fits the criminal pretext logically and persuasively."
},
{
text: "In my opinion, it's always useful to own a bottle just in case.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Deadly poison isn't something you buy 'just in case', my friend.",
explanation: "'In my opinion' and 'own' are fine, but the reason sounds too vague."
},
{
text: "We want to pour it into the city reservoir—whatever happens, happens!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Mass poisoning?! I'm a chemist, not a madman! Get out!",
explanation: "Way too extreme—even black-market dealers won't work with maniacs."
}
]
},
{
stageDirection: "He pulls a small dark bottle from the shelf, holding it up to the dim desk lamp.",
npcLine: "Making this formula is dangerous—one small mistake and the whole lab blows up. My price is ten thousand.",
options: [
{
text: "Money isn't an issue—I'm sure the boss will pay double if you admit you sold a bottle like this last week.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Last week? Yes, I sold two bottles to a man with a silver cane. Why do you ask?",
explanation: "'I'm sure' and 'admit' smoothly nudge him into confirming the recent sale."
},
{
text: "Ten thousand is a bit high, so we'll have to make a choice about the budget.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I don't bargain over rare formulas.",
explanation: "Hesitating over price slows down the interrogation."
},
{
text: "That price isn't fair—stop trying to vent and lower it right now!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Nobody tells me what is 'fair' in my own lab! This meeting is over!",
explanation: "Arguing about what is 'fair' with a black-market dealer ruins the deal."
}
]
},
{
stageDirection: "Thorne suddenly pauses, squinting suspiciously at your question about last week's sale.",
npcLine: "Hold on... why do you care who bought a bottle from me last week? What's going on?",
options: [
{
text: "Because it turned out that our traitor bought poison first—we want to know if he came to you.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Fair point. He paid in gold coins, so I didn't ask his name.",
explanation: "'It turned out that' gives a believable criminal reason for asking."
},
{
text: "I was wondering if you could explain how to stop the poison if someone drinks it by accident.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Stop the poison?! Why would a mobster ask for a cure?!",
explanation: "Asking for a cure immediately reveals you're trying to save the victim."
},
{
text: "It's embarrassing that you didn't write his name in your schedule!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Keep records of illegal poison sales?! You're a cop! Reaches for the alarm",
explanation: "Expecting an illegal dealer to keep a 'schedule' of buyers blows your cover."
}
]
},
{
stageDirection: "Thorne writes down the chemical formula on a slip of paper, keeping one hand near his desk drawer.",
npcLine: "Here is the exact formula. Tell me, how do I know your boss won't try to get rid of me after this?",
options: [
{
text: "Because a genius like you is too valuable to lose—you're completely safe with us.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Good. Mutual respect is the best protection. Leave the cash on the table.",
explanation: "Reassuring him keeps him calm and secures the formula."
},
{
text: "Take it easy—I'm sure we'll work together again next month.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "See that we do. Now take the paper and leave.",
explanation: "'Take it easy' and 'I'm sure' work well, though slightly less specific."
},
{
text: "Honestly, I expect the boss will decide to shut down your lab tomorrow.",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Try it and I'll blow us both up! Throws a smoke flask and escapes",
explanation: "Telling him you 'expect' his lab to be shut down ruins the mission."
}
]
}
]
},
// ==========================================
// ALICE: MISSION 8: THE NIGHT TRAIN BLACKMAILER (Countess Orlova)
// ==========================================
{
id: "alice_m8",
title: "Express to Midnight",
characterName: "Countess Orlova",
characterRole: "Aristocratic Blackmailer",
avatar: "images/npc_orlova.png",
groups: ["Alice"],
initialSuspicion: 25,
briefing: "Aboard the overnight sleeper train, confront Countess Orlova in the dining car and recover the stolen diplomatic letters before the train crosses the border.",
steps: [
{
stageDirection: "The Countess sips tea from a delicate porcelain cup as the train rattles through the dark countryside.",
npcLine: "This dining car is for first-class guests only. What brings a detective into my carriage?",
options: [
{
text: "I'm sure you already recognize my face from the station—let's talk about the stolen letters.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Direct and clever. Very well, sit down before my tea gets cold.",
explanation: "'I'm sure' and 'recognize' establish immediate confidence and control."
},
{
text: "The second-class car was a bit noisy, so I decided to move up here.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "A detective doesn't switch carriages just for peace and quiet, monsieur.",
explanation: "'A bit' and 'decided' sound too casual for an official confrontation."
},
{
text: "Leave me alone—I just wanted to see your reflection in the train window!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "How terribly rude! Conductor, remove this weirdo at once!",
explanation: "Rude and nonsensical line that gets you thrown out of the carriage."
}
]
},
{
stageDirection: "She opens a silver cigarette case, tapping a cigarette lightly on the tablecloth.",
npcLine: "Those secret letters could ruin three powerful ministers. Why shouldn't I sell them to the highest bidder?",
options: [
{
text: "Because in my opinion, blackmailing ministers is a terrible mistake that will destroy your life.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A dramatic warning, yet... not entirely wrong.",
explanation: "'In my opinion' delivers a calm, persuasive warning about the consequences."
},
{
text: "Because stealing letters that belong to the government isn't fair.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Spare me the lecture on what is 'fair', detective.",
explanation: "'Belong' and 'fair' are accurate, but moralizing doesn't sway a blackmailer."
},
{
text: "Because it's disgusting and embarrassing—you must confess to the conductor!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Confess to the conductor?! Do you take me for a child?",
explanation: "Calling her actions 'disgusting' and 'embarrassing' triggers immediate hostility."
}
]
},
{
stageDirection: "The train whistle shrieks in the distance; Orlova glances out at the dark pine trees flashing past.",
npcLine: "Suppose I give you the letters. How do I know the police won't arrest me at the border?",
options: [
{
text: "It's a tough choice for you, but if you hand them over quietly now, we'll let you walk away free.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Quiet discretion. That is an offer an aristocrat can accept.",
explanation: "'A tough choice' shows understanding while offering a clear, safe deal."
},
{
text: "It depends on what the chief says when we reach the next station.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I am not putting my freedom in the hands of 'it depends'!",
explanation: "'It depends on' creates uncertainty and makes her unwilling to cooperate."
},
{
text: "Never mind your freedom—I expect you'll spend years behind bars!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Then I shall burn the letters in the stove right now! Stands up",
explanation: "Dismissing her freedom with 'never mind' destroys the negotiation."
}
]
},
{
stageDirection: "She reaches into her fur muff, her fingers brushing against a wax-sealed envelope.",
npcLine: "One thing still puzzles me. How did you discover I was on this exact night train?",
options: [
{
text: "Your fake passport reminded me of an old case, and the clerk remembered your ticket schedule.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "A careless mistake by my forger. How annoying.",
explanation: "'Reminded me of' and 'schedule' explain your detective work logically."
},
{
text: "I found it difficult at first, until it turned out that your driver left a clue.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "I didn't take a driver to the station, detective.",
explanation: "Inaccurate detail makes her suspicious of your story."
},
{
text: "Just kidding—I didn't know you were here until I saw your weirdo hat!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "This is a Parisian designer hat! How dare you insult me!",
explanation: "Joking and insulting her hat causes an immediate scene."
}
]
},
{
stageDirection: "As the train slows down approaching the border station, Orlova places the sealed envelope on the table.",
npcLine: "You win this round, detective. Take the letters—and keep your promise to forget you ever saw me.",
options: [
{
text: "A deal is a deal. Slip off the train instead of walking through the main hall, and you're safe.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Farewell, detective. Slips into the corridor mist as the train halts",
explanation: "'Instead of' gives a smart exit tip and completes the mission smoothly."
},
{
text: "Take it easy—I won't rush to put your name in my report.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "See that you don't put it in at all. Leaves the envelope and exits",
explanation: "'Take it easy' and 'rush' work, though mentioning a report makes her slightly wary."
},
{
text: "Actually, I changed my mind—you're under arrest right now!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Tosses the envelope out the open window into the river Good luck swimming for them!",
explanation: "Saying 'I changed my mind' at the last second makes her destroy the evidence."
}
]
}
]
},
// ==========================================
// ALICE: MISSION 9: THE UNDERGROUND CASINO BOSS (Bella Fontaine)
// ==========================================
{
id: "alice_m9",
title: "High Stakes at the Mirage",
characterName: "Bella Fontaine",
characterRole: "Underground Casino Owner",
avatar: "images/npc_bella.png",
groups: ["Alice"],
initialSuspicion: 20,
briefing: "Go undercover as a high-rolling gambler at Madame Bella's illegal roulette club to find out which city councilman is paying off massive gambling debts with stolen city funds.",
steps: [
{
stageDirection: "Bella leans over the green velvet roulette table, watching you stack a tower of ivory chips.",
npcLine: "You've been winning every spin for an hour, stranger. Are you just lucky, or are you cheating in my club?",
options: [
{
text: "No tricks, Bella—I'm just making the most of a lucky night while the wheel is hot.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Haha! A gambler who knows when he's on a streak. Have a drink on the house.",
explanation: "'Making the most of' sounds completely natural for a confident high roller."
},
{
text: "I suppose I'm just good at games, even dull ones like roulette.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "If my roulette table is 'dull', you can take your money elsewhere.",
explanation: "Calling her casino game 'dull' offends the club owner."
},
{
text: "I'm cheating because your fragile little wheel is useless!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Cheating in my club?! Boys, throw him in the alley!",
explanation: "Admitting to cheating and calling her equipment 'useless' gets you thrown out."
}
]
},
{
stageDirection: "She signals the bartender for two glasses of bourbon and lowers her voice over the jazz music.",
npcLine: "Big spenders usually want something more than chips. What's your real reason for coming here?",
options: [
{
text: "I'm looking to make friends at City Hall, and I heard one of your regular guests owes you a fortune.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "You have sharp ears. Yes, a certain councilman is in deep trouble here.",
explanation: "Clever cover story that gets her talking about the indebted politician."
},
{
text: "I was wondering if you could introduce me to some rich people who own businesses here.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I run a card club, darling, not a business club.",
explanation: "'I was wondering' and 'own' are polite, but don't steer her toward the target."
},
{
text: "I'm a police officer trying to discover who stole city money!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "A police officer?! Presses the hidden alarm button under the bar",
explanation: "Blurting out your real job blows your cover immediately."
}
]
},
{
stageDirection: "Bella glances toward a shadowed VIP booth in the corner where a nervous man in a tuxedo is sweating.",
npcLine: "That councilman keeps losing, and he promised to pay me tomorrow. Should I trust his word?",
options: [
{
text: "In my opinion, he'll change his mind tomorrow unless you hold onto something valuable tonight.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Exactly what I thought. He already gave me a locked briefcase of city bonds as security.",
explanation: "'In my opinion' and 'change his mind' prompt her to reveal where the stolen bonds are."
},
{
text: "I'm sure he's an honest man who will never make a mistake with his debts.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Politicians are never honest when they owe money, darling.",
explanation: "Sounding naive makes her dismiss your advice."
},
{
text: "You should give up asking for money and let him vent about his problems!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Give up on fifty thousand dollars?! Are you out of your mind?!",
explanation: "Telling a casino owner to 'give up' on a huge debt makes zero sense."
}
]
},
{
stageDirection: "Suddenly, a loud argument erupts near the entrance as two drunk patrons knock over a table.",
npcLine: "Look at that mess by the door! Hold on while my guards throw those troublemakers out.",
options: [
{
text: "Take it easy—I'll stay right here and won't let the noise distract me from my drink.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Stay put, I'll be right back. Walks toward the entrance, leaving her office door open",
explanation: "'Take it easy' and 'distract' keep you calm and give you access to her office."
},
{
text: "Let me help you—I get along with angry customers very well!",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I pay big guys to handle fights, darling. Sit down.",
explanation: "Drawing attention to yourself ruins the quiet infiltration."
},
{
text: "This place is disgusting—I'm going to rush out the back door right now!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Running out with my chips? Stop him at the door!",
explanation: "Panicking and running makes you look guilty immediately."
}
]
},
{
stageDirection: "Bella returns two minutes later, straightening her bracelet, right after you've photographed the stolen bonds in her office.",
npcLine: "Sorry about that. Now, where were we? Are you ready to cash in your chips?",
options: [
{
text: "Actually, hold onto my winnings for tomorrow—I'm sure I'll be back to play again.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "A classy high roller. You're welcome at the Mirage anytime.",
explanation: "'I'm sure' gives a smooth, natural exit with the evidence secured."
},
{
text: "Never mind the chips—I'm a bit tired, so I'm heading home for tonight.",
type: "neutral",
suspicionDelta: 15,
points: 200,
npcReply: "Suit yourself. See you around, stranger.",
explanation: "'Never mind' and 'a bit' work, though leaving chips behind is more convincing."
},
{
text: "That's not the point—I'm calling the police to confess what I just found in your office!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "In my office?! Boys, lock the doors and grab him!",
explanation: "Revealing you searched her office before leaving gets you trapped."
}
]
}
]
},
// ==========================================
// ALICE: MISSION 10: THE MOLE AT HEADQUARTERS (Inspector Sterling)
// ==========================================
{
id: "alice_m10",
title: "Shadow in the Precinct",
characterName: "Inspector Sterling",
characterRole: "Internal Affairs Suspect",
avatar: "images/npc_sterling.png",
groups: ["Alice"],
initialSuspicion: 30,
briefing: "The toughest mission yet: you suspect senior Inspector Sterling is the mole leaking raid schedules to the mob. Corner him in the empty precinct archive without tipping him off too early.",
steps: [
{
stageDirection: "Sterling stands by the metal filing cabinets late at night, holding a folder marked 'CONFIDENTIAL'.",
npcLine: "The archive closed at eight, detective. What are you doing down here after hours?",
options: [
{
text: "I was wondering where the old harbor files were—I didn't expect to find anyone else working so late.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Working late on cold cases? Dedication is rare these days.",
explanation: "'I was wondering' and 'expect' provide a polite, believable excuse."
},
{
text: "I couldn't sleep, so instead of going home, I came down to read old reports.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Reading old reports at midnight? That's an unusual hobby.",
explanation: "'Instead of' is used fine, but the excuse sounds slightly odd."
},
{
text: "Leave me alone—I'm trying to discover which weirdo is leaking secrets!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Are you talking to a senior inspector like that, rookie? Watch your step!",
explanation: "Being rude and openly mentioning leaks puts him immediately on guard."
}
]
},
{
stageDirection: "Sterling casually slips the confidential folder behind a pile of old traffic reports.",
npcLine: "Speaking of leaks, the chief is angry that tonight's raid failed. Why do you think the gang escaped?",
options: [
{
text: "It turned out that the gang left ten minutes after our schedule was signed—someone inside told them.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Hmm... only four people in the building knew about that schedule.",
explanation: "'It turned out that' and 'schedule' subtly narrow down the suspect pool."
},
{
text: "I suppose the gang just got lucky and didn't make a mistake tonight.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Big gangs don't survive on luck, detective.",
explanation: "'Suppose' and 'make a mistake' sound too passive and naive."
},
{
text: "Just kidding—nobody escaped! We're having a board game party at the docks!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "A board game party?! Have you lost your mind, detective?",
explanation: "Making absurd jokes during a serious investigation ruins your credibility."
}
]
},
{
stageDirection: "Sterling eyes your badge, then glances at the landline telephone on the archive desk.",
npcLine: "You're very sharp for a junior officer. Be careful—asking too many questions around here isn't good for your survival.",
options: [
{
text: "I appreciate the warning, sir, but I won't give up when an honest officer's reputation is on the line.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Stubborn, aren't you? Just remember who signs your reports.",
explanation: "'Survival' and 'give up' show quiet courage while keeping things professional."
},
{
text: "Take it easy, Inspector—I'm only trying to do a fair job here.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Don't tell a senior officer to 'take it easy', kid.",
explanation: "Telling a superior officer 'take it easy' sounds disrespectful."
},
{
text: "That's not the point! Admit that you're the traitor and confess right now!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "That's it—you're suspended! Hand over your badge immediately!",
explanation: "Accusing him without evidence in hand gets you suspended on the spot."
}
]
},
{
stageDirection: "You notice fresh green ink on Sterling's fingers—the exact same ink used to stamp the leaked raid map.",
npcLine: "Why are you staring at my hands, detective? Did you recognize something?",
options: [
{
text: "Never mind my stare, sir—the green ink on your fingers just reminded me of an old stamp on my desk.",
type: "ideal",
suspicionDelta: -15,
points: 500,
npcReply: "Yes, these old office pens always leak. Now lock up when you're finished.",
explanation: "'Never mind' and 'reminded me of' deflect his suspicion while locking in the clue."
},
{
text: "Hold on—why do you have green ink on your fingers? That looks suspicious!",
type: "neutral",
suspicionDelta: 25,
points: 150,
npcReply: "Quickly hides hands in pockets I was fixing a broken pen! Mind your own business!",
explanation: "Pointing out the clue directly alerts him so he starts covering his tracks."
},
{
text: "It's embarrassing how messy your hands are—you made a huge mistake!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Draws his service revolver Step away from the door, detective!",
explanation: "Mocking him triggers a dangerous standoff before backup arrives."
}
]
},
{
stageDirection: "Sterling walks toward the archive exit, pausing with his hand on the heavy steel door.",
npcLine: "One last piece of advice: stay away from the chief's office tomorrow morning. He hates wild theories.",
options: [
{
text: "Understood, sir. I won't waste any more of your evening—have a safe trip home.",
type: "ideal",
suspicionDelta: -10,
points: 550,
npcReply: "Goodnight, detective. Exits the archive, unaware you already grabbed the hidden folder",
explanation: "'Waste' used politely lets him walk out while you secure the evidence!"
},
{
text: "In my opinion, the chief deserves to hear the truth as soon as morning comes.",
type: "neutral",
suspicionDelta: 20,
points: 200,
npcReply: "Then you're making a grave error. Slams the door and hurries away",
explanation: "Warning him gives him a head start to flee, though you still have the folder."
},
{
text: "Whatever—I'm sure you'll be moving house to a prison cell tomorrow!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Pulls the fire alarm to create chaos and escapes with the folder",
explanation: "Taunting him lets him grab the folder and escape in the confusion."
}
]
}
]
},

// ==========================================
  // TIM: MISSION 1: THE DOCKSIDE SMUGGLER (Captain Vance)
  // ==========================================
  {
    id: "tim_m1",
    title: "Pier 9 Midnight Cargo",
    characterName: "Captain Vance",
    characterRole: "Harbor Smuggler",
    avatar: "images/npc_vance.png",
    groups: ["Tim"],
    initialSuspicion: 20,
    briefing: "You are posing as a crooked customs broker at the foggy harbor. Convince Captain Vance to reveal where the stolen gold bullion is hidden before his ship sails.",
    steps: [
      {
        stageDirection: "Vance leans against a wooden crate, shielding his cigarette from the harbor wind, and eyes your clean shoes.",
        npcLine: "You don't look like the usual dockyard rats I deal with. Who sent you down here?",
        options: [
          {
            text: "To tell the truth, I don't work on the docks—I'm the broker who helped your boss retrieve his seized cargo last month.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Fair enough. Only an insider knows about that cargo.",
            explanation: "'To tell the truth' sounds candid, and 'retrieve' proves you know about past smuggling operations."
          },
          {
            text: "I wonder if you remember the enormous shipment we discussed in advance.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "I don't remember anything until you show me some real proof, pal.",
            explanation: "'I wonder' and 'in advance' are grammatically fine, but sound too vague for a suspicious smuggler."
          },
          {
            text: "Never mind who sent me! Stop staring at my shoes or I'll lose my temper!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Lose your temper'? Nobody threatens me on my own pier. Are you a cop?",
            explanation: "Saying 'never mind' and threatening to 'lose my temper' makes you seem unstable and untrustworthy."
          }
        ]
      },
      {
        stageDirection: "The captain glances nervously at a patrol boat's searchlight sweeping across the dark water.",
        npcLine: "The coast guard has been patrolling this foggy pier all evening. How did you slip past them?",
        options: [
          {
            text: "Luckily, I noticed their patrol schedule and took public transport to the back gate instead of driving.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Clever move. Paying attention to details keeps you breathing on these docks.",
            explanation: "'Luckily', 'noticed', and 'public transport' explain a smart, low-profile arrival."
          },
          {
            text: "In spite of the terrible weather, I managed to reach the gate without getting soaked.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Weather isn't the issue—armed guards at the gate are.",
            explanation: "'In spite of' and 'reach' work well, though the answer dodges how you avoided the guards."
          },
          {
            text: "I accidentally walked right through the main gate, and to my chagrin, they didn't even notice me!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'To your chagrin' they didn't catch you?! Only a cop would be disappointed about not getting stopped!",
            explanation: "'To my chagrin' means 'unfortunately'—saying it's unfortunate the guards missed you blows your cover."
          }
        ]
      },
      {
        stageDirection: "Vance pulls a rusty revolver from his coat and spins the cylinder slowly.",
        npcLine: "My last buyer tried to cheat me with fake bills. I'm fed up with greedy amateurs. Why should I trust you?",
        options: [
          {
            text: "Because I'm optimistic about building a long-term partnership, and cheating you would be out of the question.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's an attitude I respect. Put your hands where I can see them anyway.",
            explanation: "'Optimistic' and 'out of the question' project confidence and firm reliability."
          },
          {
            text: "I know how you feel, Captain—it's really challenging to find reliable partners these days.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "Save the sympathetic speech for someone else, kid.",
            explanation: "'I know how you feel' and 'challenging' are accurate, but too soft for a tough criminal."
          },
          {
            text: "You're being way too arrogant and pessimistic—I can handle it if you just relax!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Calling me arrogant while I'm holding the gun? You're a dead man!",
            explanation: "Calling an armed smuggler 'arrogant' and 'pessimistic' provokes him immediately."
          }
        ]
      },
      {
        stageDirection: "He holsters the gun and points toward a leaking wooden fishing boat tied to the pier.",
        npcLine: "My main cargo ship broke down, and this old eyesore is all we've got tonight. Can your crew carry out the job?",
        options: [
          {
            text: "I can handle it—that small boat actually gives us an advantage because nobody will suspect it.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Thoughtful and sharp. That's what I like to hear.",
            explanation: "'I can handle it' and 'advantage' reframe a weak boat as a smart tactical edge."
          },
          {
            text: "It's kind of small, so we'll have to work as soon as possible before the tide changes.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Don't sound so hesitant—either you can load it or you can't!",
            explanation: "'Kind of' sounds hesitant, making him doubt your crew's readiness."
          },
          {
            text: "That's out of the question—we should take a break and replace it with a luxury yacht!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "A luxury yacht at a smuggling pier?! You're either an idiot or a fed!",
            explanation: "Refusing with 'out of the question' and asking to 'take a break' ruins the operation."
          }
        ]
      },
      {
        stageDirection: "Vance reaches inside his oilskin jacket and pulls out a salt-stained harbor map.",
        npcLine: "One last thing. If the harbor patrol stops you in the fog, what's the plan?",
        options: [
          {
            text: "We'll stay calm and conceal the crates under old fishing nets—they'll let us go on with our trip.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Well done! Clever and simple. The treasure is under Ice Locker 4 at Pier 9. Move.",
            explanation: "'Calm', 'conceal', and 'go on with' give a believable cover plan and complete the mission."
          },
          {
            text: "We'll refuse to stop and try to reach the shallow bay before they catch us.",
            type: "neutral",
            suspicionDelta: 5,
            points: 200,
            npcReply: "Risky, but it might work. Locker 4, Pier 9. Hurry up.",
            explanation: "'Refuse' and 'reach' work, though running from patrol boats is far riskier."
          },
          {
            text: "You won't believe me, but I'll throw out the gold and surrender in vain!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Throw out my gold?! Deal's off, cop!",
            explanation: "Saying you will 'throw out' the loot instantly blows your cover."
          }
        ]
      }
    ]
  },

  // ==========================================
  // TIM: MISSION 2: THE ART FORGER (Vivian Sterling)
  // ==========================================
  {
    id: "tim_m2",
    title: "The Crimson Canvas",
    characterName: "Vivian Sterling",
    characterRole: "High-Society Art Forger",
    avatar: "images/npc_vivian.png",
    groups: ["Tim"],
    initialSuspicion: 25,
    briefing: "Posing as a wealthy European art collector, infiltrate Vivian Sterling's private gallery and get her to admit the Renaissance painting is a forgery.",
    steps: [
      {
        stageDirection: "Vivian swirls a glass of champagne, studying your tailored suit with a razor-sharp gaze.",
        npcLine: "Private viewings at my gallery are strictly by invitation. How did a stranger like you discover this piece?",
        options: [
          {
            text: "A friend in Vienna told me to explore your private collection—he was very complimentary about your taste.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Ah, Vienna. Very few people appreciate true Old Masters anymore.",
            explanation: "'Explore' and 'complimentary' sound refined and flatter her artistic ego."
          },
          {
            text: "I saw a weird advertisement in the paper and decided to pick up an invitation.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "This gallery has never been advertised in any paper. Who are you really?",
            explanation: "Mentioning a 'weird advertisement' contradicts the secrecy of her private gallery."
          },
          {
text: "I was looking for a packed museum and walked in here by accident!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Nobody wanders into a locked penthouse gallery 'by accident'. Security!",
explanation: "Claiming you entered a private gallery 'by accident' destroys your cover."
}
]
},
{
stageDirection: "She pulls back a velvet curtain, revealing a dimly lit oil portrait in a heavy gold frame.",
npcLine: "They say this portrait is worth an enormous fortune. Tell me honestly, what is your impression?",
options: [
{
text: "The lighting creates a mysterious atmosphere, though the shadow in the corner makes me a bit puzzled.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Spoken like a true connoisseur. You actually notice the subtle details.",
explanation: "'Atmosphere' and 'puzzled' show sharp observation and draw her into discussing the painting."
},
{
text: "It's kind of nice, and I'm grateful you allowed me to examine it tonight.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "'Kind of nice'? I don't sell masterpieces to people who aren't enthusiastic.",
explanation: "'Kind of' sounds too lukewarm for a supposed millionaire collector."
},
{
text: "To tell the truth, it looks ugly and frightening—it really rubs me the wrong way!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "How dare you call a masterpiece 'ugly'?! Leave my gallery at once!",
explanation: "Saying the painting 'rubs me the wrong way' and is 'ugly' insults the artist directly."
}
]
},
{
stageDirection: "Vivian steps closer, lowering her voice as she inspects your reaction to the price tag.",
npcLine: "Museum experts can be so arrogant and difficult. Between us, why shouldn't I offer this to another buyer?",
options: [
{
text: "Because another buyer might hesitate or decline, whereas I'm ready to pay in advance right now.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Decisiveness is rare in the art world. I like how you do business.",
explanation: "'Hesitate', 'decline', and 'in advance' present you as a serious, decisive buyer."
},
{
text: "Because I promise I won't get into trouble or have a fight with you over the price.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Why would we have a fight? Money isn't the issue—discretion is.",
explanation: "Mentioning 'get into trouble' makes her wary about legal risks."
},
{
text: "Because other buyers are silly and mean, and they'll tear you to pieces!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "'Tear me to pieces'?! What on earth are you implying?!",
explanation: "Using 'tear you to pieces' sounds threatening and erratic."
}
]
},
{
stageDirection: "She opens a mahogany desk drawer and pulls out a magnifying glass.",
npcLine: "Glance at the signature in the corner. Does anything throw light on how old it really is?",
options: [
{
text: "The good thing is that the brushwork is brilliant, even though you clearly invented that signature recently.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A sharp eye! Yes, I painted that signature myself three weeks ago.",
explanation: "'The good thing is that' and 'invented' flatter her skill while nudging her to confess."
},
{
text: "I can't calculate the exact age without taking it to a lab to examine.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "We aren't taking anything to a lab—this is an off-the-record sale.",
explanation: "Mentioning a lab makes a forger nervous."
},
{
text: "What's the matter with you? You didn't revise your dates—this is a total fraud!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "How dare you accuse me in my own home! Guards, throw him out!",
explanation: "An accusing, aggressive tone ruins your undercover rapport."
}
]
},
{
stageDirection: "Vivian smiles thinly, realizing you've figured out her secret, and reaches for a silver lighter.",
npcLine: "So you know I designed it myself. Tell me, collector—what stops me from burning this canvas right now?",
options: [
{
text: "Don't let your talent go in vain—it takes a clever mind to fool experts, and I still want to own it.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "You appreciate true genius. Wire the funds, and the painting is yours.",
explanation: "'In vain', 'clever', and 'own' stroke her pride and secure the confession."
},
{
text: "If you burn it, we'll both lose out—let's stay calm and finish our deal.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "I suppose burning good art is a waste. Very well, let's finish the sale.",
explanation: "'Calm' works well, though appealing to her artistic ego is stronger."
},
{
text: "You're under arrest! That's it—hand over the clue before I get into trouble!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'Clue'?! You're a detective! Sets the corner of the canvas ablaze",
explanation: "Using the word 'clue' blows your cover and causes her to destroy the evidence."
}
]
}
]
},
// ==========================================
// TIM: MISSION 3: THE CROOKED JUDGE (Judge Hawthorne)
// ==========================================
{
id: "tim_m3",
title: "Chambers of Corruption",
characterName: "Judge Hawthorne",
characterRole: "Corrupt Magistrate",
avatar: "images/npc_hawthorne.png",
groups: ["Tim"],
initialSuspicion: 25,
briefing: "Posing as a fixer for the city syndicate, meet Judge Hawthorne in his private chambers after hours to confirm he took a bribe to throw tomorrow's trial.",
steps: [
{
stageDirection: "Judge Hawthorne locks the heavy oak door of his office and adjusts his wire-rimmed glasses.",
npcLine: "Meeting in the courthouse at midnight is dangerous. Why couldn't your boss wait until morning?",
options: [
{
text: "Because we received urgent news tonight—the witness wants to share everything with the press as soon as possible.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Yes, a leak to the newspapers would certainly ruin everything.",
explanation: "'Urgent', 'share', and 'as soon as possible' explain the midnight visit convincingly."
},
{
text: "My boss stayed up late and realized he had a bad name in the papers.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Your boss always has a bad name! That's no reason to sneak in here at midnight.",
explanation: "'Stayed up' and 'have a bad name' are accurate, but don't justify the emergency."
},
{
text: "What's the matter? Are you too anxious to even unlock your own door?",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Watch your sarcastic tone, kid! Who sent you here?",
explanation: "Mocking a nervous judge puts him immediately on the defensive."
}
]
},
{
stageDirection: "The judge pours himself a glass of scotch, his hand trembling slightly as he eyes the briefcase you're carrying.",
npcLine: "The prosecutor has strong bank records. I'm worried I can't throw out the case without looking guilty.",
options: [
{
text: "It's clear you can insist that the police failed to follow proper rules and dismiss the records.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Brilliant. A procedural flaw! Nobody can touch me if I blame the police.",
explanation: "'It's clear' and 'insist' give him a realistic, face-saving legal excuse."
},
{
text: "Don't take it to heart—just pretend you didn't notice the bank records.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Are you mad? The higher court would remove me in a week!",
explanation: "'Take it to heart' and 'notice' are used well, but ignoring evidence outright is too risky."
},
{
text: "You're being way too pessimistic—just demand that the jury go home!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Dismiss a jury without a legal reason? You sound completely clueless!",
explanation: "Suggesting he simply 'demand' the jury leave makes zero legal sense."
}
]
},
{
stageDirection: "Hawthorne leans across his desk, tapping a silver letter opener against a stack of legal briefs.",
npcLine: "The mayor is bitter toward me and wants me off the bench. If this goes wrong, I'm finished.",
options: [
{
text: "Once you carry out our agreement tomorrow, you'll have enough money to retire and never starve.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "A quiet retirement on the coast does sound tempting after this winter...",
explanation: "'Carry out' appeals directly to his financial motive."
},
{
text: "I know how you feel, Judge—it's really unfair when politicians turn on you.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "I don't need sympathy—I need guarantees!",
explanation: "Accurate use of 'I know how you feel' and 'unfair', though too passive."
},
{
text: "You're just miserable and nostalgic—stop whining and accept your fate!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "How dare you speak to a magistrate like that?! Get out of my chambers!",
explanation: "Insulting him as 'miserable' and 'nostalgic' kills the deal immediately."
}
]
},
{
stageDirection: "He opens your briefcase, checking the bundles of cash inside before looking back up.",
npcLine: "This is only half of what you promised in advance. Where is the rest of my payment?",
options: [
{
text: "You'll get the second half at the end of tomorrow's hearing—we never break a promise.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Fair enough. Business is business. You'll have your ruling by noon.",
explanation: "'At the end' and 'promise' clearly confirm when he gets the rest."
},
{
text: "To my chagrin, the boss decided to decrease the first payment until you sign.",
type: "neutral",
suspicionDelta: 25,
points: 150,
npcReply: "Decrease my fee?! Tell your boss I want every single dollar we agreed on!",
explanation: "Mentioning a 'decrease' in payment makes the corrupt judge furious."
},
{
text: "Better luck next time! You should be grateful you got anything at all!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "'Better luck next time'?! You're wearing a wire, aren't you?! Bailiff!!",
explanation: "Mocking him with 'better luck next time!' immediately provokes him."
}
]
},
{
stageDirection: "Hawthorne closes the briefcase and pulls out a stamped court document from his drawer.",
npcLine: "Before I sign this dismissal, assure me your people will get rid of any evidence linking me to your boss.",
options: [
{
text: "We've already burned the ledger—in the end, nobody will ever find a single clue.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Well done. Here is the signed order. Now leave before the night guard makes his rounds.",
explanation: "'In the end' reassures him completely—mission accomplished!"
},
{
text: "Don't worry, our employees know how to conceal paperwork properly.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "They better. Take the paper and get out.",
explanation: "'Employees' and 'conceal' work, though less reassuring than confirming it's destroyed."
},
{
text: "Actually, I'm going to express the whole truth to the police tomorrow morning!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Tell the police?! You ARE a federal agent! Guards!",
explanation: "Saying you will tell the police immediately blows your cover."
}
]
}
]
},
// ==========================================
// TIM: MISSION 4: THE JAZZ CLUB INFORMANT (Miles "Blue" Mercer)
// ==========================================
{
id: "tim_m4",
title: "Midnight at the Blue Note",
characterName: "Miles 'Blue' Mercer",
characterRole: "Jazz Pianist & Street Informant",
avatar: "images/npc_miles.png",
groups: ["Tim"],
initialSuspicion: 20,
briefing: "Meet nervous informant Miles Mercer in a smoky jazz club basement. Calm his paranoia so he hands over the microfilm hidden inside his trumpet case.",
steps: [
{
stageDirection: "Miles stops playing the piano, wipes sweat from his forehead, and glances toward the exit.",
npcLine: "You're late, man. Two guys in dark coats walked in earlier, and they look really pale and frightening.",
options: [
{
text: "Stay calm, Miles—I glanced at them by the bar, and they're just tired musicians getting out of the rain.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Whew... alright. My nerves are shot after three days without sleep.",
explanation: "'Calm' and 'glanced at' soothe his paranoia naturally."
},
{
text: "They do look kind of weird, so let's not increase our volume while talking.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Weird?! You're not helping my blood pressure here, pal!",
explanation: "Agreeing they look 'weird' only makes him more anxious."
},
{
text: "Stop being so silly and pessimistic—you're wearing out my patience!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Silly?! I'm risking my neck here! Forget it, I'm out!",
explanation: "Calling a terrified informant 'silly' destroys his trust in you."
}
]
},
{
stageDirection: "He leans over the piano keys, speaking barely above a whisper while the bass player tunes up.",
npcLine: "After the gang found out someone leaked their ledger, my old friends broke up with me. They know.",
options: [
{
text: "I know how you feel, Miles—hand over the film, and we'll get you out of town as soon as possible.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Getting out of town sounds like heaven right about now.",
explanation: "'I know how you feel' and 'as soon as possible' offer empathy and immediate help."
},
{
text: "It's a disadvantage to stay here alone, so you should pack your things soon.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Pack my things? I don't even have enough cash for a train ticket!",
explanation: "'Disadvantage' and 'soon' are accurate, but don't offer concrete protection."
},
{
text: "You're just fed up with your dull life—stop making up frightening stories!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Making up stories?! Are you trying to get me killed?",
explanation: "Accusing him of 'making up' the threat makes him bolt immediately."
}
]
},
{
stageDirection: "Miles clutches his leather instrument case tightly to his chest.",
npcLine: "Before I give you this microfilm, tell me—did the captain really accept our deal to clear my record?",
options: [
{
text: "Yes, he was very grateful for your help—your goal of a clean start is completely guaranteed.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Okay, okay. That's all I needed to hear.",
explanation: "'Grateful' and 'goal' reassure him that his cooperation is valued and rewarded."
},
{
text: "I'm optimistic he will allow it once we examine the film at headquarters.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "'Optimistic'?! I'm risking my life for 'optimistic'?!",
explanation: "Sounding only 'optimistic' instead of certain scares an anxious witness."
},
{
text: "That's out of the question—you're too anxious to deserve a deal!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Out of the question?! Forget it, I'm burning the film!",
explanation: "Refusing his deal with 'out of the question' ruins the mission."
}
]
},
{
stageDirection: "A waiter drops a tray of glasses nearby; Miles flinches violently.",
npcLine: "What was that loud noise?! Did someone just block the stairs?",
options: [
{
text: "Pay attention to the kitchen door—it was just a waiter dropping dishes, nothing dangerous.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Right... deep breath. Just dishes. My stomach is in knots.",
explanation: "'Pay attention to' and 'dangerous' calm him down with clear facts."
},
{
text: "Never mind the noise—don't shake your head like that or people will stare at us.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I can't help shaking when my life is on the line!",
explanation: "Telling him 'never mind' feels too dismissive when he's terrified."
},
{
text: "You're behaving like a naughty child—stop losing your temper over nothing!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "A naughty child?! Have you lost your mind?!",
explanation: "Insulting a grown man as 'naughty' makes no sense and alienates him."
}
]
},
{
stageDirection: "Miles finally opens his trumpet case and reaches inside the velvet lining.",
npcLine: "Here it is. Once you walk out that door, what happens to me?",
options: [
{
text: "You did a great job tonight—slip out the back, and my partner will pick you up in an unmarked car.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Bless you, detective. Take the film and nail those guys.",
explanation: "'You did a great job' and 'pick you up' reward his courage and finish the mission."
},
{
text: "Get changed into a waiter's coat and take public transport to the precinct.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "Alright, I'll try that. Here's the film.",
explanation: "'Get changed' and 'public transport' give a usable escape plan, though less protective."
},
{
text: "Better luck next time—you're on your own once I carry this film out!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "You double-crossing snake! Slams the case shut and bolts",
explanation: "Saying 'better luck next time' abandons him and makes him bolt with the film."
}
]
}
]
},
// ==========================================
// TIM: MISSION 5: THE ROOKIE REPORTER (Clara Bell)
// ==========================================
{
id: "tim_m5",
title: "Off the Record",
characterName: "Clara Bell",
characterRole: "Investigative Photojournalist",
avatar: "images/npc_clara.png",
groups: ["Tim"],
initialSuspicion: 20,
briefing: "Young reporter Clara Bell accidentally photographed the syndicate's getaway driver. Convince her to hand over the negatives before she publishes them and gets targeted.",
steps: [
{
stageDirection: "Clara holds her flashbulb camera defensively, squinting at your trench coat under the streetlamp.",
npcLine: "You're blocking my way to the newspaper office, mister. Why should I stop now?",
options: [
{
text: "Because printing that photo tonight is extremely dangerous—the gang will come after you immediately.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "You think I'm scared of a few threats? Wait... how do you know what's on my film?",
explanation: "'Dangerous' delivers a clear, serious warning that makes her pause."
},
{
text: "I'm curious about your photo—what does that shadowy figure in the corner mean?",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "How do you know there's a figure in the corner?! Who are you?",
explanation: "Asking 'what does ... mean?' gives away too much too fast."
},
{
text: "Stop being so naughty and hand over that silly camera before I lose my temper!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Touch my camera and I'll scream for the cops! Steps back",
explanation: "Calling her 'naughty' and threatening to 'lose my temper' makes you sound like a thug."
}
]
},
{
stageDirection: "She clutches the film roll tightly, glancing at the darkened windows across the street.",
npcLine: "My editor wants this story on the front page by 6 AM. How do I know you're really a detective?",
options: [
{
text: "Look at my badge—if I were a gang employee, I wouldn't be trying to explain things politely in the rain.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Point taken. Mobsters don't usually stand around explaining things nicely.",
explanation: "'Employee' and 'explain' build trust through calm reasoning."
},
{
text: "You'll just have to accept my word and remember my face tomorrow.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Tomorrow is too late—my deadline is in two hours!",
explanation: "'Accept' and 'remember' are fine, but the argument isn't convincing enough."
},
{
text: "You have an accusing, sarcastic mood—stop staring at me like a criminal!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "If you're going to insult me, stay away from me!",
explanation: "Calling her 'accusing' and 'sarcastic' alienates a potential ally."
}
]
},
{
stageDirection: "Clara's expression softens slightly as she realizes the danger, though her journalistic pride still resists.",
npcLine: "I stayed up all week in the cold to get this shot. Giving it up feels like my work was all in vain.",
options: [
{
text: "I'm very sympathetic, Clara—let us arrest him first, and you'll get the exclusive story.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "An exclusive interview with the arrest team? Now that sounds like a fair offer...",
explanation: "'Sympathetic' shows respect for her hard work, and the exclusive offer wins her over."
},
{
text: "Don't feel miserable—you're very brave and will discover another scoop soon.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Another scoop soon?! This is the biggest story of the year!",
explanation: "Telling her not to feel 'miserable' dismisses her current achievement."
},
{
text: "Don't take it to heart—you're just being arrogant about a tiny photo!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'Arrogant'?! Nobody talks to me like that! I'm printing it tonight!",
explanation: "Calling her 'arrogant' ruins the rapport you just built."
}
]
},
{
stageDirection: "A black car slows down at the end of the block, its headlights illuminating the wet street.",
npcLine: "Wait a second... that dark sedan has driven past twice. Did someone notice my camera flash?",
options: [
{
text: "It's clear they spotted the flash—step into this doorway before they reach the corner!",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Good catch! Ducks into the shadowed doorway beside you",
explanation: "'It's clear' and 'reach' show quick thinking in a dangerous moment."
},
{
text: "I'm kind of puzzled why they're driving so slowly in this foggy weather.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Puzzled?! They're looking for me, detective!",
explanation: "Acting 'puzzled' instead of decisive makes her doubt your instincts."
},
{
text: "Never mind the car—it rubs me the wrong way, so let's have a fight with them!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Have a fight with armed gangsters?! Turns and bolts down the alley",
explanation: "Suggesting a street fight with gangsters makes her panic and run."
}
]
},
{
stageDirection: "As the sedan speeds away, Clara exhales and slowly opens the back of her camera.",
npcLine: "Okay, you saved me. If I share this film with you now, promise you won't leave me out of the story.",
options: [
{
text: "I promise—once we carry out the raid at dawn, your name goes right on the front page. Well done!",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Deal, detective. Hands over the film roll Don't forget!",
explanation: "'Carry out' and 'Well done!' seal the alliance and complete the mission."
},
{
text: "We'll develop the photos tonight and let you know at the end of the investigation.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "You better not forget, or I'll print my backup notes. Here's the film.",
explanation: "'Develop' and 'at the end' are accurate, though less reassuring."
},
{
text: "To my chagrin, I'll have to throw out your film as soon as I get back to the office!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Over my dead body! Snaps the camera shut and runs",
explanation: "Saying you will 'throw out' her film destroys all trust immediately."
}
]
}
]
},

{
    id: "tim_m6",
    title: "Whiskers in the Rain",
    characterName: "Slick Whiskers",
    characterRole: "Alleyway Boss & Night Watch",
    avatar: "images/npc_whiskers.png",
    groups: ["Tim"],
    initialSuspicion: 20,
    briefing: "Meet Slick Whiskers on the rainy rooftops behind the fish market. He saw who dumped the stolen jewelry box into the canal, but he only trades secrets for respect and sharp wits.",
    steps: [
      {
        stageDirection: "Whiskers adjusts his tiny trilby hat, flicks rainwater off his trench coat, and narrows his golden eyes.",
        npcLine: "You're heavy-footed for a night prowler, human. Why are you exploring my alley at this hour?",
        options: [
          {
            text: "A jewel thief ran through here an hour ago, and I'm looking for a clue about where he went.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Purr... sharp instincts. Nothing moves in this alley without these eyes seeing it.",
            explanation: "'Looking for' and 'clue' show clear detective purpose and respect his territory."
          },
          {
            text: "I came up here to take a break from the noisy, packed street below.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Nobody climbs a fire escape in the pouring rain just to 'take a break'.",
            explanation: "'Take a break' and 'packed' sound unconvincing in a storm."
          },
          {
            text: "I'm soaked because of this miserable weather, and your ugly roof is an eyesore!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Eyesore'?! This is my territory, pal! *Hisses and arches back*",
            explanation: "Calling his rooftop an 'eyesore' immediately insults him."
          }
        ]
      },
      {
        stageDirection: "He licks a paw nonchalantly while glancing down at a dumpster behind the seafood restaurant.",
        npcLine: "Maybe I noticed a guy in a wet overcoat, and maybe I didn't. What's my advantage if I help you?",
        options: [
          {
            text: "I'll offer you a fair reward—the freshest fish from the market before the trucks even unload.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Fresh fish? Now you're speaking my native tongue, detective.",
            explanation: "'Offer' and 'fair' hit the exact right incentive for the character."
          },
          {
            text: "If you share your secret, I'll allow you to sleep inside our warm office tonight.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "An office? Do I look like a house cat to you?!",
            explanation: "'Share' and 'allow' are grammatically fine, but offering a shelter insults a street boss."
          },
          {
            text: "Honestly, paying informants is out of the question—you shouldn't starve just for doing a kind deed!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Out of the question? Then you can solve your own case! *Turns tail*",
            explanation: "Refusing to pay with 'out of the question' ends the negotiation immediately."
          }
        ]
      },
      {
        stageDirection: "Whiskers hops onto a wooden shipping crate, leaning closer to whisper.",
        npcLine: "The guy was pale and anxious. He dropped a heavy velvet box, muttered something weird, and bolted.",
        options: [
          {
            text: "Did you notice anything unusual about his face, like a scar or a thick moustache?",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Very unusual—he had a thick curled moustache and smelled like cheap cigars.",
            explanation: "'Notice', 'unusual', and 'moustache' prompt him to give specific visual details."
          },
          {
            text: "I'm puzzled why he didn't carry the box away with him.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "He heard sirens and panicked—that's why.",
            explanation: "'Puzzled' and 'carry' work well, though they miss asking for suspect details."
          },
          {
            text: "You're just making up a silly story—stop laughing at me!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Nobody accuses Slick Whiskers of lying! *Arches back angrily*",
            explanation: "Accusing an informant of 'making up' a 'silly' story destroys trust."
          }
        ]
      },
      {
        stageDirection: "A distant thunderclap rumbles over the harbor; Whiskers flicks an ear toward the canal.",
        npcLine: "Before he fled, he threw the treasure box off the bridge. If you hesitate, the current will sweep it away.",
        options: [
          {
            text: "The good thing is that our divers are already nearby—we'll retrieve it as soon as possible!",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's what I call fast police work.",
            explanation: "'The good thing is that', 'retrieve', and 'as soon as possible' show decisive action."
          },
          {
            text: "We'll examine the canal at the end of our shift tonight.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "By the end of your shift that box will be in the ocean!",
            explanation: "Waiting until 'at the end' of the shift sounds far too slow."
          },
          {
            text: "Never mind the box—all our work tonight was in vain anyway!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "In vain?! Why did you climb up here to waste my time?!",
            explanation: "Saying 'never mind' and 'in vain' makes you sound defeated and careless."
          }
        ]
      },
      {
        stageDirection: "Whiskers tips his tiny hat with one paw before melting back into the shadows.",
        npcLine: "One last tip, detective: stay away from the warehouse on 4th Street tonight. That place has a bad name.",
        options: [
          {
            text: "Thanks for the warning—I'll stick to the canal recovery and leave 4th Street to the heavy squad. You did a great job!",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Smart human. Don't forget my fresh fish at dawn!",
            explanation: "'You did a great job!' praises his help and closes the scene smoothly."
          },
          {
            text: "In spite of the danger, I might go explore that warehouse alone later.",
            type: "neutral",
            suspicionDelta: 15,
            points: 200,
            npcReply: "Nine lives wouldn't save you in there, pal. Suit yourself.",
            explanation: "'In spite of' and 'explore' are grammatically right, though reckless."
          },
          {
            text: "Your advice rubs me the wrong way—I'm going there right now to get into trouble!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Then don't come crying to me when you get caught! *Vanishes into the dark*",
            explanation: "Saying his advice 'rubs me the wrong way' alienates your informant."
          }
        ]
      }
    ]
  },

  // ==========================================
  // TIM: MISSION 7: THE FORENSIC CHEMIST (Dr. Aris Thorne)
  // ==========================================
  {
    id: "tim_m7",
    title: "The Bitter Vial",
    characterName: "Dr. Aris Thorne",
    characterRole: "Black-Market Chemist",
    avatar: "images/npc_thorne.png",
    groups: ["Tim"],
    initialSuspicion: 25,
    briefing: "Posing as a desperate syndicate lieutenant, visit underground chemist Dr. Thorne in his hidden lab to identify the rare toxin used to poison the city's district attorney.",
    steps: [
      {
        stageDirection: "Dr. Thorne adjusts his magnifying loupe, peering through a bubbling glass jar without looking up.",
        npcLine: "My secret laboratory isn't listed anywhere. How did a stranger like you find me?",
        options: [
          {
            text: "Your clever formulas are famous—even rival chemists are inspired by your work, and my boss sent me.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Flattery backed by truth. You've done your homework.",
            explanation: "'Clever' and 'inspired' appeal directly to his scientific ego."
          },
          {
            text: "I calculated where your chemical jars were delivered and followed the truck.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Tracked my deliveries?! That sounds like police work. Who sent you?!",
            explanation: "'Calculated' and 'jars' are accurate, but admitting you tracked him makes him paranoid."
          },
          {
            text: "You won't believe me, but I was looking for a construction set and walked in here accidentally!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "A construction set?! You're a cop! *Reaches for an acid jar*",
            explanation: "Using a silly cover story about a 'construction set' blows your cover instantly."
          }
]
},
{
stageDirection: "Thorne sets down his dropper and points at a locked steel cabinet lined with warning labels.",
npcLine: "The poison you're asking about works in minutes and leaves no clue. Why do you need it?",
options: [
{
text: "One of our employees betrayed the boss, so we need to get rid of him quietly.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Ah, internal housecleaning. Discreet and efficient.",
explanation: "'Employee' and 'get rid of' fit the criminal cover story convincingly."
},
{
text: "To tell the truth, we want to own a bottle just in case our rivals attack first.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Deadly poison isn't something you buy 'just in case', my friend.",
explanation: "'To tell the truth' and 'own' are fine, but the reason sounds too vague."
},
{
text: "We want to pour it into the city reservoir—I'm so enthusiastic about causing panic!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Mass poisoning?! I'm a chemist, not a lunatic! Get out!",
explanation: "Acting 'enthusiastic' about mass poisoning scares off even a black-market dealer."
}
]
},
{
stageDirection: "He pulls a small amber jar from the shelf, holding it up to the dim desk lamp.",
npcLine: "Developing this formula is extremely challenging—one small mistake and the lab explodes. My price is ten thousand.",
options: [
{
text: "We accept your price—in fact, I can pay in advance if you confirm you sold a jar like this last week.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Last week? Yes, I sold two jars to a thin gentleman with a silver cane. Why do you ask?",
explanation: "'Accept' and 'in advance' smoothly trick him into admitting the recent sale."
},
{
text: "That's kind of expensive, so we'll have to decrease the amount we buy.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I don't bargain over rare formulas.",
explanation: "'Kind of' and 'decrease' slow down the interrogation."
},
{
text: "I decline your offer—stop being so mean and greedy!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Calling me 'mean' in my own lab?! This meeting is over!",
explanation: "Declining and calling him 'mean' ruins the deal immediately."
}
]
},
{
stageDirection: "Thorne suddenly pauses, squinting suspiciously at your question about last week's sale.",
npcLine: "Hold on... why do you care who bought a jar from me last week? What's the matter?",
options: [
{
text: "It's clear our traitor bought poison first—we want to throw light on whether he came to you.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Fair point. He paid in gold coins, so I didn't ask his name.",
explanation: "'It's clear' and 'throw light on' give a believable criminal reason for asking."
},
{
text: "I wonder if you also invented a medicine that can save someone who drinks it by accident.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Save someone?! Why would a mobster ask for an antidote?!",
explanation: "Asking for a cure immediately reveals you're trying to save the victim."
},
{
text: "You're under arrest—stop shaking your head and unlock that cabinet!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "A cop?! Reaches for the alarm switch",
explanation: "Revealing your badge prematurely ruins the undercover operation."
}
]
},
{
stageDirection: "Thorne writes down the chemical formula on a slip of paper, keeping one hand near his desk drawer.",
npcLine: "Here is the exact formula. Tell me, how do I know your boss won't try to tear me to pieces after this?",
options: [
{
text: "Because a brilliant mind like yours is our biggest advantage—I promise you're completely safe.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Good. Mutual respect is the best insurance. Leave the cash on the table.",
explanation: "'Mind', 'advantage', and 'promise' reassure him and secure the formula."
},
{
text: "Don't be so anxious—we'll keep working together in the end.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "See that we do. Now take the paper and leave.",
explanation: "'Anxious' and 'in the end' work, though less reassuring."
},
{
text: "Better luck next time—honestly, I expect my boss will shut you down tomorrow!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Try it and I'll blow us both sky-high! Throws a smoke flask and escapes",
explanation: "Taunting him with 'better luck next time' ruins the mission."
}
]
}
]
},
// ==========================================
// TIM: MISSION 8: THE NIGHT TRAIN BLACKMAILER (Countess Orlova)
// ==========================================
{
id: "tim_m8",
title: "Express to Midnight",
characterName: "Countess Orlova",
characterRole: "Aristocratic Blackmailer",
avatar: "images/npc_orlova.png",
groups: ["Tim"],
initialSuspicion: 25,
briefing: "Aboard the overnight sleeper train, confront Countess Orlova in the dining car and recover the stolen diplomatic letters before the train crosses the border.",
steps: [
{
stageDirection: "The Countess sips tea from fine porcelain as the train rattles through the dark countryside.",
npcLine: "This dining car is reserved for first-class guests only. What brings a detective into my carriage?",
options: [
{
text: "It's clear you already recognize me from the station—let's discuss those stolen letters calmly.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Direct and perceptive. Very well, sit down before my tea gets cold.",
explanation: "'It's clear' sets a confident, composed tone right from the start."
},
{
text: "The other cars were completely packed, so I decided to explore this one.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "A detective doesn't wander into a private carriage just for a seat, monsieur.",
explanation: "'Packed' and 'explore' sound unconvincing for an official confrontation."
},
{
text: "Never mind my badge—I came to stare at your weird hat!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "How terribly rude! Steward, remove this man at once!",
explanation: "Staring and calling her hat 'weird' gets you thrown out immediately."
}
]
},
{
stageDirection: "She opens a silver cigarette case, tapping a cigarette lightly on the tablecloth.",
npcLine: "Those secret letters could ruin three powerful ministers. Why shouldn't I sell them to the highest bidder?",
options: [
{
text: "Because blackmailing ministers is a dangerous game that will destroy your reputation in the end.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A dramatic warning, yet... not entirely untrue.",
explanation: "'Dangerous' and 'in the end' deliver a persuasive warning."
},
{
text: "Because you shouldn't be so bitter and greedy—just do the fair thing.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Spare me the moral lecture, detective. Laws are for little people.",
explanation: "Calling her 'bitter' doesn't persuade an aristocratic blackmailer."
},
{
text: "Because I demand that you confess right now or I'll lose my temper!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Lose your temper in front of a Countess? You're pathetic!",
explanation: "Threatening to 'lose my temper' makes you look weak and unprofessional."
}
]
},
{
stageDirection: "The train whistle shrieks in the distance; Orlova glances out at the dark pine trees flashing past.",
npcLine: "Suppose I give you the letters. How do I know the police won't arrest me at the border?",
options: [
{
text: "I promise—our main goal is recovering the letters quietly, so you'll be free to leave at the border.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Quiet discretion. That is an offer an aristocrat can accept.",
explanation: "'Promise' and 'goal' clarify the deal and reassure her."
},
{
text: "We'll have to examine the papers first before we decide what happens next.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I am not putting my freedom in the hands of a maybe!",
explanation: "'Examine' and 'decide' create too much uncertainty for her."
},
{
text: "Getting away free is out of the question—you're going to get into serious trouble!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Then I shall burn the letters in the stove right now! Stands up",
explanation: "Saying freedom is 'out of the question' ruins any chance of recovering the letters."
}
]
},
{
stageDirection: "She reaches into her fur muff, her fingers brushing against a wax-sealed envelope.",
npcLine: "One clue still puzzles me. How did you discover I was on this exact night train?",
options: [
{
text: "Your forged passport had one tiny flaw, and the station clerk remembered your thin, pale assistant.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "A careless mistake by my assistant. How annoying.",
explanation: "'Remembered', 'thin', and 'pale' explain your deduction logically."
},
{
text: "To tell the truth, I spotted you by accident while looking for another suspect.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "I never travel where detectives can spot me 'by accident'.",
explanation: "Claiming you found her 'by accident' lowers your credibility."
},
{
text: "Your plan failed because you're too silly and scatterbrained to conceal your tracks!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "How dare you insult my intelligence! Guards!",
explanation: "Insulting her as 'silly' causes an immediate scene."
}
]
},
{
stageDirection: "As the train slows down approaching the border station, Orlova places the sealed envelope on the table.",
npcLine: "You win this round, detective. Take the letters—and keep your word to forget my name.",
options: [
{
text: "Agreed. Slip off the carriage as soon as possible, and your name never appears in my report.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Farewell, detective. Slips into the corridor mist as the train halts",
explanation: "'As soon as possible' gives a smart exit tip and completes the mission."
},
{
text: "I'm grateful for your cooperation—go on with your trip safely.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "See that you keep your word. Leaves the envelope and exits",
explanation: "'Grateful' and 'go on with' work well, though less urgent."
},
{
text: "Actually, I'm going to tear you to pieces in tomorrow's newspapers!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Tosses the envelope out the open window into the river Good luck swimming for them!",
explanation: "Threatening to 'tear you to pieces' makes her destroy the evidence."
}
]
}
]
},
// ==========================================
// TIM: MISSION 9: THE UNDERGROUND CASINO BOSS (Bella Fontaine)
// ==========================================
{
id: "tim_m9",
title: "High Stakes at the Mirage",
characterName: "Bella Fontaine",
characterRole: "Underground Casino Owner",
avatar: "images/npc_bella.png",
groups: ["Tim"],
initialSuspicion: 20,
briefing: "Go undercover as a high-rolling gambler at Madame Bella's illegal roulette club to find out which city councilman is paying off massive gambling debts with stolen city funds.",
steps: [
{
stageDirection: "Bella leans over the green velvet roulette table, watching you stack a tower of ivory chips.",
npcLine: "You've been winning every spin for an hour, stranger. Are you just lucky, or are you cheating in my club?",
options: [
{
text: "No cheating, Bella—I'm just having a very lucky night in a club with a great atmosphere.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Haha! A gambler who appreciates style and luck. Have a drink on the house.",
explanation: "'Lucky' and 'atmosphere' flatter her club and sound natural for a high roller."
},
{
text: "I'm a patient player, even though card games are usually kind of dull for me.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "If my tables are 'dull', you can take your money elsewhere.",
explanation: "Calling her casino 'dull' offends the owner."
},
{
text: "Your old roulette wheel rubs me the wrong way—it's clearly broken!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "My tables are imported from Monte Carlo! Boys, throw him in the alley!",
explanation: "Saying her equipment 'rubs me the wrong way' triggers immediate hostility."
}
]
},
{
stageDirection: "She signals the bartender for two glasses of bourbon and lowers her voice over the jazz music.",
npcLine: "Big spenders usually want something more than chips. What's your real reason for visiting tonight?",
options: [
{
text: "I want to make friends at City Hall, and I heard one of your VIP guests is in serious financial trouble.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "You have sharp ears. Yes, a certain councilman owes me an enormous sum.",
explanation: "Clever criminal cover story that gets her talking about the indebted official."
},
{
text: "I'm looking for a business partner who owns property near the harbor.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I run a gambling club, darling, not a real estate office.",
explanation: "'Looking for' and 'owns' are fine, but don't steer her toward the target."
},
{
text: "I'm a detective trying to discover who stole city money!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "A detective?! Presses the hidden alarm button under the bar",
explanation: "Blurting out your real job blows your cover immediately."
}
]
},
{
stageDirection: "Bella glances toward a shadowed VIP booth in the corner where a nervous man in a tuxedo is sweating.",
npcLine: "That councilman keeps losing, and he promised to pay me soon. Should I trust him?",
options: [
{
text: "I wouldn't trust him—unless you demand something valuable right now, he'll leave you empty-handed.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Exactly what I thought. He already gave me a locked briefcase of city bonds as security.",
explanation: "'Demand' prompts her to reveal where the stolen bonds are kept."
},
{
text: "I'm optimistic he will pay you back at the end of the month.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Politicians never pay on time, darling.",
explanation: "Sounding 'optimistic' makes her dismiss your advice."
},
{
text: "You should decline his money and stop being so accusing!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Decline fifty thousand dollars?! Are you out of your mind?!",
explanation: "Telling a casino owner to 'decline' money makes zero sense."
}
]
},
{
stageDirection: "Suddenly, a loud argument erupts near the entrance as two drunk patrons start shouting.",
npcLine: "What's the matter over there?! Excuse me while my guards break up that fight.",
options: [
{
text: "I'll stay right here and keep calm—don't worry about me.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Stay put, I'll be right back. Walks toward the entrance, leaving her office door unlocked",
explanation: "'Calm' keeps you low-profile and gives you access to her office."
},
{
text: "Let me help you—I can handle it if they get violent!",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I pay big guys to handle fights, darling. Sit down.",
explanation: "'I can handle it' draws unwanted attention when you want to stay unnoticed."
},
{
text: "This loud noise is frightening—I'm going to run out the back door right now!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Running out with my chips? Stop him at the door!",
explanation: "Panicking over a bar fight makes you look guilty immediately."
}
]
},
{
stageDirection: "Bella returns two minutes later, straightening her bracelet, right after you've photographed the stolen bonds in her office.",
npcLine: "Sorry about the noise. Now, where were we? Are you ready to cash out your chips?",
options: [
{
text: "Actually, hold onto my winnings for tomorrow—I'm enthusiastic about playing again soon.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "A classy high roller. You're welcome at the Mirage anytime.",
explanation: "'Enthusiastic' gives a smooth, natural exit with the evidence secured."
},
{
text: "Never mind the chips—I'm tired, so I'm going home to get dressed for tomorrow.",
type: "neutral",
suspicionDelta: 15,
points: 200,
npcReply: "Suit yourself. See you around, stranger.",
explanation: "'Never mind' works, though leaving chips behind is more convincing."
},
{
text: "That's it—I'm calling the police to report what I just found in your office!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "In my office?! Boys, lock the doors and grab him!",
explanation: "Announcing your discovery before leaving gets you trapped."
}
]
}
]
},
// ==========================================
// TIM: MISSION 10: THE MOLE AT HEADQUARTERS (Inspector Sterling)
// ==========================================
{
id: "tim_m10",
title: "Shadow in the Precinct",
characterName: "Inspector Sterling",
characterRole: "Internal Affairs Suspect",
avatar: "images/npc_sterling.png",
groups: ["Tim"],
initialSuspicion: 30,
briefing: "The toughest mission yet: you suspect senior Inspector Sterling is the mole leaking raid schedules to the mob. Corner him in the empty precinct archive without tipping him off too early.",
steps: [
{
stageDirection: "Sterling stands by the metal filing cabinets late at night, holding a folder marked 'CONFIDENTIAL'.",
npcLine: "The archive closed at eight, detective. Why did you stay up so late poking around down here?",
options: [
{
text: "I was trying to revise my notes on an old case—I didn't expect to find anyone else here at midnight.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Working late on cold cases? Dedication is rare these days.",
explanation: "'Revise' provides a realistic, casual excuse for being in the archive."
},
{
text: "I couldn't sleep, so I came down to explore the storage boxes.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Exploring storage boxes at midnight? That's an unusual hobby.",
explanation: "'Explore' sounds slightly odd for a routine night at the precinct."
},
{
text: "I'm looking for the traitor who ruined our raid—don't even try to conceal it!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Are you accusing a senior inspector in the dark, rookie? Watch your step!",
explanation: "Direct accusation without proof puts him immediately on the defensive."
}
]
},
{
stageDirection: "Sterling casually slips the confidential folder behind a pile of old traffic reports.",
npcLine: "Speaking of leaks, the chief is furious that tonight's raid failed. Why do you think the gang escaped?",
options: [
{
text: "It's clear someone tipped them off right after the warrant was signed—that's the only explanation.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Hmm... only four people in the building knew about that warrant.",
explanation: "'It's clear' subtly narrows down the suspect pool without naming him."
},
{
text: "Luckily, nobody got hurt, even though our raid was completely in vain.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Big gangs don't escape 'by luck', detective.",
explanation: "'Luckily' and 'in vain' are accurate, but don't press him at all."
},
{
text: "I'm puzzled why you didn't announce the raid on the radio in advance!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Announce a secret raid in advance?! Have you lost your mind?",
explanation: "Absurd tactical logic using 'in advance' makes you look ridiculous."
}
]
},
{
stageDirection: "Sterling eyes your badge, then glances at the landline telephone on the archive desk.",
npcLine: "You're very observant for a junior officer. Be careful—digging into internal leaks can get you into serious trouble.",
options: [
{
text: "I appreciate the warning, sir, though I'm brave enough to see this investigation through to the end.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Stubborn, aren't you? Just remember whose side you're on.",
explanation: "'Brave' shows quiet determination while keeping things professional."
},
{
text: "I won't take your warning to heart—I'm just doing my job.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "You should take it to heart, kid.",
explanation: "'Take it to heart' works, though sounding dismissive makes him wary."
},
{
text: "Stop being so sarcastic and arrogant—you're the mole!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "That's it—you're suspended for disrespect! Hand over your badge!",
explanation: "Insulting a senior officer gets you suspended on the spot."
}
]
},
{
stageDirection: "You notice fresh green ink on Sterling's fingers—the exact same ink used to stamp the leaked raid map.",
npcLine: "Why are you staring at my hands, detective? Did you notice something?",
options: [
{
text: "Nothing important, sir—I just glanced at the ink stain and remembered I need to refill my own pen.",
type: "ideal",
suspicionDelta: -15,
points: 500,
npcReply: "Yes, these old office pens always leak. Now lock up when you're done.",
explanation: "'Glanced at' and 'remembered' deflect his suspicion while locking in the clue."
},
{
text: "You won't believe me, but that green ink looks just like the stamp on the raid map!",
type: "neutral",
suspicionDelta: 25,
points: 150,
npcReply: "Quickly hides hands in pockets I was fixing a broken pen! Mind your own business!",
explanation: "Pointing out the clue directly alerts him so he starts covering his tracks."
},
{
text: "That's it! I'm going to examine your hands and throw light on your betrayal!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Draws his service revolver Step away from the door, detective!",
explanation: "Overly dramatic confrontation triggers a standoff before backup arrives."
}
]
},
{
stageDirection: "Sterling walks toward the archive exit, pausing with his hand on the heavy steel door.",
npcLine: "One last piece of advice: stay away from the chief's office tomorrow morning. He hates wild theories.",
options: [
{
text: "Understood, Inspector. Have a safe trip home—I'll finish locking up here soon.",
type: "ideal",
suspicionDelta: -10,
points: 550,
npcReply: "Goodnight, detective. Exits the archive, unaware you already grabbed the hidden folder",
explanation: "'Soon' keeps things calm and lets him walk out while you secure the evidence!"
},
{
text: "To tell the truth, I intend to share my findings with him first thing in the morning.",
type: "neutral",
suspicionDelta: 20,
points: 200,
npcReply: "Then you're making a grave mistake. Slams the door and hurries away",
explanation: "Warning him gives him a head start to flee, though you still have the folder."
},
{
text: "Better luck next time, Sterling—you're going to jail tomorrow!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Pulls the fire alarm to create chaos and escapes with the folder",
explanation: "Taunting him with 'better luck next time' lets him grab the folder and escape."
}
]
}
]
},


// ==========================================
  // NIKITA: MISSION 1: THE DOCKSIDE SMUGGLER (Captain Vance)
  // ==========================================
  {
    id: "nikita_m1",
    title: "Pier 9 Midnight Cargo",
    characterName: "Captain Vance",
    characterRole: "Harbor Smuggler",
    avatar: "images/npc_vance.png",
    groups: ["Nikita"],
    initialSuspicion: 20,
    briefing: "You are posing as a crooked customs broker at the foggy harbor. Convince Captain Vance to reveal where the stolen gold bullion is hidden before his ship sails.",
    steps: [
      {
        stageDirection: "Vance leans against a wooden crate, shielding his cigarette from the harbor wind, and eyes your clean shoes.",
        npcLine: "You don't look like the usual dockyard rats I deal with. Who sent you down here?",
        options: [
          {
            text: "I have experience in clearing high-risk shipments—in fact, your boss can put in a good word for me from last month's pier run.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Fair enough. Only an insider knows about last month's manifests.",
            explanation: "'Have experience in' and 'put in a good word for' sound seasoned and credible to a smuggler."
          },
          {
            text: "I don't suppose you remember me, though I know these docks like the back of my hand.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Knowing the docks doesn't prove you work for my boss, pal.",
            explanation: "'I don't suppose' and 'know ... like the back of my hand' are natural B2 phrases, though they don't verify your credentials."
          },
          {
            text: "Excuse you! Stop being so finicky about my shoes—I came to facilitate a fraud!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Facilitate a fraud'? Nobody on the waterfront talks like a courtroom prosecutor. Are you a fed?",
            explanation: "Using formal legal terms like 'facilitate a fraud' immediately blows your criminal cover."
          }
        ]
      },
      {
        stageDirection: "The captain glances nervously at a patrol boat's searchlight sweeping across the dark water.",
        npcLine: "The coast guard has been patrolling this pier all evening. How did you slip past them?",
        options: [
          {
            text: "A black cruiser pulled up near the main gate, so to be on the safe side, I kept off the road and used the drainage tunnel.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Smart move. Good instincts keep you breathing on these docks.",
            explanation: "'Pulled up', 'be on the safe side', and 'kept off' describe a cautious, realistic approach."
          },
          {
            text: "Initially, I struggled to make out the guards in the fog, so I just kept on walking.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Walking blindly past armed coast guard patrols? That sounds pretty tenuous.",
            explanation: "'Initially' and 'make out' work well, but walking straight past guards sounds unconvincing."
          },
          {
            text: "Honestly, the coast guard security was such a rip-off, so I didn't bother hiding.",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "A rip-off? Did they charge you an entrance fee? You're talking nonsense!",
            explanation: "'A rip-off' refers to overcharging for something, not weak security."
          }
        ]
      },
      {
        stageDirection: "Vance pulls a rusty revolver from his coat and spins the cylinder slowly.",
        npcLine: "My last buyer tried to cheat me with counterfeit bills. I'm furious about how two-faced people have become. Why are you different?",
        options: [
          {
            text: "Look, it boils down to this: my interests lie in a steady partnership, not a one-time double-cross.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's language I respect. Put your hands where I can see them anyway.",
            explanation: "'Boils down to' and 'interests lie' frame your motivation logically and persuasively."
          },
          {
            text: "Tell me about it—gullible smugglers always run the risk of getting burned by amateurs.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "Calling me gullible while I'm holding the gun isn't the brightest move, pal.",
            explanation: "'Tell me about it' and 'run the risk of' fit, but implying he's 'gullible' irritates him."
          },
          {
            text: "Stuff it! You can't have a cake and eat it too—simmer down and put that gun away!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Tell me to 'stuff it' again and see what happens, pal!",
            explanation: "'Stuff it!' is an aggressive insult—suicidal when facing an armed smuggler."
          }
        ]
      },
      {
        stageDirection: "He holsters the gun and points toward a leaking wooden fishing boat tied to the pier.",
        npcLine: "My main cargo ship broke down. That tatty trawler is all we've got tonight. Can your crew cope with it?",
        options: [
          {
            text: "It has its drawbacks, sure, but we're versatile enough to load the crates on time without drawing attention to ourselves.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "No excuses. That's what I like to hear.",
            explanation: "'Drawbacks', 'versatile', and 'drawing attention to' show realistic competence."
          },
          {
            text: "I'm torn between using that boat and waiting until morning, though we'll try to get the hang of it.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "We don't have until morning before the tide turns!",
            explanation: "'Torn between' shows indecision, making him doubt your crew."
          },
          {
            text: "There's no point in using that filthy wreck—it's completely unbearable and menial!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Calling my boat 'filthy' and 'menial'? You sound like a spoiled aristocrat, not a broker!",
            explanation: "'Menial' describes low-skill tasks, not boats, and complaining destroys your cover."
          }
        ]
      },
      {
        stageDirection: "Vance reaches inside his oilskin jacket and pulls out a salt-stained harbor map.",
        npcLine: "One last thing. If the harbor patrol flashes their lights at you in the fog, what's the play?",
        options: [
          {
            text: "We'll keep down the engine noise and give a plausible excuse about hauling spoiled fish—they won't bother searching us.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Haha! Clever. The gold is hidden under Ice Locker 4 at Pier 9. Don't let me down.",
            explanation: "'Keep down', 'plausible', and 'bother' form a convincing cover story."
          },
          {
            text: "We'll keep an open mind about our route and bide our time until their boat passes.",
            type: "neutral",
            suspicionDelta: 5,
            points: 200,
            npcReply: "Risky, but it might work. Locker 4, Pier 9. Move.",
            explanation: "'Bide our time' works well, though a concrete cover story is safer."
          },
          {
            text: "It's a given that we'll go to pieces and admit we're trying to smuggle gold!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Go to pieces and admit it?! You're either an idiot or a cop! Deal's off!",
            explanation: "Admitting you'll 'go to pieces' and confess immediately blows your cover."
          }
        ]
      }
    ]
  },

  // ==========================================
  // NIKITA: MISSION 2: THE ART FORGER (Vivian Sterling)
  // ==========================================
  {
    id: "nikita_m2",
    title: "The Crimson Canvas",
    characterName: "Vivian Sterling",
    characterRole: "High-Society Art Forger",
    avatar: "images/npc_vivian.png",
    groups: ["Nikita"],
    initialSuspicion: 25,
    briefing: "Posing as a wealthy European art collector, infiltrate Vivian Sterling's private gallery and get her to admit the Renaissance painting is a forgery.",
    steps: [
      {
        stageDirection: "Vivian swirls a glass of champagne, studying your tailored suit with a razor-sharp gaze.",
        npcLine: "Private viewings at my gallery are strictly by invitation. How did a stranger like you get hold of this address?",
        options: [
          {
            text: "A mutual friend in Vienna clued me in on your private collection, and I caught the next flight over.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Ah, Vienna. Very few people appreciate true Old Masters anymore.",
            explanation: "'Clued me in on' sounds natural, discreet, and fitting for an insider collector."
          },
          {
            text: "I came across a vague rumor at an art get-together and decided to take a plunge.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "My gallery isn't discussed at casual 'get-togethers'. Who are you really?",
explanation: "'Came across' and 'vague' are accurate, but make your entry sound too accidental."
},
{
text: "I was wandering around broke and decided to dress up for a blast from the past!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "'Broke'?! Why would a broke man visit a million-dollar gallery? Security!",
explanation: "Saying you're 'broke' while posing as a wealthy collector ruins your cover instantly."
}
]
},
{
stageDirection: "She pulls back a velvet curtain, revealing a dimly lit oil portrait in a heavy gold frame.",
npcLine: "They say this portrait is unique in the world. Tell me honestly, what is your impression?",
options: [
{
text: "The composition is gorgeous and truly fascinating, though the dark shadows create an edgy mood.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Spoken like a true connoisseur. You actually notice the emotional tension.",
explanation: "'Gorgeous', 'fascinating', and 'edgy' show refined artistic appreciation."
},
{
text: "It's stunning, I suppose, though religious portraits usually seem a bit bland to me.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "If you find Old Masters 'bland', why are you offering half a million?",
explanation: "Calling her masterpiece 'bland' makes a supposed collector sound unconvincing."
},
{
text: "Honestly, it looks hideous and filthy—it's such a rip-off for that price!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'Hideous' and 'filthy'?! How dare you insult my work! Leave at once!",
explanation: "Calling her painting 'hideous' and 'a rip-off' destroys all rapport."
}
]
},
{
stageDirection: "Vivian steps closer, lowering her voice as she inspects your reaction to the price tag.",
npcLine: "Museum curators are full of prejudice and naysayers. Between us, why shouldn't I sell this to another buyer?",
options: [
{
text: "Because most collectors are fainthearted when auditors inquire about provenance, whereas I know how to keep away from scrutiny.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Discretion is a rare asset. I like how you think.",
explanation: "'Fainthearted', 'inquire about', and 'keep away' address her exact concerns about secrecy."
},
{
text: "Because I'm committed to spending a fortune on art and we already hit it off with each other.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Charm is lovely, darling, but I care about safety.",
explanation: "'Committed' and 'hit it off with' are natural, though less persuasive than guaranteeing discretion."
},
{
text: "Because other buyers will violate the law and harass you until you go to pieces!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Go to pieces?! Do I look fragile to you?!",
explanation: "Implying she would 'go to pieces' insults her composure."
}
]
},
{
stageDirection: "She opens a mahogany desk drawer and pulls out a magnifying loupe.",
npcLine: "Glance at the signature in the corner. Does anything seem slightly off to you?",
options: [
{
text: "It dawned on me a moment ago—the brushwork is exceptional, albeit the varnish is far too fresh for the 1500s.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A sharp eye! Yes, I applied that varnish myself three weeks ago.",
explanation: "'Dawned on me', 'exceptional', and 'albeit' flatter her skill while nudging her to confess."
},
{
text: "The signature looks a bit tenuous, so we'd need to assess it properly first.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "We aren't assessing anything—this is an off-the-record sale.",
explanation: "Mentioning an assessment makes a forger cautious."
},
{
text: "I'm astonished and beside myself—this outrageous fraud is a total disaster!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "How dare you call my masterpiece a 'fraud' in my own home! Security!",
explanation: "Loudly calling it a 'fraud' and a 'disaster' ruins your undercover role."
}
]
},
{
stageDirection: "Vivian smiles thinly, realizing you've figured out her secret, and reaches for a silver lighter.",
npcLine: "So you know it's a forgery. Tell me, collector—what stops me from burning this canvas right now?",
options: [
{
text: "Don't let a jaw-dropping piece of art go to waste—you're no one-trick pony, and I'm still ready to buy it.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "You understand true genius. Wire the funds, and the painting is yours.",
explanation: "'Jaw-dropping', 'go to waste', and 'one-trick pony' appeal to her ego and secure the evidence."
},
{
text: "Get a grip, Vivian—burning it won't make a difference when we can both profit.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "Don't tell me to 'get a grip', darling, though I suppose burning art is a pity.",
explanation: "'Make a difference' works, though telling her to 'get a grip' sounds slightly rude."
},
{
text: "You have it coming—I'm going to seize the painting and expose your bias!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'Seize'?! You're a detective! I knew it!",
explanation: "Saying 'you have it coming' and 'seize' blows your undercover identity immediately."
}
]
}
]
},
// ==========================================
// NIKITA: MISSION 3: THE CROOKED JUDGE (Judge Hawthorne)
// ==========================================
{
id: "nikita_m3",
title: "Chambers of Corruption",
characterName: "Judge Hawthorne",
characterRole: "Corrupt Magistrate",
avatar: "images/npc_hawthorne.png",
groups: ["Nikita"],
initialSuspicion: 25,
briefing: "Posing as a fixer for the city syndicate, meet Judge Hawthorne in his private chambers after hours to confirm he took a bribe to throw tomorrow's trial.",
steps: [
{
stageDirection: "Judge Hawthorne locks the heavy oak door of his office and adjusts his wire-rimmed glasses.",
npcLine: "Meeting in the courthouse at midnight is reckless. Why couldn't your boss wait until morning?",
options: [
{
text: "The witness's statement leaked tonight, and with the trial on the brink of starting, it was necessary to act now.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Yes, that sudden leak certainly complicated tomorrow's schedule.",
explanation: "'On the brink' and 'necessary' convey urgency naturally."
},
{
text: "My boss had a brainwave and insisted on sending me here because of the rain.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Because of the rain? This is a federal trial, not a picnic!",
explanation: "'Because of the rain' sounds like an absurd excuse for a midnight break-in."
},
{
text: "I don't suppose you're too fainthearted to cope with a midnight visit, are you?",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Calling a sitting judge 'fainthearted'?! Who sent you here?",
explanation: "Insulting a nervous judge immediately turns him against you."
}
]
},
{
stageDirection: "The judge pours himself a glass of scotch, his hand trembling slightly as he eyes the briefcase you're carrying.",
npcLine: "The prosecutor has airtight bank records. Honestly, I'm frustrated trying to figure out how to dismiss this without looking crooked.",
options: [
{
text: "Cite a technical flaw—argue the search warrant was ambiguous and violated proper court procedure.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Brilliant. A procedural violation! Nobody can touch me if I blame police paperwork.",
explanation: "'Cite', 'ambiguous', and 'violated' give him a realistic legal loophole."
},
{
text: "Just deny that the records are significant and remain calm on the bench.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Are you mad? The appellate court would have me disbarred in a week!",
explanation: "'Deny' and 'significant' are fine, but ignoring evidence outright is too risky for him."
},
{
text: "You're just being a naysayer—start a row in court and let the mob take control of the room!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Start a row in my own courtroom?! You sound completely unhinged!",
explanation: "Suggesting a courtroom 'row' makes zero sense for a magistrate."
}
]
},
{
stageDirection: "Hawthorne leans across his desk, tapping a silver letter opener against a stack of legal briefs.",
npcLine: "The mayor has been trying to make me redundant for months. If this goes wrong, I'm ruined.",
options: [
{
text: "Once you see this through, you'll have enough saved for a rainy day to retire comfortably abroad.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "A villa on the Riviera does sound rather tempting after this winter...",
explanation: "'Saved for a rainy day' appeals directly to his desire for financial security."
},
{
text: "Fair enough, it's a tough sacrifice, though you shouldn't get down in the dumps yet.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "I don't need pep talks—I need guarantees!",
explanation: "'Fair enough' and 'get down in the dumps' sound too casual for a high-stakes bribe."
},
{
text: "It's inevitable that you'll suffer—you're far too vulnerable to survive in politics!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Is that a threat?! Get out of my chambers before I call the bailiff!",
explanation: "Telling him his downfall is 'inevitable' sounds like a threat."
}
]
},
{
stageDirection: "He opens your briefcase, checking the bundles of cash inside before looking back up.",
npcLine: "This is only half of what we agreed upon. Where is the rest of the money?",
options: [
{
text: "It's a given that you'll get the full amount the moment you hand down the dismissal tomorrow.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Fair enough. Business is business. You'll have your ruling by noon.",
explanation: "'It's a given' reassures him firmly about the second half of the payment."
},
{
text: "We had to cut down on upfront cash because of the tax audit, so bear with us.",
type: "neutral",
suspicionDelta: 25,
points: 150,
npcReply: "Cut down on my fee?! Tell your boss I want every single cent!",
explanation: "Saying you had to 'cut down on' his bribe makes him angry and suspicious."
},
{
text: "You're just being greedy—give us a break and stop exaggerating!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "'Give us a break'?! You're wearing a wire, aren't you?! Bailiff!!",
explanation: "Telling a corrupt judge 'give us a break' immediately provokes him."
}
]
},
{
stageDirection: "Hawthorne closes the briefcase and pulls out a stamped court document from his drawer.",
npcLine: "Before I sign this dismissal, assure me your people won't leave any trail leading back to me.",
options: [
{
text: "We've already destroyed the ledger—no trace of this transaction will ever turn up.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Good. Here is the signed order. Now leave before the night watchman makes his rounds.",
explanation: "'Turn up' confirms the evidence is gone—mission accomplished!"
},
{
text: "Our crew is committed to keeping track of every document so nothing goes wrong.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "Keeping track isn't enough—burn it. Take the paper and go.",
explanation: "'Committed' and 'keeping track of' work, though destroying it is more reassuring."
},
{
text: "Actually, I put my foot in it and left your name on the precinct desk!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "On the precinct desk?! You ARE a federal agent! Guards!",
explanation: "Admitting you left his name at the police station blows your cover."
}
]
}
]
},
// ==========================================
// NIKITA: MISSION 4: THE JAZZ CLUB INFORMANT (Miles "Blue" Mercer)
// ==========================================
{
id: "nikita_m4",
title: "Midnight at the Blue Note",
characterName: "Miles 'Blue' Mercer",
characterRole: "Jazz Pianist & Street Informant",
avatar: "images/npc_miles.png",
groups: ["Nikita"],
initialSuspicion: 20,
briefing: "Meet nervous informant Miles Mercer in a smoky jazz club basement. Calm his paranoia so he hands over the microfilm hidden inside his trumpet case.",
steps: [
{
stageDirection: "Miles stops playing the piano, wipes sweat from his forehead, and glances toward the exit.",
npcLine: "You're late, man. Two guys in dark coats walked in earlier—they looked haggard and edgy. I'm petrified!",
options: [
{
text: "Get a grip, Miles—I glanced at them at the bar, and they're just ordinary travelers waiting out the storm.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Whew... alright. My nerves are shot after three days without sleep.",
explanation: "'Get a grip', 'glanced', and 'ordinary' calm his panic immediately."
},
{
text: "They did seem a bit awkward, so let's keep our voices down just in case.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Awkward?! You're not helping my blood pressure here, pal!",
explanation: "Agreeing they seem 'awkward' feeds his paranoia."
},
{
text: "Stop being so superstitious and clumsy—it's infuriating watching you panic!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Infuriating?! I'm risking my life here! I'm out of here!",
explanation: "Calling a terrified informant 'infuriating' and 'superstitious' destroys trust."
}
]
},
{
stageDirection: "He leans over the piano keys, speaking barely above a whisper while the bass player tunes up.",
npcLine: "Ever since the gang realized someone leaked their payroll, I've felt completely left out and hunted. They know.",
options: [
{
text: "That's why we're taking you into protective custody tonight—hand over the film so you can finally get closure.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Closure and a safe bed sound like paradise right about now.",
explanation: "'Closure' reassures him that this nightmare is finally ending."
},
{
text: "You'll just have to put up with the anxiety until we narrow down the suspects.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Put up with it?! They'll shoot me before you narrow anything down!",
explanation: "Telling him to 'put up with' danger increases his panic."
},
{
text: "You should confront them and get your revenge on the whole gang!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Confront armed gangsters?! Are you trying to get me killed?",
explanation: "Telling a terrified musician to 'confront' gangsters makes him bolt."
}
]
},
{
stageDirection: "Miles clutches his leather instrument case tightly to his chest.",
npcLine: "Before I give you this microfilm, tell me—did the captain really guarantee my immunity?",
options: [
{
text: "Yes—take my word for it, you're completely immune from prosecution once we verify the film.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Okay, okay. That's all I needed to hear.",
explanation: "'Immune' gives him the exact legal assurance he is looking for."
},
{
text: "I have hope for a full pardon, though it depends on what the prosecutor decides.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "'Hope'?! 'Depends'?! I'm risking my life for 'hope'?!",
explanation: "'Have hope for' and 'depends on' sound too uncertain for a nervous informant."
},
{
text: "Honestly, it's inconceivable that they'll forgive your fraud—you have it coming!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "I have it coming?! Forget the deal, I'm burning the film!",
explanation: "Saying 'inconceivable' and 'you have it coming' ruins the deal instantly."
}
]
},
{
stageDirection: "A waiter drops a tray of glasses nearby; Miles flinches violently.",
npcLine: "What was that shrill crash?! Did someone just tip over a table by the exit?",
options: [
{
text: "Simmer down—it was just a clumsy waiter dropping dishes. Don't let it drain your nerve.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Right... deep breath. Just a waiter. My stomach is in knots.",
explanation: "'Simmer down' and 'clumsy' calm him down quickly during a false alarm."
},
{
text: "If an invasion starts, we'll have to run the risk of using the back alley.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "An invasion?! You're making me even more nervous!",
explanation: "Using dramatic words like 'invasion' and 'run the risk of' adds panic."
},
{
text: "Get lost with your constant complaints—you're starting to get my goat!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Get my goat?! Have you lost your mind?!",
explanation: "Telling him 'get lost' and 'get my goat' completely alienates him."
}
]
},
{
stageDirection: "Miles finally unlatches his trumpet case and reaches inside the velvet lining.",
npcLine: "Here it is. Once you walk out that door, what happens to me?",
options: [
{
text: "My partner is waiting outside in an unmarked car—let's take advantage of this quiet moment and get you out.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Bless you, detective. Take the film and nail those guys.",
explanation: "'Take advantage of' urges smart action and completes the mission cleanly."
},
{
text: "Keep someone in the kitchen with you until I send a patrol car to pick you up.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "Alright, I'll wait in the kitchen. Here's the film.",
explanation: "Acceptable, though slightly less reassuring than immediate extraction."
},
{
text: "There's no point in worrying about you—I'm going to treat myself to a drink and leave!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "You double-crossing snake! Slams the case shut and bolts",
explanation: "Saying 'there's no point in' helping him causes an instant betrayal."
}
]
}
]
},
// ==========================================
// NIKITA: MISSION 5: THE ROOKIE REPORTER (Clara Bell)
// ==========================================
{
id: "nikita_m5",
title: "Off the Record",
characterName: "Clara Bell",
characterRole: "Investigative Photojournalist",
avatar: "images/npc_clara.png",
groups: ["Nikita"],
initialSuspicion: 20,
briefing: "Up-and-coming reporter Clara Bell accidentally photographed the syndicate's getaway driver. Convince her to hand over the negatives before she publishes them and gets targeted.",
steps: [
{
stageDirection: "Clara holds her flashbulb camera defensively, squinting at your trench coat under the streetlamp.",
npcLine: "You're blocking my way to the printing press, mister. This photo is going to get my foot on the ladder—why should I stop?",
options: [
{
text: "Because publishing that photo tonight will put you on the brink of mortal danger—the syndicate will hunt you down.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "You think I'm scared of a few threats? Wait... how do you know what's on the film?",
explanation: "'On the brink' delivers a sharp, urgent warning that makes her pause."
},
{
text: "Because I have a hot take: printing unverified photos only increases the number of false rumors.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "A hot take?! This is hard photographic evidence, not an opinion column!",
explanation: "'Hot take' sounds dismissive of her investigative work."
},
{
text: "Because I forbid you to print it—you're way too gullible for this business!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Touch my camera and I'll scream for the cops! Steps back",
explanation: "Using 'forbid' and calling her 'gullible' turns her hostile immediately."
}
]
},
{
stageDirection: "She clutches the film roll tightly, glancing at the darkened windows across the street.",
npcLine: "My editor says this scoop will sell like beer at a ball game by 6 AM. How do I know you're actually a detective?",
options: [
{
text: "Use common sense—if I worked for the syndicate, I wouldn't be trying to persuade you politely in the rain.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Point taken. Mobsters don't usually stand around debating in the rain.",
explanation: "'Persuade' highlights your peaceful approach and builds credibility."
},
{
text: "You'll just have to take into account my badge and keep an open mind about my intentions.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Anyone can flash a tin badge! That proves nothing.",
explanation: "'Take into account' and 'keep an open mind about' sound too formal and hesitant."
},
{
text: "Excuse you! Stop muttering accusations—you're getting on my nerves!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "If you're going to be rude, stay away from me!",
explanation: "'Excuse you!' and 'muttering' alienate a potential ally."
}
]
},
{
stageDirection: "Clara's expression softens slightly as she realizes the danger, though her journalistic pride still resists.",
npcLine: "I devoted three weeks to freezing on stakeouts for this shot. Giving it up feels like letting my hard work go to waste.",
options: [
{
text: "I know it's a huge sacrifice, Clara, but let us arrest the driver first, and you'll get the exclusive story—it will make a real difference.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "An exclusive interview with the arrest team? Now that sounds like a fair offer...",
explanation: "'Sacrifice' and 'make a difference' validate her effort while offering a smart compromise."
},
{
text: "Don't be frustrated—it's rewarding just knowing you helped raise awareness of crime.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I can't pay my rent with 'awareness', detective!",
explanation: "'Frustrated', 'rewarding', and 'raise awareness of' ignore her career ambition."
},
{
text: "You're just being stubborn—have it out with your editor or hand in a notice!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'Hand in a notice'?! Nobody tells me to quit my job! Print is running tonight!",
explanation: "Telling an ambitious reporter to 'hand in a notice' ruins your rapport."
}
]
},
{
stageDirection: "A black car slows down at the end of the block, its headlights illuminating the wet cobblestones.",
npcLine: "Wait a second... that dark sedan has circled the block twice. Did someone spot my camera flash?",
options: [
{
text: "I'm afraid so—your flashbulb drew attention to the alley! Duck into this doorway before they spot us.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Good catch! Ducks into the shadowed doorway beside you",
explanation: "'Drew attention to' connects the camera flash to the danger logically."
},
{
text: "I don't suppose they're lost, though it's inconceivable they tracked you this fast.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Inconceivable?! Look at their headlights—they're hunting for me!",
explanation: "Saying it's 'inconceivable' makes her doubt your street instincts."
},
{
text: "Let's stand right here and confront them—I have the guts to take them on!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Are you suicidal?! Turns and bolts down the alley",
explanation: "Reckless bravado makes her panic and run."
}
]
},
{
stageDirection: "As the sedan speeds away, Clara exhales and slowly opens the back of her camera.",
npcLine: "Okay, you saved my neck. If I give you the film now, promise you won't leave me out of the story.",
options: [
{
text: "You have my word—as soon as we seize the suspect at dawn, we'll put forward your name for the exclusive.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Deal, detective. Hands over the film canister Don't forget that interview!",
explanation: "'Seize' and 'put forward' seal the alliance and complete the mission."
},
{
text: "I guarantee we'll resume our talk once the precinct processes the negatives.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "You better not forget, or I'll write about police secrecy. Here's the film.",
explanation: "'Guarantee' and 'resume' work, though less specific about her exclusive."
},
{
text: "Honestly, I intend to let your film go to waste as soon as I get back to headquarters!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Over my dead body! Snaps the camera shut and runs",
explanation: "Saying her work will 'go to waste' instantly destroys trust."
}
]
}
]
},
{
    id: "nikita_m6",
    title: "Whiskers in the Rain",
    characterName: "Slick Whiskers",
    characterRole: "Alleyway Boss & Night Watch",
    avatar: "images/npc_whiskers.png",
    groups: ["Nikita"],
    initialSuspicion: 20,
    briefing: "Meet Slick Whiskers on the rainy rooftops behind the fish market. He saw who dumped the stolen jewelry box into the canal, but he only trades secrets for respect and sharp wits.",
    steps: [
      {
        stageDirection: "Whiskers adjusts his tiny trilby hat, flicks rainwater off his trench coat, and narrows his golden eyes.",
        npcLine: "You're heavy-footed for a night prowler, human. Why are you snooping around my alley at this hour?",
        options: [
          {
            text: "A jewel thief slipped through here an hour ago, and I have a hunch you caught a glimpse of him—every detail could make a difference.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Purr... sharp instincts. Nothing moves in this alley without these eyes seeing it.",
            explanation: "'Make a difference' validates his importance as an eyewitness."
          },
          {
            text: "I took a plunge climbing up here because I ran the risk of missing the trail in the storm.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Nobody climbs a fire escape in the pouring rain without a solid lead.",
            explanation: "'Took a plunge' and 'ran the risk of' are accurate B2 idioms, though slightly vague."
          },
          {
            text: "I came up here to escape the unbearable, filthy street—that's a given!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Filthy'?! This alley is my kingdom, pal! *Hisses and arches back*",
            explanation: "Insulting his territory as 'filthy' and 'unbearable' alienates him immediately."
          }
        ]
      },
      {
        stageDirection: "He licks a paw nonchalantly while glancing down at a dumpster behind the seafood restaurant.",
        npcLine: "Maybe I saw a guy in a wet overcoat, and maybe I didn't. What's in it for me if I clue you in on what happened?",
        options: [
          {
            text: "Name your price—I'll treat myself to nothing until I bring you the freshest salmon from the morning market.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Fresh salmon? Now you're speaking my native tongue, detective.",
            explanation: "'Treat myself to' frames your promise in a clever, respectful way."
          },
          {
            text: "If you supplement our case with a solid tip, I'll put in a good word for you at the fish shop.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "A 'good word' doesn't fill an empty stomach, pal.",
            explanation: "'Supplement' and 'put in a good word for' sound too bureaucratic for a street cat."
          },
          {
            text: "Honestly, paying informants is such a rip-off—you're probably broke anyway!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "'A rip-off'?! Solve your own mystery then! *Turns tail*",
            explanation: "Calling his fee 'a rip-off' and calling him 'broke' kills the negotiation."
          }
        ]
      },
      {
        stageDirection: "Whiskers hops onto a wooden shipping crate, leaning closer to whisper.",
        npcLine: "The guy was petrified. He dropped a heavy velvet box, muttered something sinister, and bolted.",
        options: [
          {
            text: "Did anything specific stand out about his face, or was his appearance too vague in the dark?",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Not vague at all—he had a bright red scar across his left wrist and smelled like cheap cigars.",
            explanation: "'Stand out' and 'vague' prompt him to provide concrete physical details."
          },
          {
            text: "I'm astonished he didn't rack his brain to pick up the box before fleeing.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "He heard sirens and panicked—he wasn't stopping for anything.",
            explanation: "'Astonished' and 'rack his brain' work, though they miss asking for suspect details."
          },
          {
            text: "I don't suppose you're exaggerating—you sound like a one-trick pony making up stories!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "A one-trick pony?! Nobody insults Slick Whiskers like that!",
            explanation: "Accusing him of 'exaggerating' and calling him a 'one-trick pony' ruins trust."
          }
        ]
      },
      {
        stageDirection: "A distant thunderclap rumbles over the harbor; Whiskers flicks an ear toward the canal.",
        npcLine: "Before he vanished, he tossed the velvet box off the bridge. If you don't hurry, the current will sweep it away.",
        options: [
          {
            text: "There's no point in waiting—I'll signal the harbor divers right now so the evidence doesn't go to waste.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's what I call sharp police work.",
            explanation: "'There's no point in' and 'go to waste' show decisive urgency."
          },
          {
            text: "We'll delegate the search to the morning shift once the storm ceases.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "By morning that box will be halfway to the ocean!",
            explanation: "Saying you'll 'delegate' it until morning sounds far too slow."
          },
          {
            text: "Never mind the box—chasing underwater clues is a menial chore!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "A menial chore?! Why did you bother climbing up here?!",
            explanation: "Calling the recovery 'menial' makes you sound completely incompetent."
          }
        ]
      },
      {
        stageDirection: "Whiskers tips his tiny hat with one paw before melting back into the shadows.",
        npcLine: "One last warning, detective: keep away from the warehouse on 4th Street tonight. Big trouble brewing there.",
        options: [
          {
            text: "Fair enough—I'll stick to the canal recovery tonight and keep to our main plan.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Smart human. Don't forget my salmon at dawn!",
            explanation: "'Fair enough' and 'keep to' show discipline and wrap up the scene smoothly."
          },
          {
            text: "Actually, I have the guts to confront whoever is hiding in that warehouse alone.",
            type: "neutral",
            suspicionDelta: 15,
            points: 200,
            npcReply: "Nine lives wouldn't save you in there, pal. Suit yourself.",
            explanation: "'Have the guts' and 'confront' are good B2 phrases, though reckless here."
          },
          {
            text: "Excuse you! Your warning is a total let-down—I'm stretching my luck tonight!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Then don't come crying to me when you get burned! *Vanishes into the dark*",
            explanation: "Calling his warning a 'let-down' alienates your informant completely."
          }
        ]
      }
    ]
  },

  // ==========================================
  // NIKITA: MISSION 7: THE FORENSIC CHEMIST (Dr. Aris Thorne)
  // ==========================================
  {
    id: "nikita_m7",
    title: "The Bitter Vial",
    characterName: "Dr. Aris Thorne",
    characterRole: "Black-Market Chemist",
    avatar: "images/npc_thorne.png",
    groups: ["Nikita"],
    initialSuspicion: 25,
    briefing: "Posing as a desperate syndicate lieutenant, visit underground chemist Dr. Thorne in his hidden lab to identify the rare toxin used to poison the city's district attorney.",
    steps: [
      {
        stageDirection: "Dr. Thorne adjusts his magnifying loupe, peering through a bubbling glass flask without looking up.",
        npcLine: "My laboratory isn't listed in any directory. Who clued you in on where I synthesize specialty compounds?",
        options: [
          {
            text: "Your reputation in the underworld is legendary—even rival chemists admit you're an exceptional talent in this field.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Flattery backed by accuracy. You've done your homework.",
            explanation: "'Exceptional' appeals directly to his scientific pride and explains your visit."
          },
          {
            text: "I came across a blast from the past in an old ledger that led me straight to your door.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "An old ledger? That sounds like investigative work. Who sent you?!",
            explanation: "'Blast from the past' is used nicely, but admitting you traced him makes him paranoid."
          },
          {
            text: "I stumbled in here while trying to keep track of a tatty delivery van!",
            type: "trap",suspicionDelta: 50,
points: 0,
npcReply: "Following delivery vans?! You're a cop! Reaches for an acid vial",
explanation: "Saying you were tracking vans blows your cover immediately."
}
]
},
{
stageDirection: "Thorne sets down his dropper and points at a locked steel cabinet lined with warning labels.",
npcLine: "The toxin you're asking about works within minutes and leaves zero trace. Why do you need it?",
options: [
{
text: "An insider betrayed our boss, and for the survival of the organization, he wants to get his revenge on him quietly.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Ah, internal housecleaning. Discreet and efficient.",
explanation: "'Get his revenge on' fits the criminal pretext logically and persuasively."
},
{
text: "We want to save something for a rainy day in case a rival gang tries to threaten us.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Lethal neurotoxins aren't something you stash 'for a rainy day', my friend.",
explanation: "'Save something for a rainy day' sounds too casual for a deadly poison."
},
{
text: "We intend to release it into the city reservoir—I'm beside myself with excitement!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Mass poisoning?! I'm a chemist, not a lunatic! Get out!",
explanation: "Being 'beside yourself' about mass poisoning scares off even an illegal chemist."
}
]
},
{
stageDirection: "He pulls a small amber bottle from the shelf, holding it up to the dim desk lamp.",
npcLine: "Synthesizing this formula is extremely finicky work—one wrong degree of heat and the whole lab blows up. My fee is ten thousand.",
options: [
{
text: "Money isn't a pitfall—we'll gladly spend a fortune on it if you confirm you made a batch last week.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Last week? Yes, I sold two vials to a gentleman with a silver cane. Why do you ask?",
explanation: "'Pitfall' and 'spend a fortune on' smoothly trick him into admitting the recent sale."
},
{
text: "Ten thousand is a bit of a drawback, so let's gauge whether we need the full bottle.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I don't haggle over hazardous compounds.",
explanation: "'Drawback' and 'gauge' are good B2 words, but haggling slows down the interrogation."
},
{
text: "That price is outrageous—you're trying to have a cake and eat it too!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Calling my fee 'outrageous' in my own lab?! This meeting is over!",
explanation: "Calling his fee 'outrageous' kills the deal immediately."
}
]
},
{
stageDirection: "Thorne suddenly pauses, squinting suspiciously at your phrasing about last week's batch.",
npcLine: "Hold on... why do you care who bought a batch from me last week? What's bothering you?",
options: [
{
text: "It dawned on us that the traitor might have bought poison first—it's a given we need to check his moves.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Fair point. He paid in gold coins, so I didn't ask questions.",
explanation: "'Dawned on' and 'it's a given' turn suspicion back onto the buyer naturally."
},
{
text: "I'm reluctant to admit it, but I need to figure out how to reverse the poison if someone drinks it.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Reverse it?! Why would a syndicate hitman ask for an antidote?!",
explanation: "Asking for an antidote immediately exposes that you're trying to save the victim."
},
{
text: "I'm astonished you didn't keep records on a daily basis—violating safety codes is a disaster!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "'Safety codes'?! You're a federal inspector! Pulls the alarm switch",
explanation: "Citing 'safety codes' in an illegal lab blows your cover instantly."
}
]
},
{
stageDirection: "Thorne writes down the chemical compound name on a slip of paper, keeping one hand near his desk drawer.",
npcLine: "Here is the compound structure. Tell me, how do I know your boss won't try to eliminate me after this?",
options: [
{
text: "Because a specialist of your caliber is a major asset to our crew—you're completely safe with us.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Good. Mutual benefit is the best insurance. Leave the cash on the table.",
explanation: "'Asset' reassures him of his value and secures the antidote formula."
},
{
text: "Don't be edgy—it's inevitable we'll need your services again soon.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "See that you do. Now take the paper and leave.",
explanation: "'Edgy' and 'inevitable' work, though less reassuring."
},
{
text: "You're stretching your luck asking for favors—you have it coming if things go south!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Try it and I'll blow us both sky-high! Throws smoke flask and escapes",
explanation: "Saying 'you have it coming' right at the end ruins the mission."
}
]
}
]
},
// ==========================================
// NIKITA: MISSION 8: THE NIGHT TRAIN BLACKMAILER (Countess Orlova)
// ==========================================
{
id: "nikita_m8",
title: "Express to Midnight",
characterName: "Countess Orlova",
characterRole: "Aristocratic Blackmailer",
avatar: "images/npc_orlova.png",
groups: ["Nikita"],
initialSuspicion: 25,
briefing: "Aboard the overnight sleeper train, confront Countess Orlova in the dining car and recover the stolen diplomatic letters before the train crosses the border.",
steps: [
{
stageDirection: "The Countess sips tea from fine porcelain as the train rattles through the dark countryside.",
npcLine: "This dining car is reserved for first-class passengers only. What brings a detective into my carriage?",
options: [
{
text: "Let's not waste time—it's a given you already know why I boarded at the last station.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Direct and perceptive. Very well, sit down before my tea gets cold.",
explanation: "'It's a given' sets a sharp, confident detective tone."
},
{
text: "Second class was packed and unbearable, so I decided to take advantage of an empty seat here.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "A detective doesn't switch carriages just for comfort, monsieur.",
explanation: "'Packed' and 'unbearable' sound unconvincing for an official confrontation."
},
{
text: "I came to admire your gorgeous outfit, albeit your reputation is rather hideous!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "How terribly rude! Steward, remove this man at once!",
explanation: "Calling her reputation 'hideous' gets you thrown out immediately."
}
]
},
{
stageDirection: "She opens a silver cigarette case, tapping a cigarette lightly on the tablecloth.",
npcLine: "Those diplomatic letters contain scandals that could ruin three ministers. Why shouldn't I sell them to the highest bidder?",
options: [
{
text: "Because blackmailing cabinet ministers is bound to spiral out of hand and ruin you.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A dramatic warning, yet... not entirely untrue.",
explanation: "'Out of hand' delivers a realistic, persuasive warning."
},
{
text: "Because selling state secrets is an outrageous fraud and you must obey the law.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Spare me the moral lecture, detective. Laws are for little people.",
explanation: "Preaching morality doesn't work on an aristocratic blackmailer."
},
{
text: "Because the ministers are broke and cannot afford your bland demands!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Cabinet ministers 'broke'?! Do you take me for a gullible fool?",
explanation: "Calling wealthy ministers 'broke' makes zero sense."
}
]
},
{
stageDirection: "The train whistle shrieks in the distance; Orlova glances out at the dark pine trees flashing past.",
npcLine: "Suppose I agree to hand over the letters. How do I know the ministry won't arrest me the moment we reach the border?",
options: [
{
text: "Our priority is avoiding a scandal—hand them over now, and you can vanish abroad with clean closure.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Quiet discretion. That is something an aristocrat can appreciate.",
explanation: "'Vanish' and 'closure' offer a clean, dignified exit."
},
{
text: "You'll have to take a plunge and trust that we won't violate our agreement.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I do not take blind plunges with my freedom, detective!",
explanation: "Asking her to 'take a plunge' makes her hesitant to cooperate."
},
{
text: "There's no point in lying—you're going to suffer in prison for years!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Then I shall burn the letters in the stove right now! Stands up",
explanation: "Threatening her with prison destroys any chance of recovering the letters."
}
]
},
{
stageDirection: "She reaches into her fur muff, her fingers brushing against a wax-sealed envelope.",
npcLine: "One detail still puzzles me. How did your agency track me to this exact train carriage?",
options: [
{
text: "Your forged passport was plausible at first glance, until we noticed a tiny distinction in the watermark.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "A careless mistake by my forger. How embarrassing.",
explanation: "'Plausible' and 'distinction' explain the deduction cleanly without bruising her ego."
},
{
text: "We narrowed down the passenger list bit by bit until your name stood out.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "I didn't travel under my own name, detective.",
explanation: "'Narrowed down' and 'bit by bit' are great B2 phrases, though the detail is inaccurate."
},
{
text: "You were so haggard and clumsy at the station that you drew attention to yourself!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Haggard and clumsy?! How dare you insult a Countess!",
explanation: "Insulting her appearance causes an immediate scene."
}
]
},
{
stageDirection: "As the train slows down approaching the border station, Orlova places the sealed envelope on the table.",
npcLine: "You win this round, detective. Take the letters—and keep your word to forget you ever saw me.",
options: [
{
text: "Agreed. Slip off on the left platform, keep away from the main terminal, and we never met.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Farewell, detective. Slips into the corridor mist as the train halts",
explanation: "'Keep away' provides a smart escape route and completes the mission."
},
{
text: "Fair enough—I'll stick to our deal, albeit I must file a brief report.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "See that you keep my name out of it. Takes her bag and leaves",
explanation: "'Fair enough' and 'albeit' work, though mentioning a report makes her slightly uneasy."
},
{
text: "Actually, I'm going to seize your luggage and let the press harass you!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Tosses the envelope out the open train window into the river Good luck swimming for them!",
explanation: "Breaking the truce at the last second makes her destroy the evidence."
}
]
}
]
},
// ==========================================
// NIKITA: MISSION 9: THE UNDERGROUND CASINO BOSS (Bella Fontaine)
// ==========================================
{
id: "nikita_m9",
title: "High Stakes at the Mirage",
characterName: "Bella Fontaine",
characterRole: "Underground Casino Owner",
avatar: "images/npc_bella.png",
groups: ["Nikita"],
initialSuspicion: 20,
briefing: "Go undercover as a high-rolling gambler at Madame Bella's illegal roulette club to find out which city councilman is paying off massive gambling debts with stolen city funds.",
steps: [
{
stageDirection: "Bella leans over the green velvet roulette table, watching you stack a tower of ivory chips.",
npcLine: "You've been winning every spin for an hour, stranger. Are you just lucky, or are you cheating in my club?",
options: [
{
text: "No tricks, Bella—I'm just stretching my luck tonight while the wheel is on my side.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Haha! A gambler who knows when he's on a streak. Have a drink on the house.",
explanation: "'Stretching my luck' sounds completely natural for a confident high roller."
},
{
text: "I finally got the hang of roulette, even though I'm usually reluctant to gamble.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Nobody gets the hang of a random wheel in one hour, pal.",
explanation: "'Got the hang of' makes a casino owner suspect a mathematical scam."
},
{
text: "I'm winning because your tatty wheel is tenuous and broken!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "My tables are imported from Monte Carlo! Boys, check his pockets!",
explanation: "Insulting her expensive equipment as 'tatty' triggers immediate hostility."
}
]
},
{
stageDirection: "She signals the bartender for two glasses of bourbon and lowers her voice over the jazz music.",
npcLine: "Big spenders usually want something more than chips. What's your real game here?",
options: [
{
text: "I want to get a foot on the ladder at City Hall, and I hear one of your regular VIPs is flat broke.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "You have sharp ears. Yes, a certain councilman owes me a small fortune.",
explanation: "'Get a foot on the ladder' and 'broke' create a convincing pretext."
},
{
text: "I hit it off with your bartender and decided to treat myself to a night out.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "My bartender doesn't talk to strangers, darling.",
explanation: "Inventing a fake connection with her staff raises suspicion."
},
{
text: "I'm investigating fraud and tracking down who is violating city tax laws!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "An investigator?! Presses the hidden alarm button under the bar",
explanation: "Openly admitting you're investigating 'fraud' blows your cover immediately."
}
]
},
{
stageDirection: "Bella glances toward a shadowed VIP booth in the corner where a nervous man in a tuxedo is sweating.",
npcLine: "That councilman is completely out of hand at the tables. He promised to pay me tomorrow, but I doubt it. Should I trust him?",
options: [
{
text: "Don't be gullible—if you let him leave without collateral, he'll try to get away with never paying.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Exactly what I was thinking. He already gave me a briefcase of city bonds as security.",
explanation: "'Gullible' reinforces her distrust and gets her to reveal where the stolen bonds are."
},
{
text: "It's a given that politicians are two-faced, though he might bide his time and pay later.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "I don't wait around for politicians to pay their tabs.",
explanation: "'It's a given' and 'two-faced' fit, though less effective at making her spill details."
},
{
text: "You should forgive his debt—there's no point in harassing a vulnerable man!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Are you his lawyer or something?! Get out of my sight!",
explanation: "Telling a ruthless casino boss to 'forgive' a debt sounds completely out of character."
}
]
},
{
stageDirection: "Suddenly, a loud argument erupts near the entrance as two drunk patrons knock over a poker table.",
npcLine: "Ugh, look at that row by the door! Hold on while my bouncers simmer things down.",
options: [
{
text: "Take your time—I'll stay right here and keep away from the commotion.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Stay put, I'll be right back. Walks toward the entrance, leaving her office door unlocked",
explanation: "'Keep away' keeps you calm and gives you the opening to check the safe."
},
{
text: "Let me help—I'm up for throwing a bunch of troublemakers out into the street!",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I pay big guys to do the muscle work, darling. Sit down.",
explanation: "Drawing attention to yourself ruins the quiet infiltration."
},
{
text: "This place is an unbearable hazard—I'm going to pieces and running!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Running out with my chips? Stop him at the door!",
explanation: "Panicking over a minor bar fight makes you look guilty."
}
]
},
{
stageDirection: "Bella returns two minutes later, straightening her bracelet, right after you've photographed the stolen bonds in her office.",
npcLine: "Sorry about the noise. Now, where were we? Are you ready to cash out your chips?",
options: [
{
text: "Actually, leave my winnings on the table for tomorrow—I'm definitely up for another round.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "A classy high roller. You're welcome at the Mirage anytime.",
explanation: "'Up for' gives a smooth, natural exit with the evidence secured."
},
{
text: "I'm torn between cashing out now and leaving them, so I'll just take half.",
type: "neutral",
suspicionDelta: 15,
points: 200,
npcReply: "Suit yourself. Cashier's window is on the left.",
explanation: "'Torn between' works, though leaving all chips behind is more convincing."
},
{
text: "Get lost! I'm calling the precinct right now to report your illegal club!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Boys, lock the doors and smash his camera!",
explanation: "Shouting 'get lost!' and announcing your arrest before leaving traps you inside."
}
]
}
]
},
// ==========================================
// NIKITA: MISSION 10: THE MOLE AT HEADQUARTERS (Inspector Sterling)
// ==========================================
{
id: "nikita_m10",
title: "Shadow in the Precinct",
characterName: "Inspector Sterling",
characterRole: "Internal Affairs Suspect",
avatar: "images/npc_sterling.png",
groups: ["Nikita"],
initialSuspicion: 30,
briefing: "The toughest mission yet: you suspect senior Inspector Sterling is the mole leaking raid schedules to the mob. Corner him in the empty precinct archive without tipping him off too early.",
steps: [
{
stageDirection: "Sterling stands by the metal filing cabinets late at night, holding a folder marked 'CONFIDENTIAL'.",
npcLine: "The archive closed at eight, detective. What are you doing poking around down here after hours?",
options: [
{
text: "I was trying to keep track of some old case files—I didn't expect to encounter anyone else at this hour.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Burning the midnight oil, eh? Dedication is rare these days.",
explanation: "'Keep track of' and 'encounter' provide a casual, believable excuse."
},
{
text: "I couldn't doze off at home, so I came down to take a plunge into the cold-case boxes.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Searching cold cases at midnight? That's an unusual hobby.",
explanation: "'Doze off' and 'take a plunge' are fine, though the excuse sounds slightly odd."
},
{
text: "I'm looking for whoever is violating our security—don't try to conceal your bias!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Are you accusing a senior inspector in the dark, rookie? Watch your step!",
explanation: "Direct accusation without proof puts him immediately on the defensive."
}
]
},
{
stageDirection: "Sterling casually slips the confidential folder behind a pile of old traffic citations.",
npcLine: "Speaking of leaks, the commissioner is furious that tonight's raid failed. What do you think went wrong?",
options: [
{
text: "It boils down to timing—the smugglers vanished right after the warrant was signed at 6 PM.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Hmm... only four people in the building knew about that 6 PM signature.",
explanation: "'Boils down to' and 'vanished' subtly narrow down the suspect pool."
},
{
text: "Apparently the smugglers just had a brainwave and fled before our cars pulled up.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Organized crime doesn't survive on lucky guesses, detective.",
explanation: "'Brainwave' and 'pulled up' work, though playing naive doesn't press him."
},
{
text: "I'm astonished you didn't raise awareness of the raid in the newspapers beforehand!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Raise awareness of a secret raid in the press?! Have you lost your mind?",
explanation: "Absurd tactical logic using 'raise awareness of' makes you look ridiculous."
}
]
},
{
stageDirection: "Sterling eyes your badge, then glances at the landline telephone on the archive desk.",
npcLine: "You're very observant for a junior officer. Be careful—digging into internal leaks can put you in a vulnerable position.",
options: [
{
text: "I appreciate the warning, sir, though I'm not easily intimidated when the department's integrity is at stake.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Stubborn, aren't you? Just remember whose side you're on.",
explanation: "'Intimidated' shows quiet courage while keeping the conversation professional."
},
{
text: "Fair enough, Inspector—I'm just committed to doing my duty without any prejudice.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Duty won't save you from politics, kid.",
explanation: "'Fair enough' and 'committed' are solid, slightly rigid."
},
{
text: "Stuff it, Sterling—you're a two-faced traitor and you have it coming!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "That's it—you're suspended for insubordination! Hand over your badge!",
explanation: "Insulting a senior officer gets you suspended on the spot."
}
]
},
{
stageDirection: "You notice fresh green ink on Sterling's fingers—the exact same ink used to stamp the leaked raid map.",
npcLine: "Why are you staring at my hands, detective? Did you notice something?",
options: [
{
text: "Nothing significant, sir—the green ink just reminded me of a minor notion I had about an old forgery file.",
type: "ideal",
suspicionDelta: -15,
points: 500,
npcReply: "Old paperwork is full of smudges. Now lock up when you're done.",
explanation: "'Significant' and 'notion' deflect his suspicion while locking in the clue."
},
{
text: "It just dawned on me that your fingers are covered in green ink—how convenient!",
type: "neutral",
suspicionDelta: 25,
points: 150,
npcReply: "Quickly shoves hands into pockets I was fixing a leaky fountain pen!",
explanation: "Pointing out the clue directly alerts him so he starts covering his tracks."
},
{
text: "I'm going to seize your hands and prove your outrageous fraud!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Draws his service revolver Step away from the door, detective!",
explanation: "Overly dramatic confrontation triggers a standoff before backup arrives."
}
]
},
{
stageDirection: "Sterling walks toward the archive exit, pausing with his hand on the heavy steel door.",
npcLine: "One last piece of advice: keep away from the commissioner's office tomorrow morning. He doesn't like rookies with wild theories.",
options: [
{
text: "Understood, Inspector. Have a quiet night—I'll wrap up my notes and leave shortly.",
type: "ideal",
suspicionDelta: -10,
points: 550,
npcReply: "Goodnight, detective. Exits the archive, unaware you already grabbed the hidden folder",
explanation: "Calm, disciplined closing lets you take the evidence straight to the commissioner!"
},
{
text: "Actually, I intend to put forward my findings to him first thing at dawn.",
type: "neutral",
suspicionDelta: 20,
points: 200,
npcReply: "Then you're making a grave mistake. Slams the door and hurries away",
explanation: "'Put forward' works, but warning him gives him a head start to flee."
},
{
text: "Tell me about it—you're bound to be made redundant tomorrow morning!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Pulls the fire alarm to create pandemonium and escapes with the folder",
explanation: "Taunting him lets him grab the folder and escape in the confusion."
}
]
}
]
},


// ==========================================
  // B2 START: MISSION 1: THE DOCKSIDE SMUGGLER (Captain Vance)
  // ==========================================
  {
    id: "b2start_m1",
    title: "Pier 9 Midnight Cargo",
    characterName: "Captain Vance",
    characterRole: "Harbor Smuggler",
    avatar: "images/npc_vance.png",
    groups: ["B2 Start"],
    initialSuspicion: 20,
    briefing: "You are posing as a crooked customs broker at the foggy harbor. Convince Captain Vance to reveal where the stolen gold bullion is hidden before his ship sails.",
    steps: [
      {
        stageDirection: "Vance leans against a wooden crate, shielding his cigarette from the harbor wind, and eyes your clean shoes.",
        npcLine: "You don't look like the usual dockyard rats I deal with. Who sent you down here?",
        options: [
          {
            text: "If I'm not mistaken, you recognize my signature from the three midnight shipments I cleared for your boss last month.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Fair enough. Only an insider knows about those midnight manifests.",
            explanation: "'If I'm not mistaken' and 'recognize' project calm insider confidence."
          },
          {
            text: "I have a hunch we can both make loads of money tonight if you stop asking questions.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "I don't risk my ship on 'hunches', pal. Watch your tone.",
            explanation: "'A hunch' and 'loads of' are accurate, but sounding vague makes a smuggler nervous."
          },
          {
            text: "It doesn't matter who sent me—I'm tired of my nine-to-five job and came here by accident!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Nine-to-five job'?! Nobody stumbles onto a smuggling pier by accident. Are you a fed?",
            explanation: "Mentioning a 'nine-to-five job' makes your criminal cover completely unbelievable."
          }
        ]
      },
      {
        stageDirection: "The captain glances nervously at a patrol boat's searchlight sweeping across the dark water.",
        npcLine: "The coast guard has been patrolling this pier all evening. How did you slip past them?",
        options: [
          {
            text: "A patrol cruiser caught my eye near the gate, so I took precautions and kept out of sight along the old pier.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Smart move. Common sense keeps you breathing on these docks.",
            explanation: "'Caught my eye', 'took precautions', and 'kept out of sight' show street-smart caution."
          },
          {
            text: "Instead of walking down the main road, I decided to play it safe and wait until they passed.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Waiting around near armed guards sounds pretty risky to me.",
            explanation: "'Instead of' and 'play it safe' work, though waiting near the gate sounds weak."
          },
          {
            text: "Honestly, the coast guard security was such a rip-off, so I didn't take notice of them!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "A rip-off? Did they charge you an entrance fee? You're talking nonsense!",
            explanation: "'A rip-off' means being overcharged for something, not weak security."
          }
        ]
      },
      {
        stageDirection: "Vance pulls a rusty revolver from his coat and spins the cylinder slowly.",
        npcLine: "My last buyer was two-faced and tried to cheat me. Why should I trust that you won't fail me like him?",
        options: [
          {
            text: "Because cheating a partner is short-sighted—I'm ready to go an extra mile for a steady deal.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's language I respect. Put your hands where I can see them anyway.",
            explanation: "'Short-sighted' and 'go an extra mile' present a smart, reliable business mindset."
          },
          {
            text: "I'm with you, Captain—dealing with dishonest partners is a real pain in the neck.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "Save the casual chat for later, kid.",
            explanation: "'I'm with you' and 'a pain in the neck' are accurate, but too casual when a gun is drawn."
          },
          {
            text: "Stop scowling and throwing a tantrum—you clearly have your head in the clouds!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Telling me I'm 'throwing a tantrum' while I hold the gun? You're a dead man!",
            explanation: "Insulting an armed smuggler as 'throwing a tantrum' provokes him immediately."
          }
        ]
      },
      {
        stageDirection: "He holsters the gun and points toward a leaking wooden fishing boat tied to the pier.",
        npcLine: "My main cargo ship broke down. That miserable little trawler is all we've got tonight. Can your crew handle it?",
        options: [
          {
            text: "Smuggling jobs like this are right up our street—we'll do our best and load the crates before we run out of time.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "No excuses. That's what I like to hear.",
            explanation: "'Right up our street', 'do our best', and 'run out of time' show realistic competence."
          },
          {
            text: "We might bite off more than we can chew with that tiny boat, so we'll have to take it slow.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "We don't have time to 'take it slow' before the tide turns!",
            explanation: "Admitting you might 'bite off more than we can chew' raises doubts about your crew."
          },
          {
            text: "That's out of the question—trying to load that boat is a total lost cause!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "A lost cause?! Why did you even come down here?! Deal's off!",
            explanation: "Calling the mission 'a lost cause' and 'out of the question' ends the deal immediately."
          }
        ]
      },
      {
        stageDirection: "Vance reaches inside his oilskin jacket and pulls out a salt-stained harbor map.",
        npcLine: "One last thing. If the harbor patrol flashes their lights at you in the fog, what's the plan?",
        options: [
          {
            text: "We have a solid fallback—we'll act as if we're hauling pickled fish for the market, and they won't bother searching us.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Haha! Clever. The valuables are hidden under Ice Locker 4 at Pier 9. Don't be late.",
            explanation: "'Fallback', 'as if', and 'pickled' create a convincing cover story."
          },
          {
            text: "We'll keep an eye on their boat and go on with our route once they turn away.",
            type: "neutral",
            suspicionDelta: 5,
            points: 200,
            npcReply: "Risky, but it might work. Locker 4, Pier 9. Move.",
            explanation: "'Keep an eye on' and 'go on with' work, though a cover story is safer."
          },
          {
            text: "It doesn't make any sense to hide—I'll show them the evidence and tell them everything!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "'Evidence'?! You're a cop! *Draws his revolver*",
            explanation: "Using the word 'evidence' blows your undercover identity immediately."
          }
        ]
      }
    ]
  },

  // ==========================================
  // B2 START: MISSION 2: THE ART FORGER (Vivian Sterling)
  // ==========================================
  {
    id: "b2start_m2",
    title: "The Crimson Canvas",
    characterName: "Vivian Sterling",
    characterRole: "High-Society Art Forger",
    avatar: "images/npc_vivian.png",
    groups: ["B2 Start"],
    initialSuspicion: 25,
    briefing: "Posing as a wealthy European art collector, infiltrate Vivian Sterling's private gallery and get her to admit the Renaissance painting is a forgery.",
    steps: [
      {
        stageDirection: "Vivian swirls a glass of champagne, studying your tailored suit with a razor-sharp gaze.",
        npcLine: "Private viewings at my gallery are strictly by invitation. How did a stranger like you find out about this piece?",
        options: [
          {
            text: "A mutual friend in Vienna mentioned your charming private gallery, and I couldn't pass up the opportunity.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Ah, Vienna. Very few people appreciate true Old Masters anymore.",
            explanation: "'Charming' and 'opportunity' sound sophisticated and natural for a wealthy collector."
          },
          {
            text: "I came here in secret after hearing a mysterious rumor about your collection.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "My gallery isn't the subject of idle rumors. Who are you really?",
            explanation: "'In secret' and 'mysterious' are accurate, but make your visit sound suspicious."
          },
          {
text: "I walked in while getting a haircut—collecting old paintings is my guilty pleasure!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "While getting a haircut?! Nobody stumbles into a locked penthouse gallery! Security!",
explanation: "Claiming you walked in while 'getting a haircut' destroys your cover."
}
]
},
{
stageDirection: "She pulls back a velvet curtain, revealing a dimly lit oil portrait in a heavy gold frame.",
npcLine: "They say this portrait is extraordinarily valuable. Tell me honestly, what is your impression?",
options: [
{
text: "The lighting is spectacular and the details are truly fascinating, though the dark corner looks a bit mysterious.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Spoken like a true connoisseur. You actually notice the emotional depth.",
explanation: "'Spectacular', 'fascinating', and 'mysterious' flatter her work while hinting at a closer look."
},
{
text: "It's pleasant enough, I suppose, though I'm in two minds between this and another piece.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "If you're 'in two minds', why are you offering half a million?",
explanation: "Saying you're 'in two minds between' pieces makes a supposed buyer look uncommitted."
},
{
text: "Actually, it looks dull and alarming—paying that much would be a total rip-off!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'Dull' and 'a rip-off'?! How dare you insult a masterpiece! Leave at once!",
explanation: "Insulting an artist's work as 'dull' and 'a rip-off' ruins all rapport."
}
]
},
{
stageDirection: "Vivian steps closer, lowering her voice as she inspects your reaction to the price tag.",
npcLine: "Museum experts are a pain in the neck to deal with. Between us, why shouldn't I sell this to another buyer?",
options: [
{
text: "Because I have a head for discretion—I know how to avoid museum auditors at all costs.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Discretion is worth its weight in gold. I like how you think.",
explanation: "'Have a head for' and 'at all costs' address her exact concerns about secrecy."
},
{
text: "Because I promise to sell myself as the rightful owner and never regret the purchase.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Confidence is nice, darling, but I care about keeping the police away.",
explanation: "'Promise', 'sell myself', and 'regret' are fine, though less focused on discretion."
},
{
text: "Because other buyers will drag you to court and make headlines with your fraud!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Make headlines with my fraud?! Who on earth sent you here?!",
explanation: "Mentioning 'make headlines' immediately panics a secretive forger."
}
]
},
{
stageDirection: "She opens a mahogany desk drawer and pulls out a magnifying glass.",
npcLine: "Have a look at the signature in the corner. Does anything seem slightly off to you?",
options: [
{
text: "You rehearsed the master's style brilliantly, yet I can tell a fresh stroke from 16th-century paint.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A sharp eye! Yes, I painted that signature myself three weeks ago.",
explanation: "'Rehearsed' and 'tell ... from' praise her skill while nudging her to confess."
},
{
text: "I'm a bit confused by the date—it doesn't make any sense for that period.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Dates can be tricky in old records—this is an off-the-record sale anyway.",
explanation: "'Confused' and 'it doesn't make any sense' are accurate, though less flattering."
},
{
text: "What an embarrassing turn of events—you're clearly a two-faced liar!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "How dare you insult me in my own home! Get out before I call my guards!",
explanation: "Hostile, insulting language ruins your undercover rapport."
}
]
},
{
stageDirection: "Vivian smiles thinly, realizing you've figured out her secret, and reaches for a silver lighter.",
npcLine: "So you know I painted it. Tell me, collector—what stops me from burning this canvas right now?",
options: [
{
text: "Because it's worth it to keep a masterpiece alive—I'm still ready to fulfill our deal at full price.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "You appreciate true talent. Wire the funds, and the painting is yours.",
explanation: "'It's worth it' and 'fulfill' appeal to her ego and secure the evidence."
},
{
text: "Don't be upset—let's take a break, calm down, and share a drink before you decide.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "I suppose burning art is a waste. Very well, let's finish the sale.",
explanation: "'Upset', 'take a break', and 'share' work, though less persuasive than offering full price."
},
{
text: "Because I'm a detective and I'll make you hand over the evidence!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "A detective?! Sets the corner of the canvas ablaze",
explanation: "Revealing your badge prematurely causes her to destroy the evidence."
}
]
}
]
},
// ==========================================
// B2 START: MISSION 3: THE CROOKED JUDGE (Judge Hawthorne)
// ==========================================
{
id: "b2start_m3",
title: "Chambers of Corruption",
characterName: "Judge Hawthorne",
characterRole: "Corrupt Magistrate",
avatar: "images/npc_hawthorne.png",
groups: ["B2 Start"],
initialSuspicion: 25,
briefing: "Posing as a fixer for the city syndicate, meet Judge Hawthorne in his private chambers after hours to confirm he took a bribe to throw tomorrow's trial.",
steps: [
{
stageDirection: "Judge Hawthorne locks the heavy oak door of his office and adjusts his wire-rimmed glasses.",
npcLine: "Meeting in the courthouse at midnight is reckless. Why couldn't your boss put this off until morning?",
options: [
{
text: "Because the witness's story nearly made headlines tonight—this is urgent, and we couldn't wait.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Yes, those evening newspapers certainly complicated things.",
explanation: "'Nearly', 'made headlines', and 'urgent' explain the midnight visit convincingly."
},
{
text: "My boss was frustrated with his daily routine and wanted to get this over with tonight.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Frustrated with his routine? This is a federal racketeering trial, not office paperwork!",
explanation: "'Routine' sounds too trivial for an urgent criminal matter."
},
{
text: "I'm sorry for bothering you, even though you look completely depressed and miserable!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Calling me 'depressed' and 'miserable'?! Who sent you here?",
explanation: "Insulting a nervous judge puts him immediately on the defensive."
}
]
},
{
stageDirection: "The judge pours himself a glass of scotch, his hand trembling slightly as he eyes the briefcase you're carrying.",
npcLine: "The prosecutor has strong bank evidence. Honestly, I'm frustrated trying to dismiss this without getting a bad press.",
options: [
{
text: "Blame the delay on a technical flaw—argue the detectives failed to follow search rules and throw the case out.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Brilliant. A technicality! Nobody can touch me if I blame police procedure.",
explanation: "'Blame ... on' provides a realistic, face-saving legal loophole."
},
{
text: "Just act as if the bank records don't matter and achieve a quick dismissal.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Are you mad? The higher court would remove me in a week!",
explanation: "'As if' is used well, but ignoring evidence outright is too risky for him."
},
{
text: "You must demand that the jury forgive the defendant—otherwise you're a lost cause!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Demand the jury forgive him?! You sound completely clueless about the law!",
explanation: "Nonsensical legal advice makes him doubt who sent you."
}
]
},
{
stageDirection: "Hawthorne leans across his desk, tapping a silver letter opener against a stack of legal briefs.",
npcLine: "The mayor is trying to force me out of office. If this turn of events goes wrong, I'm ruined.",
options: [
{
text: "Face the hearing calmly tomorrow—once it's done, you'll have enough cash to retire comfortably.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "A quiet retirement on the Riviera does sound rather pleasant after this winter...",
explanation: "'Face' appeals directly to his courage and financial incentive."
},
{
text: "I'm sorry for your trouble, Judge—politicians can be so two-faced these days.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "I don't need someone to console me—I need guarantees!",
explanation: "'Be sorry for' and 'two-faced' are accurate, though too passive."
},
{
text: "That's the way the cookie crumbles—you can't turn back time now!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'That's the way the cookie crumbles'?! Is that a threat?! Get out!",
explanation: "Using a dismissive cliché when he's worried sounds callous and threatening."
}
]
},
{
stageDirection: "He opens your briefcase, checking the bundles of cash inside before looking back up.",
npcLine: "This is only half of your boss's offer. Where is the rest of my salary for this job?",
options: [
{
text: "It's a matter of time—you'll get the second half right after you sign the dismissal tomorrow.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Fair enough. Business is business. You'll have your ruling by noon.",
explanation: "'It's a matter of time' clearly confirms when he will receive the rest."
},
{
text: "Our finances have been up and down lately, so you'll have to deal with this half for now.",
type: "neutral",
suspicionDelta: 25,
points: 150,
npcReply: "Up and down?! Tell your boss I want every single cent we agreed on!",
explanation: "Saying funds are 'up and down' makes the greedy judge furious."
},
{
text: "Paying the full amount seemed like such a rip-off, so don't lose your temper!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "'A rip-off'?! You're wearing a wire, aren't you?! Bailiff!!",
explanation: "Calling a bribe 'such a rip-off' immediately provokes him."
}
]
},
{
stageDirection: "Hawthorne closes the briefcase and pulls out a stamped court document from his drawer.",
npcLine: "Before I sign this dismissal, promise me your people won't leave any evidence behind.",
options: [
{
text: "I promise—we already hid the ledger where nobody will ever find it, so you're completely safe.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Good. Here is the signed order. Now leave before the night watchman makes his rounds.",
explanation: "'Promise' and 'hid' reassure him completely—mission accomplished!"
},
{
text: "Don't worry, we'll take care of the paperwork in secret tomorrow.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "Tomorrow isn't soon enough, but fine—take the paper and go.",
explanation: "'In secret' works, though less reassuring than confirming it's already hidden."
},
{
text: "Actually, I'm going to share the whole story with the prosecutor first thing in the morning!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Share it with the prosecutor?! You ARE a federal agent! Guards!",
explanation: "Saying you will 'share' it with the prosecutor blows your cover."
}
]
}
]
},
// ==========================================
// B2 START: MISSION 4: THE JAZZ CLUB INFORMANT (Miles "Blue" Mercer)
// ==========================================
{
id: "b2start_m4",
title: "Midnight at the Blue Note",
characterName: "Miles 'Blue' Mercer",
characterRole: "Jazz Pianist & Street Informant",
avatar: "images/npc_miles.png",
groups: ["B2 Start"],
initialSuspicion: 20,
briefing: "Meet nervous informant Miles Mercer in a smoky jazz club basement. Calm his paranoia so he hands over the microfilm hidden inside his trumpet case.",
steps: [
{
stageDirection: "Miles stops playing the piano, wipes sweat from his forehead, and glances toward the exit.",
npcLine: "You're late, man. Two guys in dark coats walked in earlier—they looked alarming. I've got a bad hunch about tonight.",
options: [
{
text: "Relax, Miles—I had a look at them at the bar, and they're just regular customers out of the rain.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Whew... alright. My nerves are shot after three days without sleep.",
explanation: "'Had a look at' calms his panic immediately with a simple fact."
},
{
text: "They did seem a bit mysterious, so let's keep out of sight behind the piano.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Mysterious?! You're not helping my blood pressure here, pal!",
explanation: "Agreeing they look 'mysterious' feeds his paranoia."
},
{
text: "Stop being so miserable and confused—it doesn't make any sense to panic!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Miserable?! I'm risking my life here! I'm out of here!",
explanation: "Calling a terrified informant 'miserable' destroys all trust."
}
]
},
{
stageDirection: "He leans over the piano keys, speaking barely above a whisper while the bass player tunes up.",
npcLine: "Ever since the gang realized someone leaked their payroll, my life has been like a roller coaster. They know.",
options: [
{
text: "I'm with you, Miles—hand over the film, and we'll get you into a safe house before we run out of time.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A safe house sounds like paradise right about now.",
explanation: "'I'm with you' and 'run out of time' show empathy and immediate action."
},
{
text: "You have to overcome your fear and face the situation bravely.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Easy for you to say—you're not the one they're hunting!",
explanation: "'Overcome' and 'face' are accurate, but don't offer concrete protection."
},
{
text: "You should get revenge on them instead of hiding like a lost cause!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Get revenge on armed gangsters?! Are you trying to get me killed?",
explanation: "Telling a terrified musician to 'get revenge on' gangsters makes him bolt."
}
]
},
{
stageDirection: "Miles clutches his leather instrument case tightly to his chest.",
npcLine: "Before I give you this microfilm, tell me—did the captain really accept my alibi and drop the old charges?",
options: [
{
text: "Yes, I promise—your cooperation had a huge effect, and your record is wiped clean.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Okay, okay. That's all I needed to hear.",
explanation: "'Promise' and 'an effect' reassure him that his help is valued and rewarded."
},
{
text: "If I'm not mistaken, the captain is still thinking over your offer.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "'If I'm not mistaken'?! I'm risking my life for a maybe?!",
explanation: "'If I'm not mistaken' sounds uncertain and scares an anxious witness."
},
{
text: "That's out of the question—you'll have to face the judge like everyone else!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Out of the question?! Forget the deal, I'm burning the film!",
explanation: "Refusing his deal with 'out of the question' ruins the mission."
}
]
},
{
stageDirection: "A waiter drops a tray of glasses nearby; Miles flinches violently.",
npcLine: "Did you hear that?! What if the gang has come to put up a fight?",
options: [
{
text: "Take it slow—it was just a clumsy waiter dropping dishes. Let's get this handoff over with.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Right... deep breath. Just a waiter. My stomach is in knots.",
explanation: "'Take it slow' and 'get ... over with' calm him down quickly during a false alarm."
},
{
text: "That's the way the cookie crumbles—if they attack, we'll deal with them.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "'That's the way the cookie crumbles'?! You're making me even more nervous!",
explanation: "Using a casual idiom during a scare makes him feel unsafe."
},
{
text: "Stop throwing a tantrum—you're acting like a child at a sleepover!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "A sleepover?! Have you lost your mind?!",
explanation: "Comparing a life-or-death stakeout to a 'sleepover' alienates him completely."
}
]
},
{
stageDirection: "Miles finally opens his trumpet case and reaches inside the velvet lining.",
npcLine: "Here it is. Once you walk out that door, what happens to me?",
options: [
{
text: "You did a good job tonight—slip out the back, and my partner will take you somewhere safe.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Bless you, detective. Take the film and nail those guys.",
explanation: "'Did a good job' rewards his courage and completes the mission cleanly."
},
{
text: "Play it safe, keep out of sight, and call the precinct in an hour.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "Alright, I'll stay hidden. Here's the film.",
explanation: "'Play it safe' and 'keep out of sight' give a usable plan, though less protective."
},
{
text: "It doesn't matter what happens to you—I have the evidence now!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "You two-faced snake! Slams the case shut and bolts",
explanation: "Saying 'it doesn't matter' abandons him and makes him bolt with the film."
}
]
}
]
},
// ==========================================
// B2 START: MISSION 5: THE ROOKIE REPORTER (Clara Bell)
// ==========================================
{
id: "b2start_m5",
title: "Off the Record",
characterName: "Clara Bell",
characterRole: "Investigative Photojournalist",
avatar: "images/npc_clara.png",
groups: ["B2 Start"],
initialSuspicion: 20,
briefing: "Young reporter Clara Bell accidentally photographed the syndicate's getaway driver. Convince her to hand over the negatives before she publishes them and gets targeted.",
steps: [
{
stageDirection: "Clara holds her flashbulb camera defensively, squinting at your trench coat under the streetlamp.",
npcLine: "You're blocking my way to the newspaper office, mister. This photo is going to make headlines—why should I stop?",
options: [
{
text: "Because publishing that photo tonight will put your life in danger—avoid printing it at all costs until we arrest him.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "You think I'm scared of a few threats? Wait... how do you know what's on my film?",
explanation: "'At all costs' delivers a sharp, urgent warning that makes her pause."
},
{
text: "Because I have a hunch you're biting off more than you can chew with this gang.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Biting off more than I can chew?! I'm a professional journalist!",
explanation: "Saying she's 'biting off more than you can chew' insults her professional pride."
},
{
text: "Because your photos are dull and it doesn't matter if you fail!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Touch my camera and I'll scream for the cops! Steps back",
explanation: "Insulting her work as 'dull' immediately turns her hostile."
}
]
},
{
stageDirection: "She clutches the film roll tightly, glancing at the darkened windows across the street.",
npcLine: "My editor wants this story on the front page by 6 AM. How do I know you're actually a detective?",
options: [
{
text: "Use common sense—if I worked for the gang, I wouldn't be trying to persuade you politely in the rain.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Point taken. Mobsters don't usually stand around debating in the rain.",
explanation: "'Common sense' and 'persuade' build trust through calm reasoning."
},
{
text: "Look closely—you'll recognize my badge and realize I'm telling the truth.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Anyone can flash a tin badge in the dark! That proves nothing.",
explanation: "'Recognize' is used fine, but the argument is weaker."
},
{
text: "Stop scowling at me—you're being a real pain in the neck!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "If you're going to be rude, stay away from me!",
explanation: "Calling her 'a pain in the neck' alienates a potential ally."
}
]
},
{
stageDirection: "Clara's expression softens slightly as she realizes the danger, though her journalistic pride still resists.",
npcLine: "I spent three weeks freezing on stakeouts for this shot. Giving it up feels like a terrible lesson in life.",
options: [
{
text: "I'm thoughtful of your hard work, Clara—let us catch him first, and you'll get the exclusive interview. It's worth it.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "An exclusive interview with the arrest team? Now that sounds like a fair offer...",
explanation: "'Thoughtful' and 'it's worth it' respect her effort while offering a smart compromise."
},
{
text: "Don't be upset—another opportunity will turn out for you next week.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Next week?! This is the biggest story of the year!",
explanation: "Telling her not to be 'upset' dismisses her achievement."
},
{
text: "You're just short-sighted and have your head in the clouds—hand it over!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Nobody talks to me like that! I'm printing it tonight!",
explanation: "Insulting her as 'short-sighted' ruins the rapport you just built."
}
]
},
{
stageDirection: "A black car slows down at the end of the block, its headlights illuminating the wet cobblestones.",
npcLine: "Wait a second... that dark sedan has circled the block twice. Did someone witness my camera flash?",
options: [
{
text: "They definitely took notice of the flash—keep out of sight in this doorway before they spot us!",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Good catch! Ducks into the shadowed doorway beside you",
explanation: "'Took notice of' and 'keep out of sight' show quick thinking in a dangerous moment."
},
{
text: "It's a double whammy if they spotted us, though maybe they're just lost.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Lost in the warehouse district at 2 AM? Do I look naive to you?",
explanation: "Dismissing the threat makes her doubt your instincts."
},
{
text: "Let's stand in the street and put up a fight if they stop!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Are you suicidal?! Turns and bolts down the alley",
explanation: "Suggesting a shootout on the sidewalk makes her panic and run."
}
]
},
{
stageDirection: "As the sedan speeds away, Clara exhales and slowly opens the back of her camera.",
npcLine: "Okay, you saved my neck. If I share this film with you now, promise you won't leave me out of the story.",
options: [
{
text: "I promise—once we arrest him at dawn, your name goes right on the front page. You did a good job tonight.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Deal, detective. Hands over the film canister Don't forget that interview!",
explanation: "'Promise' and 'did a good job' seal the alliance and complete the mission."
},
{
text: "We'll have a look at the negatives tonight and let you know how things turn out.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "You better not forget, or I'll write about police secrecy. Here's the film.",
explanation: "'Have a look at' and 'turn out' work, though less reassuring."
},
{
text: "Actually, I regret meeting you—I'm going to hide this film forever!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Over my dead body! Snaps the camera shut and runs",
explanation: "Saying you'll 'hide' her film destroys all trust immediately."
}
]
}
]
},

{
    id: "b2start_m6",
    title: "Whiskers in the Rain",
    characterName: "Slick Whiskers",
    characterRole: "Alleyway Boss & Night Watch",
    avatar: "images/npc_whiskers.png",
    groups: ["B2 Start"],
    initialSuspicion: 20,
    briefing: "Meet Slick Whiskers on the rainy rooftops behind the fish market. He saw who dumped the stolen jewelry box into the canal, but he only trades secrets for respect and sharp wits.",
    steps: [
      {
        stageDirection: "Whiskers adjusts his tiny trilby hat, flicks rainwater off his trench coat, and narrows his golden eyes.",
        npcLine: "You're heavy-footed for a night prowler, human. Why are you snooping around my alley at this hour?",
        options: [
          {
            text: "A jewel thief passed through here nearly an hour ago, and I have a hunch you witnessed where he went.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Purr... sharp instincts. Nothing moves in this alley without these eyes seeing it.",
            explanation: "'Nearly', 'a hunch', and 'witnessed' show sharp detective work and respect his territory."
          },
          {
            text: "I came up here to take a break from my dull routine on the street below.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Nobody climbs a fire escape in a storm just to 'take a break'.",
            explanation: "'Take a break' and 'dull routine' sound unconvincing in pouring rain."
          },
          {
            text: "This alley is such a pain in the neck—I only climbed up here by accident!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'A pain in the neck'?! This is my kingdom, pal! *Hisses and arches back*",
            explanation: "Insulting his alley as 'a pain in the neck' alienates him immediately."
          }
        ]
      },
      {
        stageDirection: "He licks a paw nonchalantly while glancing down at a dumpster behind the seafood restaurant.",
        npcLine: "Maybe I saw a guy in a wet overcoat, and maybe I didn't. What's in it for me if I share my secret?",
        options: [
          {
            text: "Here's my offer—I'll bring you loads of fresh, edible fish from the market before the trucks even unload.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Fresh fish? Now you're speaking my native tongue, detective.",
            explanation: "'Offer', 'loads of', and 'edible' hit the exact right reward for the character."
          },
          {
            text: "If you help me, I'll console you with a warm place to stay at the precinct.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "A police station? Do I look like a house pet to you?!",
            explanation: "'Console' is used awkwardly, and offering a shelter insults a street boss."
          },
          {
            text: "Paying informants is out of the question—don't throw a tantrum over a little fish!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Out of the question? Then solve your own mystery! *Turns tail*",
            explanation: "Refusing to pay with 'out of the question' ends the negotiation immediately."
          }
        ]
      },
      {
        stageDirection: "Whiskers hops onto a wooden shipping crate, leaning closer to whisper.",
        npcLine: "The guy was panicked. He dropped a heavy velvet box, scowled at the lock, and bolted.",
        options: [
          {
            text: "Did anything specific catch your eye about him, or can you tell him from a regular dockworker?",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Oh, I can tell him apart easily—he had a bright red scar on his wrist and a fresh haircut.",
            explanation: "'Catch your eye' and 'tell ... from' prompt him to give concrete visual details."
          },
          {
            text: "I'm confused why he didn't drag the box away with him into the dark.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "He heard sirens and panicked—he wasn't dragging anything.",
            explanation: "'Confused' and 'drag' work, though they miss asking for suspect details."
          },
          {
            text: "That doesn't make any sense—you clearly have your head in the clouds!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Nobody accuses Slick Whiskers of making things up! *Arches back angrily*",
            explanation: "Saying 'it doesn't make any sense' and insulting him ruins trust."
          }
        ]
      },
      {
        stageDirection: "A distant thunderclap rumbles over the harbor; Whiskers flicks an ear toward the canal.",
        npcLine: "Before he fled, he tossed the box of valuables off the bridge. If you put it off, the current will sweep it away.",
        options: [
          {
            text: "It's urgent—we'll send divers down before we run out of time so the evidence isn't lost!",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's what I call sharp police work.",
            explanation: "'Urgent' and 'run out of time' show decisive action and validate his tip."
          },
          {
            text: "We'll have a look at the canal once we finish our morning routine.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "By morning that box will be halfway to the ocean!",
            explanation: "Waiting for a 'morning routine' sounds far too slow."
          },
          {
            text: "It doesn't matter—that's the way the cookie crumbles when things sink!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "It doesn't matter?! Why did you bother climbing up here?!",
            explanation: "Saying 'it doesn't matter' makes you sound completely incompetent."
          }
        ]
      },
      {
        stageDirection: "Whiskers tips his tiny hat with one paw before melting back into the shadows.",
        npcLine: "One last tip, detective: avoid the warehouse on 4th Street at all costs tonight. Big trouble is waiting there.",
        options: [
          {
            text: "I'm with you—I'll play it safe tonight and bring backup to 4th Street at dawn. You did a good job!",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Smart human. Don't forget my fresh fish at dawn!",
            explanation: "'I'm with you', 'play it safe', and 'did a good job' wrap up the scene smoothly."
          },
          {
            text: "Actually, I'm in two minds between checking it alone and waiting for my partner.",
            type: "neutral",
            suspicionDelta: 15,
            points: 200,
            npcReply: "Nine lives wouldn't save you in there alone, pal. Suit yourself.",
            explanation: "'In two minds between' shows hesitation in the face of clear danger."
          },
          {
            text: "Don't be so short-sighted—I'm going to face them alone right now!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Then don't come crying to me when you get burned! *Vanishes into the dark*",
            explanation: "Calling your informant 'short-sighted' alienates him completely."
          }
        ]
      }
    ]
  },

  // ==========================================
  // B2 START: MISSION 7: THE FORENSIC CHEMIST (Dr. Aris Thorne)
  // ==========================================
  {
    id: "b2start_m7",
    title: "The Bitter Vial",
    characterName: "Dr. Aris Thorne",
    characterRole: "Black-Market Chemist",
    avatar: "images/npc_thorne.png",
    groups: ["B2 Start"],
    initialSuspicion: 25,
    briefing: "Posing as a desperate syndicate lieutenant, visit underground chemist Dr. Thorne in his hidden lab to identify the rare toxin used to poison the city's district attorney.",
    steps: [
      {
        stageDirection: "Dr. Thorne adjusts his magnifying loupe, peering through a bubbling glass flask without looking up.",
        npcLine: "My laboratory isn't listed anywhere. How did a stranger like you find out about my work?",
        options: [
          {
            text: "Your reputation in the underworld is legendary—my boss told me in secret where to reach you.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Flattery backed by truth. You've done your homework.",
            explanation: "'In secret' and 'reach' appeal to his pride and explain your visit."
          },
          {
            text: "If I'm not mistaken, your charming assistant mentioned this basement back in the day.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "I work alone! I have never had an assistant. Who sent you?!",
            explanation: "Inventing a fake assistant raises immediate red flags."
          },
          {
            text: "I stumbled in here by accident while looking for a sleepover spot!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "A sleepover?! You're a cop! *Reaches for an acid vial*",
explanation: "Using a silly excuse about a 'sleepover' blows your cover instantly."
}
]
},
{
stageDirection: "Thorne sets down his dropper and points at a locked steel cabinet lined with warning labels.",
npcLine: "The poison you're asking about works in minutes and leaves zero trace. Why do you need it?",
options: [
{
text: "A two-faced traitor inside our crew betrayed the boss, and he wants to get revenge on him quietly.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Ah, internal housecleaning. Discreet and efficient.",
explanation: "'Two-faced' and 'get revenge on' fit the criminal cover story convincingly."
},
{
text: "Actually, we want to keep a bottle as a fallback in case our rivals attack first.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Deadly poison isn't a 'fallback', my friend.",
explanation: "'Actually' and 'fallback' sound too vague for a lethal poison."
},
{
text: "We want to pour it into the city water supply—it's going to be spectacular!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Mass poisoning?! I'm a chemist, not a lunatic! Get out!",
explanation: "Calling mass poisoning 'spectacular' scares off even a black-market dealer."
}
]
},
{
stageDirection: "He pulls a small amber bottle from the shelf, holding it up to the dim desk lamp.",
npcLine: "Making this formula takes loads of skill—one wrong move and the lab explodes. My price is ten thousand.",
options: [
{
text: "Money isn't an issue—it's worth it if you confirm you sold a bottle like this last week.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Last week? Yes, I sold two vials to a gentleman with a silver cane. Why do you ask?",
explanation: "'It's worth it' smoothly nudges him into admitting the recent sale."
},
{
text: "Ten thousand is close to my entire salary, so let's negotiate.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Salary? Mobsters don't earn a 'salary'! Who are you?",
explanation: "Mentioning a 'salary' sounds like a salaried employee or cop, not a gangster."
},
{
text: "That price is such a rip-off—stop being so short-sighted and lower it!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Calling my price 'a rip-off' in my own lab?! This meeting is over!",
explanation: "Calling his fee 'such a rip-off' kills the deal immediately."
}
]
},
{
stageDirection: "Thorne suddenly pauses, squinting suspiciously at your question about last week's sale.",
npcLine: "Hold on... why do you care who bought a bottle from me last week? What's going on?",
options: [
{
text: "Because we found out our traitor bought poison first—we want to know if he came to you.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Fair point. He paid in gold coins, so I didn't ask his name.",
explanation: "Logical criminal explanation that turns suspicion back onto the buyer."
},
{
text: "I'm a bit confused—is there an edible cure if someone drinks it by mistake?",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "An edible cure?! Why would a hitman ask for an antidote?!",
explanation: "Asking for a cure immediately reveals you're trying to save the victim."
},
{
text: "You're under arrest—we have enough evidence to put you away for life!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "A cop?! Reaches for the alarm switch",
explanation: "Revealing your badge prematurely ruins the undercover operation."
}
]
},
{
stageDirection: "Thorne writes down the chemical formula on a slip of paper, keeping one hand near his desk drawer.",
npcLine: "Here is the exact formula. Tell me, how do I know your boss won't try to eliminate me after this?",
options: [
{
text: "Because a chemist of your skill is far too valuable—I promise you're completely safe with us.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Good. Mutual respect is the best insurance. Leave the cash on the table.",
explanation: "'Valuable' and 'promise' reassure him and secure the formula."
},
{
text: "Take it slow—we'll go on with our business partnership next month.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "See that we do. Now take the paper and leave.",
explanation: "'Take it slow' and 'go on with' work, though less reassuring."
},
{
text: "That's the way the cookie crumbles—honestly, I wouldn't blame him if he did!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Try it and I'll blow us both sky-high! Throws smoke flask and escapes",
explanation: "Taunting him ruins the mission right at the finish line."
}
]
}
]
},
// ==========================================
// B2 START: MISSION 8: THE NIGHT TRAIN BLACKMAILER (Countess Orlova)
// ==========================================
{
id: "b2start_m8",
title: "Express to Midnight",
characterName: "Countess Orlova",
characterRole: "Aristocratic Blackmailer",
avatar: "images/npc_orlova.png",
groups: ["B2 Start"],
initialSuspicion: 25,
briefing: "Aboard the overnight sleeper train, confront Countess Orlova in the dining car and recover the stolen diplomatic letters before the train crosses the border.",
steps: [
{
stageDirection: "The Countess sips tea from fine porcelain as the train rattles through the dark countryside.",
npcLine: "This dining car is reserved for first-class guests only. What brings a detective into my carriage?",
options: [
{
text: "If I'm not mistaken, you already recognize me from the station—let's discuss those stolen letters.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Direct and perceptive. Very well, sit down before my tea gets cold.",
explanation: "'If I'm not mistaken' and 'recognize' establish immediate confidence."
},
{
text: "The second-class car was a bit awkward, so I decided to move up here.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "A detective doesn't switch carriages just because of an 'awkward' seat, monsieur.",
explanation: "'Awkward' sounds unconvincing for an official confrontation."
},
{
text: "I came to admire your charming dress—even though you look quite depressed!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "How terribly rude! Steward, remove this man at once!",
explanation: "Calling her 'depressed' gets you thrown out immediately."
}
]
},
{
stageDirection: "She opens a silver cigarette case, tapping a cigarette lightly on the tablecloth.",
npcLine: "Those secret letters could ruin three powerful ministers. Why shouldn't I sell them to the highest bidder?",
options: [
{
text: "Because blackmailing cabinet ministers is a short-sighted move that will ruin your life.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A dramatic warning, yet... not entirely untrue.",
explanation: "'Short-sighted' delivers a calm, persuasive warning about the consequences."
},
{
text: "Because stealing letters isn't pleasant, and you'll regret it later.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Spare me the moral lecture, detective. Laws are for little people.",
explanation: "Calling blackmail 'not pleasant' sounds far too mild."
},
{
text: "Because I demand that you confess right now or I'll lose my temper!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Lose your temper in front of a Countess? You're pathetic!",
explanation: "Threatening to 'lose my temper' makes you look weak and unprofessional."
}
]
},
{
stageDirection: "The train whistle shrieks in the distance; Orlova glances out at the dark pine trees flashing past.",
npcLine: "Suppose I give you the letters. How do I know the police won't arrest me at the border?",
options: [
{
text: "I promise—our main goal is avoiding a scandal that makes headlines, so you're free to go.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Quiet discretion. That is an offer an aristocrat can accept.",
explanation: "'Promise' and 'makes headlines' clarify the deal and reassure her."
},
{
text: "We'll have to have a look at the letters first before we decide.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I am not putting my freedom in the hands of a maybe!",
explanation: "Leaving her freedom uncertain makes her unwilling to cooperate."
},
{
text: "Going free is out of the question—you're going to get a terrible bad press!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Then I shall burn the letters in the stove right now! Stands up",
explanation: "Saying freedom is 'out of the question' ruins any chance of recovering the letters."
}
]
},
{
stageDirection: "She reaches into her fur muff, her fingers brushing against a wax-sealed envelope.",
npcLine: "One detail still puzzles me. How did you discover I was on this exact night train?",
options: [
{
text: "Your forged passport nearly fooled the clerk, until a sharp witness noticed your new haircut.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "A careless detail I overlooked. How annoying.",
explanation: "'Nearly', 'witness', and 'haircut' explain your deduction logically."
},
{
text: "Actually, I spotted you by accident while looking for another alibi.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "I never travel where detectives can spot me 'by accident'.",
explanation: "Claiming you found her 'by accident' lowers your credibility."
},
{
text: "Your plan failed because you're a lost cause who couldn't even hide properly!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "How dare you call me a 'lost cause'! Guards!",
explanation: "Insulting her as 'a lost cause' causes an immediate scene."
}
]
},
{
stageDirection: "As the train slows down approaching the border station, Orlova places the sealed envelope on the table.",
npcLine: "You win this round, detective. Take the letters—and keep your promise to forget my name.",
options: [
{
text: "Agreed. Slip off the carriage instead of walking through the main terminal, and we never met.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Farewell, detective. Slips into the corridor mist as the train halts",
explanation: "'Instead of' gives a smart exit tip and completes the mission."
},
{
text: "Go on with your journey safely—I won't mention you in my report.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "See that you keep your word. Leaves the envelope and exits",
explanation: "'Go on with' works well, though less tactical."
},
{
text: "Actually, I'm going to make you come with me—you're under arrest!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Tosses the envelope out the open window into the river Good luck swimming for them!",
explanation: "Breaking the truce at the last second makes her destroy the evidence."
}
]
}
]
},
// ==========================================
// B2 START: MISSION 9: THE UNDERGROUND CASINO BOSS (Bella Fontaine)
// ==========================================
{
id: "b2start_m9",
title: "High Stakes at the Mirage",
characterName: "Bella Fontaine",
characterRole: "Underground Casino Owner",
avatar: "images/npc_bella.png",
groups: ["B2 Start"],
initialSuspicion: 20,
briefing: "Go undercover as a high-rolling gambler at Madame Bella's illegal roulette club to find out which city councilman is paying off massive gambling debts with stolen city funds.",
steps: [
{
stageDirection: "Bella leans over the green velvet roulette table, watching you stack a tower of ivory chips.",
npcLine: "You've been winning every spin for an hour, stranger. Are you just lucky, or are you cheating in my club?",
options: [
{
text: "No tricks, Bella—winning at roulette has just been my guilty pleasure tonight.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Haha! A gambler who enjoys his streak. Have a drink on the house.",
explanation: "'Guilty pleasure' sounds charming and completely natural for a confident high roller."
},
{
text: "I'm a patient player, even though dull card games usually don't interest me.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "If my tables are 'dull', you can take your money elsewhere.",
explanation: "Calling her casino 'dull' offends the owner."
},
{
text: "Your old roulette wheel is a pain in the neck—it's clearly broken!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "My tables are imported from Monte Carlo! Boys, throw him in the alley!",
explanation: "Insulting her equipment triggers immediate hostility."
}
]
},
{
stageDirection: "She signals the bartender for two glasses of bourbon and lowers her voice over the jazz music.",
npcLine: "Big spenders usually want something more than chips. What's your real reason for visiting tonight?",
options: [
{
text: "I'm looking to make friends at City Hall, and I heard one of your VIP guests is in serious debt.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "You have sharp ears. Yes, a certain councilman owes me a small fortune.",
explanation: "Clever criminal pretext that gets her talking about the indebted politician."
},
{
text: "I wanted to sell myself to some wealthy investors who hang out here.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I run a gambling club, darling, not a business exchange.",
explanation: "'Sell myself' is used fine, but doesn't steer her toward the target."
},
{
text: "I'm a detective gathering evidence on who stole city money!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "A detective?! Presses the hidden alarm button under the bar",
explanation: "Blurting out 'evidence' and your real job blows your cover immediately."
}
]
},
{
stageDirection: "Bella glances toward a shadowed VIP booth in the corner where a nervous man in a tuxedo is sweating.",
npcLine: "That councilman keeps losing, and he promised to pay me tomorrow. Should I trust his word?",
options: [
{
text: "Use common sense—unless you hold onto some valuables tonight, he'll disappear by morning.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Exactly what I thought. He already gave me a briefcase of city bonds as security.",
explanation: "'Common sense' and 'valuables' prompt her to reveal where the stolen bonds are."
},
{
text: "If I'm not mistaken, politicians usually pay their debts on time.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Politicians never pay on time, darling.",
explanation: "Sounding naive makes her dismiss your advice."
},
{
text: "You should forgive his debt and console him—stop being so mean!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Forgive fifty thousand dollars?! Are you out of your mind?!",
explanation: "Telling a ruthless casino boss to 'forgive' a debt makes zero sense."
}
]
},
{
stageDirection: "Suddenly, a loud argument erupts near the entrance as two drunk patrons start shouting.",
npcLine: "Look at that alarming mess by the door! Excuse me while my guards deal with those troublemakers.",
options: [
{
text: "Take it slow—I'll stay right here and keep out of sight until things quiet down.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Stay put, I'll be right back. Walks toward the entrance, leaving her office door unlocked",
explanation: "'Take it slow' and 'keep out of sight' keep you low-profile and give you access to her office."
},
{
text: "Let me help you—I'm ready to put up a fight if they get violent!",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I pay big guys to handle fights, darling. Sit down.",
explanation: "'Put up a fight' draws unwanted attention when you want to stay unnoticed."
},
{
text: "This is a double whammy—I'm going to drag my chips out the back door right now!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Running out with my chips? Stop him at the door!",
explanation: "Panicking and running makes you look guilty immediately."
}
]
},
{
stageDirection: "Bella returns two minutes later, straightening her bracelet, right after you've photographed the stolen bonds in her office.",
npcLine: "Sorry about the noise. Now, where were we? Are you ready to cash out your chips?",
options: [
{
text: "Actually, hold onto my winnings for tomorrow—playing here is definitely worth it.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "A classy high roller. You're welcome at the Mirage anytime.",
explanation: "'Actually' and 'worth it' give a smooth, natural exit with the evidence secured."
},
{
text: "It doesn't matter—I'm tired, so I'm going home to get some sleep.",
type: "neutral",
suspicionDelta: 15,
points: 200,
npcReply: "Suit yourself. See you around, stranger.",
explanation: "'It doesn't matter' works, though leaving chips behind is more convincing."
},
{
text: "I'm calling the police to make headlines with what I just found in your office!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "In my office?! Boys, lock the doors and grab him!",
explanation: "Announcing your discovery before leaving gets you trapped."
}
]
}
]
},
// ==========================================
// B2 START: MISSION 10: THE MOLE AT HEADQUARTERS (Inspector Sterling)
// ==========================================
{
id: "b2start_m10",
title: "Shadow in the Precinct",
characterName: "Inspector Sterling",
characterRole: "Internal Affairs Suspect",
avatar: "images/npc_sterling.png",
groups: ["B2 Start"],
initialSuspicion: 30,
briefing: "The toughest mission yet: you suspect senior Inspector Sterling is the mole leaking raid schedules to the mob. Corner him in the empty precinct archive without tipping him off too early.",
steps: [
{
stageDirection: "Sterling stands by the metal filing cabinets late at night, holding a folder marked 'CONFIDENTIAL'.",
npcLine: "The archive closed at eight, detective. What are you doing down here after hours?",
options: [
{
text: "Just checking some old witness statements—I didn't expect to encounter anyone else at midnight.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Working late on cold cases? Dedication is rare these days.",
explanation: "'Witness' and 'encounter' provide a realistic, casual excuse for being in the archive."
},
{
text: "I couldn't sleep, so instead of staying home, I came down to read old files.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Reading old files at midnight? That's an unusual hobby.",
explanation: "'Instead of' is used fine, though the excuse sounds slightly odd."
},
{
text: "I'm looking for the two-faced traitor who ruined our raid—don't try to hide!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Are you accusing a senior inspector in the dark, rookie? Watch your step!",
explanation: "Direct accusation without proof puts him immediately on the defensive."
}
]
},
{
stageDirection: "Sterling casually slips the confidential folder behind a pile of old traffic reports.",
npcLine: "Speaking of leaks, the chief is upset that tonight's raid failed. Why do you think the gang escaped?",
options: [
{
text: "It turned out they left ten minutes after the warrant was signed—someone inside tipped them off.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Hmm... only four people in the building knew about that warrant.",
explanation: "'Turned out' subtly narrows down the suspect pool without naming him."
},
{
text: "I'm a bit confused—maybe they had a fake alibi or escaped by accident.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Big gangs don't escape 'by accident', detective.",
explanation: "'Confused' and 'alibi' work, though acting naive doesn't press him."
},
{
text: "That's the way the cookie crumbles—we'll never catch them now!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "What kind of defeatist attitude is that, detective?!",
explanation: "Sounding careless and defeated makes him suspicious of your motives."
}
]
},
{
stageDirection: "Sterling eyes your badge, then glances at the landline telephone on the archive desk.",
npcLine: "You're very observant for a junior officer. Be careful—digging into internal leaks can get you into serious trouble.",
options: [
{
text: "I appreciate the warning, sir, though I won't back down when the department's reputation is at stake.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Stubborn, aren't you? Just remember whose side you're on.",
explanation: "Shows quiet courage while keeping the conversation professional."
},
{
text: "I'm with you, Inspector—I'm only doing my best to follow the rules.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Rules won't save you from politics, kid.",
explanation: "'I'm with you' and 'doing my best' are safe, slightly rigid."
},
{
text: "Stop throwing a tantrum, Sterling—I know you're guilty!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "That's it—you're suspended for disrespect! Hand over your badge!",
explanation: "Insulting a senior officer gets you suspended on the spot."
}
]
},
{
stageDirection: "You notice fresh green ink on Sterling's fingers—the exact same ink used to stamp the leaked raid map.",
npcLine: "Why are you staring at my hands, detective? Did something catch your eye?",
options: [
{
text: "Nothing important, sir—I just noticed the ink and realized I need to refill my own pen.",
type: "ideal",
suspicionDelta: -15,
points: 500,
npcReply: "Yes, these old office pens always leak. Now lock up when you're done.",
explanation: "Playing cool deflects his suspicion while locking in the physical clue."
},
{
text: "If I'm not mistaken, that green ink matches the stamp on the leaked raid map!",
type: "neutral",
suspicionDelta: 25,
points: 150,
npcReply: "Quickly hides hands in pockets I was fixing a broken pen! Mind your own business!",
explanation: "Pointing out the clue directly alerts him so he starts covering his tracks."
},
{
text: "Aha! That's the evidence I needed to get revenge on you!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Draws his service revolver Step away from the door, detective!",
explanation: "Overly dramatic confrontation triggers a standoff before backup arrives."
}
]
},
{
stageDirection: "Sterling walks toward the archive exit, pausing with his hand on the heavy steel door.",
npcLine: "One last piece of advice: avoid the chief's office at all costs tomorrow morning. He hates wild theories.",
options: [
{
text: "Understood, Inspector. Have a quiet night—I'll wrap up here and leave shortly.",
type: "ideal",
suspicionDelta: -10,
points: 550,
npcReply: "Goodnight, detective. Exits the archive, unaware you already grabbed the hidden folder",
explanation: "Calm, disciplined closing lets him walk out while you secure the evidence!"
},
{
text: "Actually, I think it's necessary to share my findings with him first thing at dawn.",
type: "neutral",
suspicionDelta: 20,
points: 200,
npcReply: "Then you're making a grave mistake. Slams the door and hurries away",
explanation: "Warning him gives him a head start to flee, though you still have the folder."
},
{
text: "It's a matter of time before you're behind bars, Sterling!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Pulls the fire alarm to create chaos and escapes with the folder",
explanation: "Taunting him lets him grab the folder and escape in the confusion."
}
]
}
]
},


// ==========================================
  // B1 MON FRI: MISSION 1: THE DOCKSIDE SMUGGLER (Captain Vance)
  // ==========================================
  {
    id: "b1_m1",
    title: "Pier 9 Midnight Cargo",
    characterName: "Captain Vance",
    characterRole: "Harbor Smuggler",
    avatar: "images/npc_vance.png",
    groups: ["B1 Mon Fri"],
    initialSuspicion: 20,
    briefing: "You are posing as a crooked customs broker at the foggy harbor. Convince Captain Vance to reveal where the stolen gold bullion is hidden before his ship sails.",
    steps: [
      {
        stageDirection: "Vance leans against a wooden crate, shielding his cigarette from the harbor wind, and eyes your clean shoes.",
        npcLine: "You don't look like the usual dockyard workers I deal with. Who sent you down here?",
        options: [
          {
            text: "I'm confident you recognize my name—I'm the broker who helped your boss clear three shipments last month.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Fair enough. Only an insider knows about those midnight deliveries.",
            explanation: "'Confident' and 'recognize' project calm certainty and prove insider knowledge."
          },
          {
            text: "Did your boss mention that a punctual and reliable helper was coming tonight?",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "He didn't mention anyone, pal. Show me some real proof.",
            explanation: "'Mention', 'punctual', and 'reliable' are good B1 words, though asking him directly raises doubt."
          },
          {
            text: "Don't be so suspicious and accusing—I'm not a liar!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Nobody calls me 'accusing' on my own pier. Are you a cop?",
            explanation: "Sounding defensive with 'suspicious', 'accusing', and 'liar' makes you look guilty."
          }
        ]
      },
      {
        stageDirection: "The captain glances nervously at a patrol boat's searchlight sweeping across the dark water.",
        npcLine: "The coast guard has been patrolling this pier all evening. How did you slip past them?",
        options: [
          {
            text: "I noticed a patrol car near the gate, so I stayed in the dark shadows and avoided the main road.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Smart move. Being careful keeps you out of jail on these docks.",
            explanation: "'Noticed' and 'avoided' explain a smart, low-profile arrival."
          },
          {
            text: "I pretended to be a lost fisherman until the guards walked away.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "A fisherman in clean leather shoes? That sounds pretty weak.",
            explanation: "'Pretended' is used correctly, but the disguise doesn't match your appearance."
          },
          {
            text: "I was almost invisible, and I laughed at how silly the guards looked!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Laughed at' armed coast guard officers?! You're talking nonsense!",
            explanation: "Bragging that you were 'invisible' and 'laughed at' guards sounds completely unrealistic."
          }
        ]
      },
      {
        stageDirection: "Vance pulls a rusty revolver from his coat and spins the cylinder slowly.",
        npcLine: "My last buyer told a lie and tried to cheat me. Why should I trust that you are honest?",
        options: [
          {
            text: "I know what you mean, Captain—cheating a loyal partner is a terrible mistake when we can earn much more together.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's logic I respect. Put your hands where I can see them anyway.",
            explanation: "'I know what you mean' and 'loyal' build rapport and show practical business sense."
          },
          {
            text: "I promise I won't hurt your business—I'm very grateful for this chance.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "Save the polite speeches for later, kid.",
            explanation: "'Promise', 'hurt', and 'grateful' are fine, though too soft for a tough criminal."
          },
          {
            text: "Don't lose your temper and act so aggressive—I'm disappointed in your attitude!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Disappointed in me while I hold the gun?! You're a dead man!",
            explanation: "Telling an armed smuggler you're 'disappointed in' him provokes him immediately."
          }
        ]
      },
      {
        stageDirection: "He holsters the gun and points toward a leaking wooden fishing boat tied to the pier.",
        npcLine: "My main cargo ship broke down. That old boat is all we have tonight. Can your crew handle it?",
        options: [
          {
            text: "We are flexible and hard-working—if we organize the boxes properly, we'll have enough room for everything.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "No excuses. That's what I like to hear.",
            explanation: "'Flexible', 'hard-working', and 'enough' show realistic competence."
          },
          {
            text: "It depends on how heavy the crates are—we might need a thick rope to drag them aboard.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Don't sound so uncertain—either you can load it or you can't!",
            explanation: "'It depends on', 'rope', and 'drag' are accurate, but sound hesitant."
          },
          {
            text: "I refuse to take part in loading that miserable boat—it's urgent that we get a bigger ship!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Refuse?! The tide turns in an hour! Deal's off!",
            explanation: "Saying 'I refuse to take part in' ends the mission immediately."
          }
        ]
      },
      {
        stageDirection: "Vance reaches inside his oilskin jacket and pulls out a salt-stained harbor map.",
        npcLine: "One last thing. If the harbor patrol flashes their lights at you in the fog, what's the plan?",
        options: [
          {
            text: "We'll stay calm and pretend we're just night fishermen—they won't waste time searching us.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Haha! Clever. The gold is hidden under Ice Locker 4 at Pier 9. Don't forget!",
            explanation: "'Calm' and 'pretend' create a believable cover story and complete the mission."
          },
          {
            text: "We'll whisper to the crew to turn off the lights and disappear into the fog.",
            type: "neutral",
            suspicionDelta: 5,
            points: 200,
            npcReply: "Risky, but it might work. Locker 4, Pier 9. Move.",
            explanation: "'Whisper' and 'disappear' work, though turning off lights can look suspicious."
          },
          {
            text: "We'll get rid of the gold by throwing it in the water so we don't end up in jail!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Throw my gold in the water?! You're a cop! *Draws his revolver*",
            explanation: "Saying you will 'get rid of' the loot instantly blows your cover."
          }
        ]
      }
    ]
  },

  // ==========================================
  // B1 MON FRI: MISSION 2: THE ART FORGER (Vivian Sterling)
  // ==========================================
  {
    id: "b1_m2",
    title: "The Crimson Canvas",
    characterName: "Vivian Sterling",
    characterRole: "High-Society Art Forger",
    avatar: "images/npc_vivian.png",
    groups: ["B1 Mon Fri"],
    initialSuspicion: 25,
    briefing: "Posing as a wealthy European art collector, infiltrate Vivian Sterling's private gallery and get her to admit the Renaissance painting is a forgery.",
    steps: [
      {
        stageDirection: "Vivian swirls a glass of champagne, studying your tailored suit with a razor-sharp gaze.",
        npcLine: "Private viewings at my gallery are strictly by invitation. How did a stranger like you find this place?",
        options: [
          {
            text: "A friend in Vienna told me about your gallery, and I've been looking forward to seeing this painting for weeks.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Ah, Vienna. Very few people appreciate true Old Masters anymore.",
            explanation: "'Looking forward to' sounds enthusiastic, polite, and fitting for a collector."
          },
          {
            text: "I came here for the first time after a friend decided to give me your address as a present.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Give my private address as a present? That sounds rather careless.",
            explanation: "'For the first time' and 'give ... as a present' are used fine, but sound slightly odd for a secret address."
          },
          {
            text: "I followed a noisy crowd from the street because I felt lonely tonight!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
npcReply: "A crowd?! Nobody wanders into a locked penthouse gallery off the street. Security!",
explanation: "Mentioning a 'crowd' and feeling 'lonely' ruins your cover as a serious buyer."
}
]
},
{
stageDirection: "She pulls back a velvet curtain, revealing a dimly lit oil portrait in a heavy gold frame.",
npcLine: "They say this portrait was painted in 1540. Tell me honestly, what do you think of it?",
options: [
{
text: "The colors are spectacular and the expression is really moving, though the dark corner makes me a bit confused.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Spoken like a true connoisseur. You actually notice the emotional depth.",
explanation: "'Spectacular', 'moving', and 'confused' flatter her work while hinting at a closer look."
},
{
text: "I really admire the frame, and I'm delighted with how bright the gold looks.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "You admire the frame more than the painting? Are you a real collector?",
explanation: "'Admire' and 'delighted with' are accurate, but praising only the frame sounds amateurish."
},
{
text: "Honestly, it looks boring and I feel embarrassed about even looking at it!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'Boring'?! How dare you insult a masterpiece in my gallery! Leave at once!",
explanation: "Calling her painting 'boring' destroys all rapport immediately."
}
]
},
{
stageDirection: "Vivian steps closer, lowering her voice as she inspects your reaction to the price tag.",
npcLine: "Museum experts are so arrogant and hard to please. Between us, why shouldn't I sell this to another buyer?",
options: [
{
text: "Because I'm organized and discreet—I know how to avoid museum experts and keep secrets.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Discretion is worth its weight in gold. I like how you think.",
explanation: "'Organized' and 'avoid' address her exact concerns about secrecy."
},
{
text: "Because other buyers might envy your talent and feel jealous of your collection.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Jealousy doesn't bother me, darling—police investigations do.",
explanation: "'Envy' and 'jealous' fit well, though less persuasive than guaranteeing discretion."
},
{
text: "Because other buyers are cruel and sarcastic, and they'll be cross with you!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "'Cross with me'?! What kind of childish talk is that? Who sent you?",
explanation: "Using 'cross with' sounds too mild and unnatural for high-stakes art crime."
}
]
},
{
stageDirection: "She opens a mahogany desk drawer and pulls out a magnifying glass.",
npcLine: "Look closely at the signature in the corner. Does anything seem strange to you?",
options: [
{
text: "I couldn't believe my eyes at first—the brushwork is brilliant, yet the signature is painted the wrong way around!",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A sharp eye! Yes, I painted that signature myself three weeks ago.",
explanation: "'Couldn't believe my eyes' and 'the wrong way around' flatter her while nudging her to confess."
},
{
text: "I'm a bit confused by the letters—what does that strange mark mean?",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Old signatures are tricky—this is an off-the-record sale anyway.",
explanation: "'Confused by' and 'What does ... mean?' are accurate, though less flattering."
},
{
text: "You should be ashamed of yourself—this fake picture is terrible!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "How dare you lecture me in my own home! Guards, throw him out!",
explanation: "Telling her to be 'ashamed of' herself ruins your undercover rapport."
}
]
},
{
stageDirection: "Vivian smiles thinly, realizing you've figured out her secret, and reaches for a silver lighter.",
npcLine: "So you know I created it myself. Tell me, collector—what stops me from burning this canvas right now?",
options: [
{
text: "You should be proud of your skill—don't destroy a great painting when I'm still ready to buy it.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "You appreciate true talent. Wire the funds, and the painting is yours.",
explanation: "'Proud of' appeals to her artistic ego and secures the confession."
},
{
text: "Please don't strike a match—let's stay calm and make the right move together.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "I suppose burning art is a waste. Very well, let's finish the sale.",
explanation: "'Strike a match', 'calm', and 'make the right move' work well, though less flattering."
},
{
text: "That's it—you're going straight to jail, so don't change your mind!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Jail?! You're a detective! Sets the corner of the canvas ablaze",
explanation: "Threatening her with 'jail' causes her to destroy the evidence immediately."
}
]
}
]
},
// ==========================================
// B1 MON FRI: MISSION 3: THE CROOKED JUDGE (Judge Hawthorne)
// ==========================================
{
id: "b1_m3",
title: "Chambers of Corruption",
characterName: "Judge Hawthorne",
characterRole: "Corrupt Magistrate",
avatar: "images/npc_hawthorne.png",
groups: ["B1 Mon Fri"],
initialSuspicion: 25,
briefing: "Posing as a fixer for the city syndicate, meet Judge Hawthorne in his private chambers after hours to confirm he took a bribe to throw tomorrow's trial.",
steps: [
{
stageDirection: "Judge Hawthorne locks the heavy oak door of his office and adjusts his wire-rimmed glasses.",
npcLine: "Meeting in the courthouse at midnight is dangerous. Why couldn't your boss wait until morning?",
options: [
{
text: "Because we got urgent news tonight—the witness changed his mind and wants to speak to the press.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Yes, a leak to the newspapers would certainly ruin tomorrow's hearing.",
explanation: "'Urgent' and 'changed his mind' explain the midnight visit convincingly."
},
{
text: "My boss was anxious about tomorrow and couldn't fall asleep tonight.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Your boss couldn't sleep? That's no reason to break into my office!",
explanation: "'Anxious' and 'fall asleep' sound too weak to justify a midnight break-in."
},
{
text: "Don't be so sensitive and miserable—I just came to show off our money!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "'Show off'?! Who sent an amateur like you into my chambers?!",
explanation: "Saying you came to 'show off' destroys your credibility immediately."
}
]
},
{
stageDirection: "The judge pours himself a glass of scotch, his hand trembling slightly as he eyes the briefcase you're carrying.",
npcLine: "The prosecutor has strong bank records. I'm worried about how I can throw out the case without looking guilty.",
options: [
{
text: "Say the police made a mistake with the search papers—that way you look fair and follow the rules.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Brilliant. A paperwork mistake! Nobody can blame me if I follow the rules.",
explanation: "Offering a clean, face-saving excuse calms his fear of exposure."
},
{
text: "I know what you mean, Judge, so just pretend the bank records aren't enough.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Are you mad? The higher court would remove me in a week!",
explanation: "'I know what you mean' and 'enough' fit, but ignoring evidence outright is too risky."
},
{
text: "Stop being so pessimistic—just laugh at the prosecutor and send him away!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Laugh at the prosecutor in court? You sound completely clueless!",
explanation: "Advising a judge to 'laugh at' the prosecutor makes zero sense."
}
]
},
{
stageDirection: "Hawthorne leans across his desk, tapping a silver letter opener against a stack of legal briefs.",
npcLine: "The mayor is bitter toward me and wants me out of office. If this goes wrong, I'm finished.",
options: [
{
text: "Once you make the right move tomorrow, you'll have enough cash to retire abroad and never worry again.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "A quiet retirement on the coast does sound tempting after this winter...",
explanation: "'Make the right move' appeals directly to his financial security."
},
{
text: "I feel sympathetic toward you, Judge—politicians are never loyal these days.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "I don't need sympathy—I need guarantees!",
explanation: "'Sympathetic' and 'loyal' are good B1 words, though too passive here."
},
{
text: "You're just nostalgic and bitter—you deserve it if they get revenge on you!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Is that a threat?! Get out of my chambers before I call the bailiff!",
explanation: "Saying he deserves 'revenge' turns him completely against you."
}
]
},
{
stageDirection: "He opens your briefcase, checking the bundles of cash inside before looking back up.",
npcLine: "This is only half of what you promised. Where is the rest of my payment?",
options: [
{
text: "I promise you'll get the second half at the same time you sign the dismissal order tomorrow.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Fair enough. Business is business. You'll have your ruling by noon.",
explanation: "'Promise' and 'at the same time' clearly confirm when he gets the rest."
},
{
text: "It depends on how smoothly tomorrow goes—for now, you have to be patient.",
type: "neutral",
suspicionDelta: 25,
points: 150,
npcReply: "Patient?! Tell your boss I want every single dollar we agreed on!",
explanation: "'It depends on' and 'patient' make the greedy judge furious."
},
{
text: "Don't lose your temper—I forgot to bring the rest because I wasn't organized!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Forgot my money?! You're wearing a wire, aren't you?! Bailiff!!",
explanation: "Claiming you 'forgot' half a bribe immediately blows your cover."
}
]
},
{
stageDirection: "Hawthorne closes the briefcase and pulls out a stamped court document from his drawer.",
npcLine: "Before I sign this dismissal, assure me your people will get rid of any records linking me to your boss.",
options: [
{
text: "We already burned the ledger—nobody will ever find a single paper with your name.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Good. Here is the signed order. Now leave before the night guard makes his rounds.",
explanation: "Confirming the evidence is gone reassures him—mission accomplished!"
},
{
text: "Don't worry, we are very thoughtful and reliable with secret files.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "You better be. Take the paper and get out.",
explanation: "'Thoughtful' and 'reliable' work, though less concrete."
},
{
text: "Actually, I'm going to show the ledger to the police so you end up in jail!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Show it to the police?! You ARE a detective! Guards!",
explanation: "Saying you'll send him to 'jail' blows your cover instantly."
}
]
}
]
},
// ==========================================
// B1 MON FRI: MISSION 4: THE JAZZ CLUB INFORMANT (Miles "Blue" Mercer)
// ==========================================
{
id: "b1_m4",
title: "Midnight at the Blue Note",
characterName: "Miles 'Blue' Mercer",
characterRole: "Jazz Pianist & Street Informant",
avatar: "images/npc_miles.png",
groups: ["B1 Mon Fri"],
initialSuspicion: 20,
briefing: "Meet nervous informant Miles Mercer in a smoky jazz club basement. Calm his paranoia so he hands over the microfilm hidden inside his trumpet case.",
steps: [
{
stageDirection: "Miles stops playing the piano, wipes sweat from his forehead, and glances toward the exit.",
npcLine: "You're late, man. Two guys in dark coats walked in earlier—I'm terrified of them!",
options: [
{
text: "Stay calm, Miles—I noticed them at the bar, and they're just tired travelers getting out of the rain.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Whew... alright. My nerves are shot after three days without sleep.",
explanation: "'Calm' and 'noticed' soothe his panic immediately."
},
{
text: "They look a bit suspicious, so let's whisper while we talk.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Suspicious?! You're not helping my blood pressure here, pal!",
explanation: "Agreeing they look 'suspicious' only increases his fear."
},
{
text: "Stop acting so frightened of everything—you look like a miserable coward!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "A coward?! I'm risking my life here! I'm out of here!",
explanation: "Insulting a scared informant destroys his trust in you."
}
]
},
{
stageDirection: "He leans over the piano keys, speaking barely above a whisper while the bass player tunes up.",
npcLine: "After the gang realized someone leaked their ledger, I've felt completely lonely and hunted. They know.",
options: [
{
text: "I know what you mean, Miles—hand over the film, and we'll keep you safe from them tonight.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A safe place to hide sounds like heaven right about now.",
explanation: "'I know what you mean' shows empathy and reassures him."
},
{
text: "Don't be upset about your old friends—they were cruel people anyway.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "They're still dangerous, whether they're cruel or not!",
explanation: "'Upset about' and 'cruel' are accurate, but don't offer immediate safety."
},
{
text: "You should gather a crowd and get revenge on the whole gang!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Gather a crowd against armed gangsters?! Are you trying to get me killed?",
explanation: "Suggesting he 'get revenge on' gangsters makes him bolt immediately."
}
]
},
{
stageDirection: "Miles clutches his leather instrument case tightly to his chest.",
npcLine: "Before I give you this microfilm, tell me—did the captain really agree to keep me out of jail?",
options: [
{
text: "Yes—I'm confident the captain will keep his promise once we see the film.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Okay, okay. That's all I needed to hear.",
explanation: "'Confident' and 'promise' give him the exact assurance he needs."
},
{
text: "I'm optimistic he will, though it depends on what is on the film.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "'Optimistic'?! 'Depends'?! I'm risking my life for 'depends'?!",
explanation: "'Optimistic' and 'it depends on' sound too uncertain for an anxious witness."
},
{
text: "You should be ashamed of your crimes—you belong in jail!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Belong in jail?! Forget the deal, I'm burning the film!",
explanation: "Telling him he should be 'ashamed of' himself ruins the deal instantly."
}
]
},
{
stageDirection: "A waiter drops a tray of glasses nearby; Miles flinches violently.",
npcLine: "What was that crash?! Did someone just come down the stairs?",
options: [
{
text: "Take a deep breath—it was just a waiter dropping dishes. Don't let it scare you.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Right... deep breath. Just dishes. My stomach is in knots.",
explanation: "Calm, clear reassurance settles him down quickly."
},
{
text: "I'm shocked at how loud that was, but let's stay patient and wait.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "'Shocked'?! You're making me even more nervous!",
explanation: "Saying you're 'shocked at' the noise increases his panic."
},
{
text: "Stop being so sensitive—you're making me cross with your whining!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Cross with me?! Have you lost your mind?!",
explanation: "Saying you're 'cross with' him alienates him completely."
}
]
},
{
stageDirection: "Miles finally opens his trumpet case and reaches inside the velvet lining.",
npcLine: "Here it is. Once you walk out that door, what happens to me?",
options: [
{
text: "My partner is waiting outside in a car—we'll make it up to you for all this stress and keep you safe.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Bless you, detective. Take the film and nail those guys.",
explanation: "'Make it up to you' rewards his bravery and completes the mission cleanly."
},
{
text: "Instead of using the front door, slip out through the kitchen quietly.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "Alright, through the kitchen. Here's the film.",
explanation: "'Instead of' gives a usable exit route, though less protective."
},
{
text: "That's it—once I have the film, I'm going to forget we ever met!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "You double-crossing snake! Slams the case shut and bolts",
explanation: "Saying you will 'forget' him causes an instant betrayal."
}
]
}
]
},
// ==========================================
// B1 MON FRI: MISSION 5: THE ROOKIE REPORTER (Clara Bell)
// ==========================================
{
id: "b1_m5",
title: "Off the Record",
characterName: "Clara Bell",
characterRole: "Investigative Photojournalist",
avatar: "images/npc_clara.png",
groups: ["B1 Mon Fri"],
initialSuspicion: 20,
briefing: "Young reporter Clara Bell accidentally photographed the syndicate's getaway driver. Convince her to hand over the negatives before she publishes them and gets targeted.",
steps: [
{
stageDirection: "Clara holds her flashbulb camera defensively, squinting at your trench coat under the streetlamp.",
npcLine: "You're blocking my way to the newspaper office, mister. This exciting photo will make me famous—why should I stop?",
options: [
{
text: "Because printing it tonight is urgent danger—the gang will hurt you before morning if they see your name on it.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "You think I'm scared of a few threats? Wait... how do you know what's on my film?",
explanation: "'Urgent' and 'hurt' deliver a clear, serious warning that makes her pause."
},
{
text: "I'm curious about your camera—what does that dark shadow in the photo mean?",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "How do you know there's a shadow in the photo?! Who are you?",
explanation: "Asking 'What does ... mean?' gives away too much too fast."
},
{
text: "Don't be so arrogant—hand over that camera or I'll lose my temper!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Touch my camera and I'll scream for the cops! Steps back",
explanation: "Calling her 'arrogant' and threatening to 'lose my temper' makes you sound like a thug."
}
]
},
{
stageDirection: "She clutches the film roll tightly, glancing at the darkened windows across the street.",
npcLine: "My editor is looking forward to printing this at 6 AM. How do I know you're an honest detective?",
options: [
{
text: "Look at my badge—if I worked for the gang, I wouldn't be trying to persuade you politely in the rain.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Point taken. Mobsters don't usually stand around debating in the rain.",
explanation: "'Persuade' highlights your peaceful approach and builds credibility."
},
{
text: "I'm an organized, reliable officer—you can recognize my uniform coat.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Anyone can buy a trench coat! That proves nothing.",
explanation: "'Organized', 'reliable', and 'recognize' are good B1 words, though the argument is weak."
},
{
text: "Stop being so suspicious and accusing—you're acting like a cruel liar!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "If you're going to insult me, stay away from me!",
explanation: "Insulting her with 'cruel' and 'liar' alienates a potential ally."
}
]
},
{
stageDirection: "Clara's expression softens slightly as she realizes the danger, though her pride still resists.",
npcLine: "I worked hard for three weeks to get this shot. Giving it up makes me feel really disappointed in myself.",
options: [
{
text: "I'm very sympathetic, Clara—let us arrest him first, and we'll give you the exclusive interview as a present.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "An exclusive interview with the arrest team? Now that sounds like a fair deal...",
explanation: "'Sympathetic' and offering an exclusive respect her effort and win her over."
},
{
text: "You should be proud of your work—you'll find another exciting story soon.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Another story soon?! This is the biggest scoop of the year!",
explanation: "'Proud of' is nice, but telling her to wait for another story dismisses this one."
},
{
text: "Stop feeling sorry for yourself—you're just envious of other reporters!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'Envious'?! Nobody talks to me like that! I'm printing it tonight!",
explanation: "Calling her 'envious' ruins the rapport you just built."
}
]
},
{
stageDirection: "A black car slows down at the end of the block, its headlights illuminating the wet street.",
npcLine: "Wait a second... that dark sedan has driven past twice. Did someone notice my camera flash?",
options: [
{
text: "I'm sure they spotted the flash—hide in this doorway before they see us!",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Good catch! Ducks into the shadowed doorway beside you",
explanation: "Decisive, quick reaction keeps both of you safe."
},
{
text: "I'm a bit confused by why they're driving so slowly in the rain.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Confused?! They're hunting for me, detective!",
explanation: "Acting 'confused' instead of decisive makes her doubt your instincts."
},
{
text: "Let's stay on the sidewalk and laugh at them if they stop!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Are you crazy?! Turns and bolts down the alley",
explanation: "Reckless behavior makes her panic and run."
}
]
},
{
stageDirection: "As the sedan speeds away, Clara exhales and slowly opens the back of her camera.",
npcLine: "Okay, you saved me. If I give you the film now, promise you won't change your mind about my interview.",
options: [
{
text: "I promise—once we put him in jail at dawn, your name goes right on the front page.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Deal, detective. Hands over the film roll Don't forget!",
explanation: "'Promise' and 'jail' seal the alliance and complete the mission."
},
{
text: "I'm grateful for your trust—we'll make it up to you tomorrow morning.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "You better not forget, or I'll write about it anyway. Here's the film.",
explanation: "'Grateful' and 'make it up to you' work, though less specific."
},
{
text: "Actually, I'm going to get rid of this film as soon as I get back to the office!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Over my dead body! Snaps the camera shut and runs",
explanation: "Saying you will 'get rid of' her film destroys all trust immediately."
}
]
}
]
},

 // ==========================================
  // B1 MON FRI: MISSION 6: THE ALLEY CAT INFORMANT (Slick Whiskers)
  // ==========================================
  {
    id: "b1_m6",
    title: "Whiskers in the Rain",
    characterName: "Slick Whiskers",
    characterRole: "Alleyway Boss & Night Watch",
    avatar: "images/npc_whiskers.png",
    groups: ["B1 Mon Fri"],
    initialSuspicion: 20,
    briefing: "Meet Slick Whiskers on the rainy rooftops behind the fish market. He saw who dumped the stolen jewelry box into the canal, but he only trades secrets for respect and sharp wits.",
    steps: [
      {
        stageDirection: "Whiskers adjusts his tiny trilby hat, flicks rainwater off his trench coat, and narrows his golden eyes.",
        npcLine: "You're heavy-footed for a night prowler, human. Why are you snooping around my alley at this hour?",
        options: [
          {
            text: "A jewel thief ran through here an hour ago, and I'm confident you noticed which way he went.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Purr... sharp instincts. Nothing moves in this alley without these eyes seeing it.",
            explanation: "'Confident' and 'noticed' show respect for his sharp eyes and explain your visit."
          },
          {
            text: "I came up here to avoid the noisy crowd on the street below.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Nobody climbs a fire escape in a storm just to avoid a crowd, pal.",
            explanation: "'Avoid' and 'crowd' are accurate, but sound like a weak excuse in pouring rain."
          },
          {
            text: "I climbed up here for the first time because I felt lonely and miserable!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Lonely and miserable'?! Get off my roof before I scratch your trench coat! *Hisses*",
            explanation: "Sounding 'lonely' and 'miserable' makes you look ridiculous to a tough street cat."
          }
        ]
      },
      {
        stageDirection: "He licks a paw nonchalantly while glancing down at a dumpster behind the seafood restaurant.",
        npcLine: "Maybe I saw a guy in a wet overcoat, and maybe I didn't. What's in it for me if I help you?",
        options: [
          {
            text: "I'm a grateful detective—I'll bring you fresh fish from the market as a present at dawn.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Fresh fish as a present? Now you're speaking my language, detective.",
            explanation: "'Grateful' and 'as a present' hit the exact right reward for the character."
          },
          {
            text: "If you help me, I'll persuade the captain to let you sleep inside our warm station.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Sleep at a police station? Do I look like a house pet to you?!",
            explanation: "'Persuade' is used well, but offering a police station insults a street boss."
          },
          {
            text: "I refuse to pay—don't be so greedy and arrogant over a little fish!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Arrogant?! Solve your own mystery then! *Turns tail*",
            explanation: "Refusing to pay and calling him 'arrogant' ends the negotiation immediately."
          }
        ]
      },
      {
        stageDirection: "Whiskers hops onto a wooden shipping crate, leaning closer to whisper.",
        npcLine: "The guy was in a hurry. He dropped a heavy box, tried to tie it with a rope, and whispered angrily.",
        options: [
          {
            text: "Did you notice anything special about him, or would you recognize his face again?",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "I'd recognize him anywhere—he had a bright red scar on his wrist and smelled like cheap cigars.",
            explanation: "'Notice' and 'recognize' prompt him to share specific visual details."
          },
          {
            text: "I'm confused why he didn't drag the box away with him into the dark.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "He heard sirens and panicked—that's why.",
            explanation: "'Confused' and 'drag' work, though they miss asking for suspect details."
          },
          {
            text: "You're just a liar telling a lie—stop trying to show off!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Nobody calls Slick Whiskers a liar! *Arches back angrily*",
            explanation: "Accusing an informant of telling a lie destroys all trust."
          }
        ]
      },
      {
        stageDirection: "A distant thunderclap rumbles over the harbor; Whiskers flicks an ear toward the canal.",
        npcLine: "Before he ran off, he threw the box into the water below the bridge. It's urgent that you act fast!",
        options: [
          {
            text: "You're right—our divers are enthusiastic and ready to search the canal right now!",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's the spirit of a real investigator.",
            explanation: "'Enthusiastic' shows energy and validates his urgent tip."
          },
          {
            text: "We'll be patient and search the canal after the rain stops.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "After the rain stops, that box will be halfway to the ocean!",
            explanation: "Saying you'll be 'patient' when evidence is sinking sounds far too slow."
          },
          {
            text: "I'm disappointed in you—let's just get rid of this case and go home!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Then why did you climb up here to bother me?! *Hisses angrily*",
            explanation: "Saying 'get rid of this case' makes you sound completely incompetent."
          }
        ]
      },
      {
        stageDirection: "Whiskers tips his tiny hat with one paw before melting back into the shadows.",
        npcLine: "One last tip, human: avoid the warehouse on 4th Street tonight. Big trouble is waiting there.",
        options: [
          {
            text: "I'm grateful for the warning—I'll make the right move and bring backup to 4th Street at dawn.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Smart human. Don't forget my fresh fish in the morning!",
            explanation: "'Grateful' and 'make the right move' wrap up the scene smoothly."
          },
          {
            text: "It depends on how busy we are tonight, though I'll keep it in mind.",
            type: "neutral",
            suspicionDelta: 15,
            points: 200,
            npcReply: "Don't say I didn't warn you, pal.",
            explanation: "'It depends on' is fine, though sounding careless makes him skeptical."
          },
          {
            text: "Don't be so pessimistic—I'm going to break into that warehouse alone right now!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Nine lives wouldn't save you in there! *Vanishes into the dark*",
            explanation: "Calling your informant 'pessimistic' and ignoring his warning ruins your credibility."
          }
        ]
      }
    ]
  },

  // ==========================================
  // B1 MON FRI: MISSION 7: THE FORENSIC CHEMIST (Dr. Aris Thorne)
  // ==========================================
  {
    id: "b1_m7",
    title: "The Bitter Vial",
    characterName: "Dr. Aris Thorne",
    characterRole: "Black-Market Chemist",
    avatar: "images/npc_thorne.png",
    groups: ["B1 Mon Fri"],
    initialSuspicion: 25,
    briefing: "Posing as a desperate syndicate lieutenant, visit underground chemist Dr. Thorne in his hidden lab to identify the rare toxin used to poison the city's district attorney.",
    steps: [
      {
        stageDirection: "Dr. Thorne adjusts his magnifying glass, peering through a bubbling glass bottle without looking up.",
        npcLine: "My secret lab isn't listed anywhere. How did a stranger like you find this place?",
        options: [
          {
            text: "Everyone in the underworld admires your skill—even our rivals envy your work, and my boss sent me.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Flattery backed by truth. You've done your homework.",
            explanation: "'Admires' and 'envy' appeal directly to his scientific pride."
          },
          {
            text: "I gathered clues from your delivery drivers and followed them to this basement.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Followed my drivers?! That sounds like police work. Who sent you?!",
            explanation: "'Gathered' is accurate, but admitting you tracked him makes him paranoid."
          },
          {
            text: "I came here because I'm jealous of your lab—and don't ask me what that means!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Jealous of my lab?! You're a cop! *Reaches for a bottle of acid*",
            explanation: "Saying you're 'jealous' of his lab makes zero sense and blows your cover."
          }
        ]
      },
      {
stageDirection: "Thorne sets down his dropper and points at a locked steel cabinet lined with warning labels.",
npcLine: "The poison you're asking about works in minutes and leaves zero trace. Why do you need it?",
options: [
{
text: "Someone in our crew wasn't loyal, so the boss wants to get revenge on him quietly.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Ah, internal security. Discreet and necessary.",
explanation: "'Loyal' and 'get revenge on' fit the criminal cover story convincingly."
},
{
text: "We want to install a secret alarm system with poison just in case.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "A poison alarm system? That sounds completely ridiculous, my friend.",
explanation: "'Install' is used fine, but the excuse sounds absurd."
},
{
text: "We want to put it in the city water—I'm so enthusiastic about hurting people!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Mass poisoning?! I'm a chemist, not a madman! Get out!",
explanation: "Acting 'enthusiastic' about mass poisoning scares off even a black-market dealer."
}
]
},
{
stageDirection: "He pulls a small amber bottle from the shelf, holding it up to the dim desk lamp.",
npcLine: "Making this formula requires a hard-working, patient chemist—one mistake and the lab blows up. My price is ten thousand.",
options: [
{
text: "We have enough money—I'm delighted with your work if you confirm you sold a bottle like this last week.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Last week? Yes, I sold two bottles to a man with a silver cane. Why do you ask?",
explanation: "'Enough' and 'delighted with' smoothly nudge him into admitting the recent sale."
},
{
text: "That's a lot of cash, so I'm anxious about whether the boss will agree.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I don't bargain over rare formulas.",
explanation: "'Anxious about' makes you look hesitant and slows down the interrogation."
},
{
text: "I'm cross with you—stop being so cruel and lower the price right now!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Cross with me in my own lab?! This meeting is over!",
explanation: "Saying you're 'cross with' him ruins the deal immediately."
}
]
},
{
stageDirection: "Thorne suddenly pauses, squinting suspiciously at your question about last week's sale.",
npcLine: "Hold on... why do you care who bought a bottle from me last week? What's going on?",
options: [
{
text: "I know what you mean, Doctor, but our traitor bought poison first—we want to see if he came to you.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Fair point. He paid in gold coins, so I didn't ask his name.",
explanation: "'I know what you mean' builds rapport and gives a believable criminal reason."
},
{
text: "I'm confused by how the poison works—can you create a cure if someone drinks it?",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Create a cure?! Why would a mobster ask for an antidote?!",
explanation: "Asking to 'create' a cure immediately reveals you're trying to save the victim."
},
{
text: "You're under arrest—you'll be in jail before midnight!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "A cop?! Reaches for the alarm switch",
explanation: "Threatening him with 'jail' prematurely ruins the undercover operation."
}
]
},
{
stageDirection: "Thorne writes down the chemical formula on a slip of paper, keeping one hand near his desk drawer.",
npcLine: "Here is the exact formula. Tell me, how do I know your boss won't try to get rid of me after this?",
options: [
{
text: "Because a reliable genius like you is too important—I promise you're completely safe with us.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Good. Mutual respect is the best protection. Leave the cash on the table.",
explanation: "'Reliable' and 'promise' reassure him and secure the formula."
},
{
text: "Stay calm—we are looking forward to working with you again next month.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "See that we do. Now take the paper and leave.",
explanation: "'Calm' and 'looking forward to' work, though slightly less specific."
},
{
text: "Honestly, I'm pessimistic—I think my boss will decide to shut down your lab tomorrow!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Try it and I'll blow us both up! Throws a smoke flask and escapes",
explanation: "Saying you're 'pessimistic' and warning him of a shutdown ruins the mission."
}
]
}
]
},
// ==========================================
// B1 MON FRI: MISSION 8: THE NIGHT TRAIN BLACKMAILER (Countess Orlova)
// ==========================================
{
id: "b1_m8",
title: "Express to Midnight",
characterName: "Countess Orlova",
characterRole: "Aristocratic Blackmailer",
avatar: "images/npc_orlova.png",
groups: ["B1 Mon Fri"],
initialSuspicion: 25,
briefing: "Aboard the overnight sleeper train, confront Countess Orlova in the dining car and recover the stolen diplomatic letters before the train crosses the border.",
steps: [
{
stageDirection: "The Countess sips tea from a delicate porcelain cup as the train rattles through the dark countryside.",
npcLine: "This dining car is for first-class guests only. What brings a detective into my carriage?",
options: [
{
text: "I'm confident you already recognize me from the station—let's talk calmly about those stolen letters.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Direct and clever. Very well, sit down before my tea gets cold.",
explanation: "'Confident', 'recognize', and 'calm' establish immediate control."
},
{
text: "The second-class car was a bit crowded, so I decided to move up here.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "A detective doesn't switch carriages just for a better seat, monsieur.",
explanation: "'Decided' is used fine, but the excuse sounds too casual."
},
{
text: "You look really miserable and lonely—I came to make you feel better!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "How terribly rude! Conductor, remove this man at once!",
explanation: "Calling her 'miserable' and 'lonely' gets you thrown out immediately."
}
]
},
{
stageDirection: "She opens a silver cigarette case, tapping a cigarette lightly on the tablecloth.",
npcLine: "Those secret letters could ruin three powerful ministers. Why shouldn't I sell them to the highest bidder?",
options: [
{
text: "Because blackmailing ministers is a terrible mistake that will destroy your life and put you in jail.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A dramatic warning, yet... not entirely wrong.",
explanation: "'Jail' delivers a clear, persuasive warning about the consequences."
},
{
text: "Because you shouldn't be so cruel—you'll feel ashamed of yourself later.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Spare me the lecture on feeling 'ashamed', detective.",
explanation: "'Cruel' and 'ashamed of' are good B1 words, but moralizing doesn't sway a blackmailer."
},
{
text: "Because I'm cross with you and I'll lose my temper if you don't obey!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Lose your temper in front of a Countess? You're pathetic!",
explanation: "Threatening to 'lose my temper' makes you look weak and unprofessional."
}
]
},
{
stageDirection: "The train whistle shrieks in the distance; Orlova glances out at the dark pine trees flashing past.",
npcLine: "Suppose I give you the letters. How do I know the police won't arrest me at the border?",
options: [
{
text: "I promise—if you hand them over quietly now, we'll let you leave the train safely.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Quiet discretion. That is an offer an aristocrat can accept.",
explanation: "'Promise' clarifies the deal and reassures her."
},
{
text: "It depends on what the chief says when we reach the next station.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I am not putting my freedom in the hands of 'it depends'!",
explanation: "'It depends on' creates uncertainty and makes her unwilling to cooperate."
},
{
text: "I refuse to let you go—you're going to be embarrassed about this in court!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Then I shall burn the letters in the stove right now! Stands up",
explanation: "Saying 'I refuse' destroys any chance of recovering the letters."
}
]
},
{
stageDirection: "She reaches into her fur muff, her fingers brushing against a wax-sealed envelope.",
npcLine: "One thing still puzzles me. How did you discover I was on this exact night train?",
options: [
{
text: "Your fake passport was stamped the wrong way around, and the clerk noticed your dark coat.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "A careless mistake by my forger. How annoying.",
explanation: "'The wrong way around' and 'noticed' explain your deduction logically."
},
{
text: "I couldn't believe my eyes when I spotted you at the ticket window.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "I never buy my own tickets at the window, detective.",
explanation: "Inaccurate detail makes her suspicious of your story."
},
{
text: "You're just a scatterbrained liar who forgot to hide her tracks!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "How dare you insult me like that! Guards!",
explanation: "Insulting her as a 'liar' causes an immediate scene."
}
]
},
{
stageDirection: "As the train slows down approaching the border station, Orlova places the sealed envelope on the table.",
npcLine: "You win this round, detective. Take the letters—and keep your promise to forget you ever saw me.",
options: [
{
text: "A deal is a deal. Slip off the train instead of walking through the main hall, and you're safe.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Farewell, detective. Slips into the corridor mist as the train halts",
explanation: "'Instead of' gives a smart exit tip and completes the mission smoothly."
},
{
text: "I'm relieved we solved this peacefully—have a safe trip.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "See that you keep your word. Leaves the envelope and exits",
explanation: "'Relieved' works well, though less tactical."
},
{
text: "Actually, I changed my mind—you're under arrest right now!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Tosses the envelope out the open window into the river Good luck swimming for them!",
explanation: "Saying 'I changed my mind' at the last second makes her destroy the evidence."
}
]
}
]
},
// ==========================================
// B1 MON FRI: MISSION 9: THE UNDERGROUND CASINO BOSS (Bella Fontaine)
// ==========================================
{
id: "b1_m9",
title: "High Stakes at the Mirage",
characterName: "Bella Fontaine",
characterRole: "Underground Casino Owner",
avatar: "images/npc_bella.png",
groups: ["B1 Mon Fri"],
initialSuspicion: 20,
briefing: "Go undercover as a high-rolling gambler at Madame Bella's illegal roulette club to find out which city councilman is paying off massive gambling debts with stolen city funds.",
steps: [
{
stageDirection: "Bella leans over the green velvet roulette table, watching you stack a tower of ivory chips.",
npcLine: "You've been winning every spin for an hour, stranger. Are you just lucky, or are you cheating in my club?",
options: [
{
text: "No tricks, Bella—I'm just an outgoing guy having an exciting night at your table.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Haha! A gambler who knows how to enjoy a streak. Have a drink on the house.",
explanation: "'Outgoing' and 'exciting' sound charming and natural for a high roller."
},
{
text: "I'm a patient player, even though card games are usually boring for me.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "If my tables are 'boring', you can take your money elsewhere.",
explanation: "Calling her casino 'boring' offends the club owner."
},
{
text: "Don't be so accusing—I'm only here to show off my luck!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Showing off in my club? Boys, check his pockets!",
explanation: "Saying you're here to 'show off' triggers immediate suspicion."
}
]
},
{
stageDirection: "She signals the bartender for two glasses of bourbon and lowers her voice over the jazz music.",
npcLine: "Big spenders usually want something more than chips. What's your real reason for coming here?",
options: [
{
text: "I'm looking to make friends at City Hall, and I heard one of your regular guests owes you a fortune.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "You have sharp ears. Yes, a certain councilman is in deep trouble here.",
explanation: "Clever cover story that gets her talking about the indebted politician."
},
{
text: "I admire your club and wanted to take part in some bigger private games.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Our private games are for longtime members only, darling.",
explanation: "'Admire' and 'take part in' are fine, but don't steer her toward the target."
},
{
text: "I'm a detective trying to find out who is stealing city money!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "A detective?! Presses the hidden alarm button under the bar",
explanation: "Blurting out your real job blows your cover immediately."
}
]
},
{
stageDirection: "Bella glances toward a shadowed VIP booth in the corner where a nervous man in a tuxedo is sweating.",
npcLine: "That councilman keeps losing, and he promised to pay me tomorrow. Should I trust his word?",
options: [
{
text: "I wouldn't trust him—unless you hold onto something valuable tonight, he'll disappear by morning.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Exactly what I thought. He already gave me a locked briefcase of city bonds as security.",
explanation: "'Disappear' prompts her to reveal where the stolen bonds are kept."
},
{
text: "I'm optimistic he's an honest man who won't tell a lie about his debts.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Politicians always lie when they owe money, darling.",
explanation: "Sounding naive makes her dismiss your advice."
},
{
text: "You should forgive his debt—stop being so bitter and cruel!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Forgive fifty thousand dollars?! Are you out of your mind?!",
explanation: "Telling a ruthless casino boss to 'forgive' a debt makes zero sense."
}
]
},
{
stageDirection: "Suddenly, a loud argument erupts near the entrance as two drunk patrons knock over a table.",
npcLine: "Look at that mess by the door! Wait here while my guards throw those troublemakers out.",
options: [
{
text: "I'll stay calm right here—don't worry about me.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Stay put, I'll be right back. Walks toward the entrance, leaving her office door open",
explanation: "'Calm' keeps you low-profile and gives you access to her office."
},
{
text: "Let me help you—I'm flexible and good at handling noisy crowds!",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I pay big guys to handle fights, darling. Sit down.",
explanation: "Drawing attention to yourself ruins the quiet infiltration."
},
{
text: "I'm terrified of fights—I'm going to drag my chips out the back door right now!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Running out with my chips? Stop him at the door!",
explanation: "Saying you're 'terrified of' the fight and running makes you look guilty."
}
]
},
{
stageDirection: "Bella returns two minutes later, straightening her bracelet, right after you've photographed the stolen bonds in her office.",
npcLine: "Sorry about the noise. Now, where were we? Are you ready to cash in your chips?",
options: [
{
text: "Actually, hold onto my winnings for tomorrow—I'm looking forward to playing again soon.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "A classy high roller. You're welcome at the Mirage anytime.",
explanation: "'Looking forward to' gives a smooth, natural exit with the evidence secured."
},
{
text: "I'm a bit tired, so I'm going home to fall asleep—keep the chips for next time.",
type: "neutral",
suspicionDelta: 15,
points: 200,
npcReply: "Suit yourself. See you around, stranger.",
explanation: "'Fall asleep' works, though sounding enthusiastic is more convincing."
},
{
text: "That's it—I'm calling the police to put you in jail right now!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "In my office?! Boys, lock the doors and grab him!",
explanation: "Threatening her with 'jail' before leaving traps you inside."
}
]
}
]
},
// ==========================================
// B1 MON FRI: MISSION 10: THE MOLE AT HEADQUARTERS (Inspector Sterling)
// ==========================================
{
id: "b1_m10",
title: "Shadow in the Precinct",
characterName: "Inspector Sterling",
characterRole: "Internal Affairs Suspect",
avatar: "images/npc_sterling.png",
groups: ["B1 Mon Fri"],
initialSuspicion: 30,
briefing: "The toughest mission yet: you suspect senior Inspector Sterling is the mole leaking raid schedules to the mob. Corner him in the empty precinct archive without tipping him off too early.",
steps: [
{
stageDirection: "Sterling stands by the metal filing cabinets late at night, holding a folder marked 'CONFIDENTIAL'.",
npcLine: "The archive closed at eight, detective. What are you doing down here after hours?",
options: [
{
text: "I'm a hard-working officer trying to organize some old files—I didn't expect to see anyone else at midnight.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Working late on cold cases? Dedication is rare these days.",
explanation: "'Hard-working' and 'organize' provide a realistic, casual excuse."
},
{
text: "I couldn't fall asleep at home, so instead of staying in bed, I came down to read.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Reading old files at midnight? That's an unusual hobby.",
explanation: "'Fall asleep' and 'instead of' are fine, though the excuse sounds slightly odd."
},
{
text: "I'm looking for the liar who ruined our raid—don't try to hide!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Are you accusing a senior inspector in the dark, rookie? Watch your step!",
explanation: "Direct accusation without proof puts him immediately on the defensive."
}
]
},
{
stageDirection: "Sterling casually slips the confidential folder behind a pile of old traffic reports.",
npcLine: "Speaking of leaks, the chief is cross with everyone because tonight's raid failed. Why do you think the gang escaped?",
options: [
{
text: "It's obvious someone tipped them off right after the warrant was signed—only a few people knew.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Hmm... only four people in the building knew about that warrant.",
explanation: "Subtly narrows down the suspect pool without naming him."
},
{
text: "I'm confused by how they disappeared right before our cars arrived.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Big gangs don't vanish by magic, detective.",
explanation: "'Confused by' and 'disappeared' fit, though acting naive doesn't press him."
},
{
text: "Stop being so sarcastic—you clearly forgot to lock the precinct doors!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Watch your tone, rookie! Have you lost your mind?",
explanation: "Accusing a senior officer of being 'sarcastic' makes him hostile."
}
]
},
{
stageDirection: "Sterling eyes your badge, then glances at the landline telephone on the archive desk.",
npcLine: "You're very sharp for a junior officer. Be careful—digging into internal leaks can get you into serious trouble.",
options: [
{
text: "I appreciate the warning, sir, though I'm loyal to this department and won't give up.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Stubborn, aren't you? Just remember whose side you're on.",
explanation: "'Loyal' shows quiet courage while keeping the conversation professional."
},
{
text: "I know what you mean, Inspector—I'm only trying to do an honest job here.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Honesty won't save you from politics, kid.",
explanation: "'I know what you mean' and 'honest' are safe, slightly rigid."
},
{
text: "You should be ashamed of yourself, Sterling—you're the traitor!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "That's it—you're suspended for disrespect! Hand over your badge!",
explanation: "Insulting a senior officer gets you suspended on the spot."
}
]
},
{
stageDirection: "You notice fresh green ink on Sterling's fingers—the exact same ink used to stamp the leaked raid map.",
npcLine: "Why are you staring at my hands, detective? Did you notice something?",
options: [
{
text: "Nothing important, sir—I just noticed the ink and realized I need to refill my own pen.",
type: "ideal",
suspicionDelta: -15,
points: 500,
npcReply: "Yes, these old office pens always leak. Now lock up when you're done.",
explanation: "'Noticed' deflects his suspicion while locking in the physical clue."
},
{
text: "I couldn't believe my eyes—that green ink matches the stamp on the leaked raid map!",
type: "neutral",
suspicionDelta: 25,
points: 150,
npcReply: "Quickly hides hands in pockets I was fixing a broken pen! Mind your own business!",
explanation: "Pointing out the clue directly alerts him so he starts covering his tracks."
},
{
text: "I'm shocked at your betrayal—I'll get revenge on you for ruining our raid!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Draws his service revolver Step away from the door, detective!",
explanation: "Overly dramatic confrontation triggers a standoff before backup arrives."
}
]
},
{
stageDirection: "Sterling walks toward the archive exit, pausing with his hand on the heavy steel door.",
npcLine: "One last piece of advice: avoid the chief's office tomorrow morning. He hates wild theories.",
options: [
{
text: "Understood, Inspector. Have a quiet night—I'll finish up here and go home to sleep.",
type: "ideal",
suspicionDelta: -10,
points: 550,
npcReply: "Goodnight, detective. Exits the archive, unaware you already grabbed the hidden folder",
explanation: "Calm, disciplined closing lets him walk out while you secure the evidence!"
},
{
text: "Actually, I think the chief will be delighted with what I found tonight.",
type: "neutral",
suspicionDelta: 20,
points: 200,
npcReply: "Then you're making a grave mistake. Slams the door and hurries away",
explanation: "Warning him gives him a head start to flee, though you still have the folder."
},
{
text: "You'll be in jail tomorrow morning, Sterling!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Pulls the fire alarm to create chaos and escapes with the folder",
explanation: "Taunting him lets him grab the folder and escape in the confusion."
}
        ]
      }
    ]
  },

 // ==========================================
  // A2 MON FRI: MISSION 1: THE DOCKSIDE SMUGGLER (Captain Vance)
  // ==========================================
  {
    id: "a2_m1",
    title: "Pier 9 Midnight Cargo",
    characterName: "Captain Vance",
    characterRole: "Harbor Smuggler",
    avatar: "images/npc_vance.png",
    groups: ["A2 Mon Fri"],
    initialSuspicion: 20,
    briefing: "You are posing as a crooked customs broker at the foggy harbor. Convince Captain Vance to reveal where the stolen gold bullion is hidden before his ship sails.",
    steps: [
      {
        stageDirection: "Vance leans against a wooden crate, shielding his cigarette from the harbor wind, and eyes your clean shoes.",
        npcLine: "You don't look like the usual dockyard workers I deal with. Who sent you down here?",
        options: [
          {
            text: "I'm sure you know my name—I helped your boss with three shipments the whole last month.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Fair enough. Only an insider knows about those midnight deliveries.",
            explanation: "'The whole' emphasizes continuous work and proves insider knowledge."
          },
          {
            text: "I followed in my father's footsteps and started working at the port.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "I don't care about your father, pal. Show me some real proof.",
            explanation: "'Followed in ... footsteps' is used well, though it doesn't prove who sent him."
          },
          {
            text: "Stop looking so suspicious—I'm an honest man who never gets into trouble!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "An 'honest man' at a smuggling pier?! Are you a cop?",
            explanation: "Calling yourself 'honest' to a smuggler immediately blows your cover."
          }
        ]
      },
      {
        stageDirection: "The captain glances nervously at a patrol boat's searchlight sweeping across the dark water.",
        npcLine: "The coast guard has been patrolling this pier all evening. How did you slip past them?",
        options: [
          {
            text: "I saw a patrol car near the gate, so instead of taking the main road, I walked along the dark beach.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Smart move. Being wise keeps you safe on these docks.",
            explanation: "'Gate' and 'instead of' describe a smart, careful route past the guards."
          },
          {
            text: "I waited until the guards got bored and walked away from the entrance.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Armed guards don't just get 'bored' and leave their post.",
            explanation: "'Bored' is used correctly, but sounds unrealistic for armed guards."
          },
          {
            text: "I was almost invisible, and the guards looked really amusing!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Calling armed guards 'amusing'?! You're talking nonsense!",
            explanation: "Saying you were 'invisible' and guards were 'amusing' sounds completely unbelievable."
          }
        ]
      },
      {
        stageDirection: "Vance pulls a rusty revolver from his coat and spins the cylinder slowly.",
        npcLine: "My last buyer wasn't honest and tried to cheat me. Why should I believe you?",
        options: [
          {
            text: "Because cheating a partner isn't wise—I want to get along with you and make good money together.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's logic I respect. Put your hands where I can see them anyway.",
            explanation: "'Wise' and 'get along with' show practical business sense and build rapport."
          },
          {
            text: "Please give me a chance, Captain—I promise I won't disappoint you.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "Save the polite begging for later, kid.",
            explanation: "'Give me a chance' is fine, though sounding too eager makes him suspicious."
          },
          {
            text: "Don't be so cruel and violent—I feel embarrassed about this gun!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "'Embarrassed'?! Who sent a scared kid down here? You're finished!",
            explanation: "Saying you feel 'embarrassed' while facing an armed criminal destroys your cover."
          }
        ]
      },
      {
        stageDirection: "He holsters the gun and points toward a leaking wooden fishing boat tied to the pier.",
        npcLine: "My main cargo ship broke down. That small boat is all we have tonight. Can your crew handle it?",
        options: [
          {
            text: "Yes—my men are strong and athletic, so they can lift those heavy boxes easily.",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "No excuses. That's what I like to hear.",
            explanation: "'Athletic' and 'lift' show physical readiness for the heavy cargo."
          },
          {
            text: "At best, we can carry half the boxes now and come back later.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "We don't have time to come back later before the tide turns!",
            explanation: "'At best' sounds hesitant and makes him doubt your crew."
          },
          {
            text: "I'm disappointed—my crew is too scatterbrained to lift heavy boxes!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "'Scatterbrained'?! Why did you bring useless helpers to my pier?! Deal's off!",
            explanation: "Calling your own crew 'scatterbrained' and 'disappointed' ruins the mission."
          }
        ]
      },
      {
        stageDirection: "Vance reaches inside his oilskin jacket and pulls out a salt-stained harbor map.",
        npcLine: "One last thing. If the harbor patrol stops your boat in the fog, what will you do?",
        options: [
          {
            text: "We'll focus on staying calm and tell them we're fishing—our story will be very convincing.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Haha! Clever. The gold is hidden under Ice Locker 4 at Pier 9. Is that clear?",
            explanation: "'Focus on' and 'convincing' create a believable cover plan and complete the mission."
          },
          {
            text: "We'll distract them with a light and disappear into the fog.",
            type: "neutral",
            suspicionDelta: 5,
            points: 200,
            npcReply: "Risky, but it might work. Locker 4, Pier 9. Move.",
            explanation: "'Distract' and 'disappear' work, though a calm cover story is safer."
          },
          {
            text: "I'll get scared with fear and tell them everything by accident!",
            type: "trap",
            suspicionDelta: 55,
            points: 0,
            npcReply: "Get scared and tell them everything?! You're a cop! *Draws his revolver*",
            explanation: "Admitting you'll confess 'by accident' instantly blows your cover."
          }
        ]
      }
    ]
  },

  // ==========================================
  // A2 MON FRI: MISSION 2: THE ART FORGER (Vivian Sterling)
  // ==========================================
  {
    id: "a2_m2",
    title: "The Crimson Canvas",
    characterName: "Vivian Sterling",
    characterRole: "High-Society Art Forger",
    avatar: "images/npc_vivian.png",
    groups: ["A2 Mon Fri"],
    initialSuspicion: 25,
    briefing: "Posing as a wealthy European art collector, infiltrate Vivian Sterling's private gallery and get her to admit the Renaissance painting is a forgery.",
    steps: [
      {
        stageDirection: "Vivian swirls a glass of champagne, studying your tailored suit with a razor-sharp gaze.",
        npcLine: "Private viewings at my gallery are strictly by invitation. How did a stranger like you find out about this painting?",
        options: [
          {
            text: "I see why you're careful—my friend in Vienna has a great reputation, and he told me to visit you.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Ah, Vienna. Very few people appreciate true Old Masters anymore.",
            explanation: "'I see' and 'reputation' sound polite, natural, and fitting for a collector."
          },
          {
            text: "I found out about your gallery by accident while walking past the building.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Nobody finds a locked penthouse gallery 'by accident'. Who are you really?",
            explanation: "'Found out' and 'by accident' are used correctly, but sound suspicious for a secret gallery."
          },
          {
            text: "I thought this was a ballet theater, so I walked in with the audience!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "A ballet theater?! Security, remove this confused stranger!",
            explanation: "Confusing a private penthouse gallery with 'a ballet' and 'an audience' blows your cover."
          }
        ]
      },
      {
stageDirection: "She pulls back a velvet curtain, revealing a dimly lit oil portrait in a heavy gold frame.",
npcLine: "They say this portrait is hundreds of years old. Tell me honestly, what do you think?",
options: [
{
text: "The colors are spectacular and the face looks really moving, except for a small dark spot in the corner.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Spoken like a true expert. You actually notice the emotional details.",
explanation: "'Spectacular', 'moving', and 'except for' flatter her work while hinting at a closer look."
},
{
text: "I'm delighted with the enormous gold frame around the picture.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "You like the frame more than the painting? Are you a real collector?",
explanation: "'Delighted' and 'enormous' are fine, but praising only the frame sounds amateurish."
},
{
text: "Honestly, I feel bored and annoyed looking at it!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "'Bored' and 'annoyed'?! How dare you insult a masterpiece! Leave at once!",
explanation: "Calling her painting 'bored' destroys all rapport immediately."
}
]
},
{
stageDirection: "Vivian steps closer, lowering her voice as she inspects your reaction to the price tag.",
npcLine: "Museum experts are under a lot of pressure and ask too many questions. Why shouldn't I sell this to another buyer?",
options: [
{
text: "Because I'm wise and careful—I never talk to museum experts or the police.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Silence is worth its weight in gold. I like how you think.",
explanation: "'Wise' addresses her exact concern about discretion and secrecy."
},
{
text: "Because I'm in love with this painting and I envy your amazing talent.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Flattery is nice, darling, but I care about safety.",
explanation: "'Be in love with' and 'envy' fit well, though less persuasive than guaranteeing silence."
},
{
text: "Because other buyers are cruel opponents who will make you feel ashamed!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "'Opponents'?! What kind of strange talk is that? Who sent you?",
explanation: "Using 'opponents' and 'ashamed' sounds unnatural in an art sale."
}
]
},
{
stageDirection: "She opens a mahogany desk drawer and pulls out a magnifying glass.",
npcLine: "Look at the artist's signature in the corner. Does anything seem strange to you?",
options: [
{
text: "That's crazy—the style is amazing, yet I realize the signature paint is still almost fresh!",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A sharp eye! Yes, I painted that signature myself three weeks ago.",
explanation: "'That's crazy!', 'realize', and 'almost' flatter her skill while nudging her to confess."
},
{
text: "I'm a bit confused—it looks like someone painted it by accident.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Nothing on this canvas was painted 'by accident', darling.",
explanation: "'Confused' is accurate, though calling a signature an accident misses the point."
},
{
text: "I'm shocked—you should be ashamed of this fake picture!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "How dare you lecture me in my own home! Guards, throw him out!",
explanation: "Telling her to be 'ashamed' ruins your undercover rapport."
}
]
},
{
stageDirection: "Vivian smiles thinly, realizing you've figured out her secret, and reaches for a silver lighter.",
npcLine: "So you know I painted it. Tell me, collector—what stops me from burning this canvas right now?",
options: [
{
text: "You should be proud of your talent—don't destroy a great work when I still want to buy it.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "You appreciate true skill. Wire the funds, and the painting is yours.",
explanation: "'Proud' appeals to her artistic ego and secures the confession."
},
{
text: "Please don't burn it—I'm excited to hang it in my house.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "I suppose burning good art is a pity. Very well, let's finish the sale.",
explanation: "'Excited' works well, though appealing to her pride is stronger."
},
{
text: "Don't change your mind—you're going to prison!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Prison?! You're a detective! Sets the corner of the canvas ablaze",
explanation: "Threatening her with prison causes her to destroy the evidence immediately."
}
]
}
]
},
// ==========================================
// A2 MON FRI: MISSION 3: THE CROOKED JUDGE (Judge Hawthorne)
// ==========================================
{
id: "a2_m3",
title: "Chambers of Corruption",
characterName: "Judge Hawthorne",
characterRole: "Corrupt Magistrate",
avatar: "images/npc_hawthorne.png",
groups: ["A2 Mon Fri"],
initialSuspicion: 25,
briefing: "Posing as a fixer for the city syndicate, meet Judge Hawthorne in his private chambers after hours to confirm he took a bribe to throw tomorrow's trial.",
steps: [
{
stageDirection: "Judge Hawthorne locks the heavy oak door of his office and adjusts his wire-rimmed glasses.",
npcLine: "Meeting in the courthouse at midnight is dangerous. Why couldn't your boss wait until morning?",
options: [
{
text: "Because the witness changed his mind tonight, so my boss had to make a decision right away.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Yes, that sudden change certainly complicated tomorrow's hearing.",
explanation: "'Changed his mind' and 'make a decision' explain the midnight urgency clearly."
},
{
text: "My boss felt anxious the whole evening and couldn't relax.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Your boss felt 'anxious'? That's no reason to break into my office!",
explanation: "'Anxious' and 'the whole' sound too weak for a midnight break-in."
},
{
text: "Don't be so upset and annoyed—I just came to chat!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Just came to chat?! Who sent an amateur into my chambers?!",
explanation: "Saying you 'just came to chat' destroys your credibility immediately."
}
]
},
{
stageDirection: "The judge pours himself a glass of scotch, his hand trembling slightly as he eyes the briefcase you're carrying.",
npcLine: "The prosecutor has strong bank papers. I'm worried I can't close the case without hurting my reputation.",
options: [
{
text: "Focus on the police search—say the officers broke the rules, and everyone will think your decision is fair.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Brilliant. A police mistake! Nobody can blame me if I follow the rules.",
explanation: "'Focus on' gives him a clean, face-saving excuse."
},
{
text: "I see your problem, Judge, so just assume the bank papers aren't real.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Are you mad? The higher court would remove me in a week!",
explanation: "'I see' and 'assume' fit, but ignoring evidence outright is too risky."
},
{
text: "Stop feeling so much fear—just tell the prosecutor he's a bad opponent!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Call the prosecutor an 'opponent'? You sound completely clueless!",
explanation: "Nonsensical legal advice makes him doubt who sent you."
}
]
},
{
stageDirection: "Hawthorne leans across his desk, tapping a silver letter opener against a stack of legal briefs.",
npcLine: "The mayor is putting pressure on me to leave my job. If this goes wrong, I'm finished.",
options: [
{
text: "Once you help us tomorrow, you'll have a bag full of cash and never have to worry again.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "A quiet retirement on the coast does sound tempting after this winter...",
explanation: "'Full of' appeals directly to his financial security."
},
{
text: "It's a cruel situation, Judge—politicians rarely help their friends.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "I don't need sympathy—I need guarantees!",
explanation: "'Cruel' and 'rarely' are good A2 words, though too passive here."
},
{
text: "You're just old and should stay home and knit instead of working!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Stay home and knit?! Get out of my chambers before I call the guards!",
explanation: "Telling a judge to 'stay home and knit' insults him and kills the deal."
}
]
},
{
stageDirection: "He opens your briefcase, checking the bundles of cash inside before looking back up.",
npcLine: "This is only half of the money. Where is the rest of my payment?",
options: [
{
text: "You'll get the second half right after you make the right decision in court tomorrow. Is that clear?",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Crystal clear. Business is business. You'll have your ruling by noon.",
explanation: "'Is that clear?' confirms the terms firmly and professionally."
},
{
text: "At best, we can pay the rest next week if everything goes well.",
type: "neutral",
suspicionDelta: 25,
points: 150,
npcReply: "Next week?! Tell your boss I want every single dollar tomorrow!",
explanation: "'At best' and 'next week' make the greedy judge angry."
},
{
text: "Don't be annoyed—I'm scatterbrained and left the other bag at home!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Left my money at home?! You're wearing a wire, aren't you?! Bailiff!!",
explanation: "Calling yourself 'scatterbrained' about half a bribe blows your cover."
}
]
},
{
stageDirection: "Hawthorne closes the briefcase and pulls out a stamped court document from his drawer.",
npcLine: "Before I sign this paper, assure me your people won't leave any trace linking me to your boss.",
options: [
{
text: "We already burned the notebook—nobody will ever find out about this meeting.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Good. Here is the signed order. Now leave before the night guard makes his rounds.",
explanation: "'Find out' reassures him completely—mission accomplished!"
},
{
text: "Don't worry, we are very kind and careful with our friends' secrets.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "Careful is better than 'kind'. Take the paper and get out.",
explanation: "'Kind' sounds a bit too soft for gangsters, though he still signs."
},
{
text: "Actually, I'm going to show the notebook to the police so you get into trouble!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Show it to the police?! You ARE a detective! Guards!",
explanation: "Saying you'll get him into 'trouble' with the police blows your cover."
}
]
}
]
},
// ==========================================
// A2 MON FRI: MISSION 4: THE JAZZ CLUB INFORMANT (Miles "Blue" Mercer)
// ==========================================
{
id: "a2_m4",
title: "Midnight at the Blue Note",
characterName: "Miles 'Blue' Mercer",
characterRole: "Jazz Pianist & Street Informant",
avatar: "images/npc_miles.png",
groups: ["A2 Mon Fri"],
initialSuspicion: 20,
briefing: "Meet nervous informant Miles Mercer in a smoky jazz club basement. Calm his paranoia so he hands over the microfilm hidden inside his trumpet case.",
steps: [
{
stageDirection: "Miles stops playing the piano, wipes sweat from his forehead, and glances toward the exit.",
npcLine: "You're late, man. Two guys in dark coats walked in earlier—I'm full of fear!",
options: [
{
text: "Relax, Miles—I looked at them by the bar, and they're just tired travelers getting out of the rain.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Whew... alright. My nerves are shot after three days without sleep.",
explanation: "'Looked at' calms his panic immediately with a simple observation."
},
{
text: "They look a bit suspicious, so let's keep our heads down.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Suspicious?! You're not helping my blood pressure here, pal!",
explanation: "Agreeing they look 'suspicious' only increases his fear."
},
{
text: "Stop acting so frightened—you look really ridiculous!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Ridiculous?! I'm risking my life here! I'm out of here!",
explanation: "Insulting a scared informant destroys his trust in you."
}
]
},
{
stageDirection: "He leans over the piano keys, speaking barely above a whisper while the bass player tunes up.",
npcLine: "After the gang realized someone took their secret list, nobody gets along with me anymore. They know.",
options: [
{
text: "I see how hard this is—hand over the film, and we'll keep you alive and safe tonight.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A safe place to hide sounds like heaven right about now.",
explanation: "'I see' and 'alive' show understanding and promise real protection."
},
{
text: "You have to get over this shock and stay strong.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Get over it?! They're hunting me, detective!",
explanation: "Telling him to 'get over' his fear sounds unsympathetic."
},
{
text: "You should face them in a violent fight instead of hiding!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Fight armed gangsters?! Are you trying to get me killed?",
explanation: "Telling a terrified musician to fight gangsters makes him bolt immediately."
}
]
},
{
stageDirection: "Miles clutches his leather instrument case tightly to his chest.",
npcLine: "Before I give you this microfilm, tell me—did the captain really agree to give me a chance to start over?",
options: [
{
text: "Yes—I believe the captain will keep his word, and you'll be completely free once we check the film.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Okay, okay. That's all I needed to hear.",
explanation: "'Believe' gives him the reassurance he needs."
},
{
text: "I'm relieved he agreed, except for one small condition you have to sign.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "'Except for'?! I'm risking my life for hidden conditions?!",
explanation: "Mentioning 'except for' a hidden condition scares an anxious witness."
},
{
text: "You should be ashamed of yourself—nobody will help you!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Nobody will help me?! Forget the deal, I'm burning the film!",
explanation: "Telling him to be 'ashamed' ruins the deal instantly."
}
]
},
{
stageDirection: "A waiter drops a tray of glasses nearby; Miles flinches violently.",
npcLine: "What was that crash?! Did someone just break down the door?",
options: [
{
text: "Don't let a loud noise distract you—it was just a waiter dropping plates.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Right... deep breath. Just plates. My stomach is in knots.",
explanation: "'Distract' keeps him focused during a false alarm."
},
{
text: "I'm shocked at how noisy this club is, so let's hurry up.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "'Shocked'?! You're making me even more nervous!",
explanation: "Saying you're 'shocked' increases his panic."
},
{
text: "Stop being annoyed—you're acting like a child!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Acting like a child?! Have you lost your mind?!",
explanation: "Insulting him alienates him completely."
}
]
},
{
stageDirection: "Miles finally opens his trumpet case and reaches inside the velvet lining.",
npcLine: "Here it is. Once you walk out that door, what happens to me?",
options: [
{
text: "You'll be very grateful for our plan—my partner is waiting outside in a car to take you somewhere safe.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Bless you, detective. Take the film and nail those guys.",
explanation: "'Grateful' reassures him and completes the mission cleanly."
},
{
text: "Instead of using the front door, slip out through the kitchen quietly.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "Alright, through the kitchen. Here's the film.",
explanation: "'Instead of' gives a usable exit route, though less protective."
},
{
text: "I changed my mind—you're on your own once I take the film!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "You double-crossing snake! Slams the case shut and bolts",
explanation: "Saying 'I changed my mind' causes an instant betrayal."
}
]
}
]
},
// ==========================================
// A2 MON FRI: MISSION 5: THE ROOKIE REPORTER (Clara Bell)
// ==========================================
{
id: "a2_m5",
title: "Off the Record",
characterName: "Clara Bell",
characterRole: "Investigative Photojournalist",
avatar: "images/npc_clara.png",
groups: ["A2 Mon Fri"],
initialSuspicion: 20,
briefing: "Young reporter Clara Bell accidentally photographed the syndicate's getaway driver. Convince her to hand over the negatives before she publishes them and gets targeted.",
steps: [
{
stageDirection: "Clara holds her flashbulb camera defensively, squinting at your trench coat under the streetlamp.",
npcLine: "You're blocking my way to the newspaper office, mister. This gripping photo will make me famous—why should I stop?",
options: [
{
text: "Because printing it tonight is extremely dangerous—the gang will hurt you before morning.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "You think I'm scared of a few threats? Wait... how do you know what's on my film?",
explanation: "'Dangerous' delivers a clear, serious warning that makes her pause."
},
{
text: "I assume you didn't realize who was sitting inside that black car.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "How do you know there's a black car in my photo?! Who are you?",
explanation: "'Assume' and 'realize' give away too much too fast."
},
{
text: "Don't be so scatterbrained—hand over that camera or get into trouble!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Touch my camera and I'll scream for the cops! Steps back",
explanation: "Calling her 'scatterbrained' and threatening her makes you sound like a thug."
}
]
},
{
stageDirection: "She clutches the film roll tightly, glancing at the darkened windows across the street.",
npcLine: "My editor is excited to print this at 6 AM. How do I know you're an honest detective?",
options: [
{
text: "Look at my badge—if I worked for the gang, I wouldn't be trying to talk calmly with you in the rain.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Point taken. Mobsters don't usually stand around talking nicely in the rain.",
explanation: "Calm reasoning builds credibility and trust."
},
{
text: "I have a very honest reputation at the precinct—you can believe me.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Anyone can say they have a good reputation! That proves nothing.",
explanation: "'Honest', 'reputation', and 'believe' are good A2 words, though the argument is weak."
},
{
text: "Stop being so suspicious—you're acting like a cruel opponent!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "If you're going to insult me, stay away from me!",
explanation: "Calling her 'cruel' alienates a potential ally."
}
]
},
{
stageDirection: "Clara's expression softens slightly as she realizes the danger, though her pride still resists.",
npcLine: "I worked the whole week in the cold to get this shot. Giving it up makes me feel really disappointed.",
options: [
{
text: "I know it's hard, Clara—let us arrest him first, and you'll get the exclusive story. We'll be very grateful.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "An exclusive interview with the arrest team? Now that sounds like a fair deal...",
explanation: "'Grateful' and offering an exclusive respect her effort and win her over."
},
{
text: "You should be proud of your work—you'll find another story soon.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Another story soon?! This is the biggest scoop of the year!",
explanation: "'Proud' is nice, but telling her to wait for another story dismisses this one."
},
{
text: "Stop feeling upset—you're just jealous of other reporters!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Nobody talks to me like that! I'm printing it tonight!",
explanation: "Insulting her ruins the rapport you just built."
}
]
},
{
stageDirection: "A black car slows down at the end of the block, its headlights illuminating the wet street.",
npcLine: "Wait a second... that dark sedan has driven past twice. Did someone see my camera flash?",
options: [
{
text: "Yes, they definitely saw it—hide behind this gate before they spot us!",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Good catch! Ducks behind the iron gate beside you",
explanation: "'Gate' and quick thinking keep both of you safe."
},
{
text: "I'm a bit confused by why they're driving so slowly in the rain.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Confused?! They're hunting for me, detective!",
explanation: "Acting 'confused' instead of decisive makes her doubt your instincts."
},
{
text: "That's crazy! Let's stand here and laugh at them if they stop!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Are you crazy?! Turns and bolts down the alley",
explanation: "Reckless behavior makes her panic and run."
}
]
},
{
stageDirection: "As the sedan speeds away, Clara exhales and slowly opens the back of her camera.",
npcLine: "Okay, you saved me. If I give you the film now, promise you won't change your mind about my interview.",
options: [
{
text: "I promise—once we catch him at dawn, your name goes right on the front page. Is that clear?",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Deal, detective. Hands over the film roll Don't forget!",
explanation: "'Is that clear?' seals the partnership and completes the mission."
},
{
text: "I'm delighted to help—you can focus on writing your article tomorrow.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "You better not forget, or I'll print my backup notes. Here's the film.",
explanation: "'Delighted' and 'focus on' work, though less specific."
},
{
text: "Actually, I changed my mind—I'm going to keep this film for myself!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Over my dead body! Snaps the camera shut and runs",
explanation: "Saying 'I changed my mind' destroys all trust immediately."
}
]
}
]
},

// ==========================================
  // A2 MON FRI: MISSION 6: THE ALLEY CAT INFORMANT (Slick Whiskers)
  // ==========================================
  {
    id: "a2_m6",
    title: "Whiskers in the Rain",
    characterName: "Slick Whiskers",
    characterRole: "Alleyway Boss & Night Watch",
    avatar: "images/npc_whiskers.png",
    groups: ["A2 Mon Fri"],
    initialSuspicion: 20,
    briefing: "Meet Slick Whiskers on the rainy rooftops behind the fish market. He saw who dumped the stolen jewelry box into the canal, but he only trades secrets for respect and sharp wits.",
    steps: [
      {
        stageDirection: "Whiskers adjusts his tiny trilby hat, flicks rainwater off his trench coat, and narrows his golden eyes.",
        npcLine: "You're heavy-footed for a night prowler, human. Why are you walking around my alley at this hour?",
        options: [
          {
            text: "A jewel thief ran through here an hour ago, and I'm sure you saw which way he disappeared.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Purr... sharp instincts. Nothing moves in this alley without these eyes seeing it.",
            explanation: "'Disappeared' shows clear detective purpose and respects his sharp eyes."
          },
          {
            text: "I came up here to get over a boring evening at the police station.",
            type: "neutral",
            suspicionDelta: 15,
            points: 150,
            npcReply: "Nobody climbs a fire escape in a storm just because they're bored, pal.",
            explanation: "'Get over' and 'boring' sound like a weak excuse in pouring rain."
          },
          {
            text: "I climbed up here by accident because I felt lonely and upset!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "'Lonely and upset'?! Get off my roof before I scratch your trench coat! *Hisses*",
            explanation: "Sounding 'lonely' and 'upset' makes you look ridiculous to a tough street cat."
          }
        ]
      },
      {
        stageDirection: "He licks a paw nonchalantly while glancing down at a dumpster behind the seafood restaurant.",
        npcLine: "Maybe I saw a guy in a wet overcoat, and maybe I didn't. What's in it for me if I help you?",
        options: [
          {
            text: "I'll be very grateful—I'll bring you an enormous fresh fish from the market at dawn.",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "An enormous fresh fish? Now you're speaking my language, detective.",
            explanation: "'Grateful' and 'enormous' hit the exact right reward for the character."
          },
          {
            text: "If you help me, I'll be kind and let you sleep inside our warm office.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "Sleep at a police station? Do I look like a house pet to you?!",
            explanation: "'Kind' is used well, but offering a shelter insults a street boss."
          },
          {
            text: "That's crazy! I won't pay you anything—don't be so annoyed!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Won't pay me?! Solve your own mystery then! *Turns tail*",
            explanation: "Refusing to pay with 'That's crazy!' ends the negotiation immediately."
          }
        ]
      },
      {
        stageDirection: "Whiskers hops onto a wooden shipping crate, leaning closer to whisper.",
        npcLine: "The guy was full of fear. He dropped a heavy box, looked at the lock, and ran away.",
        options: [
          {
            text: "Did you look at his face closely? Could you tell me what he looked like?",
            type: "ideal",
            suspicionDelta: -10,
            points: 450,
            npcReply: "Very clearly—he had a bright red scar on his wrist and smelled like cheap cigars.",
            explanation: "'Look at' prompts him to share specific visual details."
          },
          {
            text: "I assume he couldn't lift the heavy box while running from the police.",
            type: "neutral",
            suspicionDelta: 10,
            points: 150,
            npcReply: "He heard sirens and panicked—he wasn't lifting anything.",
            explanation: "'Assume' and 'lift' work, though they miss asking for suspect details."
          },
          {
            text: "I don't believe you—you're just a scatterbrained cat making things up!",
            type: "trap",
            suspicionDelta: 45,
            points: 0,
            npcReply: "Nobody calls Slick Whiskers scatterbrained! *Arches back angrily*",
            explanation: "Saying 'I don't believe you' and insulting him ruins all trust."
          }
        ]
      },
      {
        stageDirection: "A distant thunderclap rumbles over the harbor; Whiskers flicks an ear toward the canal.",
        npcLine: "Before he ran off, he threw the box into the water below the bridge. You must act fast!",
        options: [
          {
            text: "I see! I'll call our divers right now so we find the box before it sinks!",
            type: "ideal",
            suspicionDelta: -15,
            points: 450,
            npcReply: "Now that's the spirit of a real investigator.",
            explanation: "'I see' shows immediate understanding and decisive action."
          },
          {
            text: "We'll focus on the canal tomorrow morning after the rain stops.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "By morning that box will be halfway to the ocean!",
            explanation: "Waiting until morning sounds far too slow."
          },
          {
            text: "I'm disappointed—chasing wet boxes is way too boring for me!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Boring?! Why did you climb up here to bother me?! *Hisses angrily*",
            explanation: "Calling the recovery 'boring' makes you sound completely incompetent."
          }
        ]
      },
      {
        stageDirection: "Whiskers tips his tiny hat with one paw before melting back into the shadows.",
        npcLine: "One last tip, human: stay away from the warehouse on 4th Street tonight. Big trouble is waiting there.",
        options: [
          {
            text: "That's a wise warning—instead of going alone, I'll bring backup at dawn.",
            type: "ideal",
            suspicionDelta: -10,
            points: 500,
            npcReply: "Smart human. Don't forget my enormous fish in the morning!",
            explanation: "'Wise' and 'instead of' wrap up the scene smoothly."
          },
          {
            text: "I'll make a decision later about whether to visit that warehouse.",
            type: "neutral",
            suspicionDelta: 15,
            points: 200,
            npcReply: "Don't say I didn't warn you, pal.",
            explanation: "'Make a decision' is fine, though sounding careless makes him skeptical."
          },
          {
            text: "You're full of fear—I'm going to break into that warehouse right now!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "Nine lives wouldn't save you in there! *Vanishes into the dark*",
            explanation: "Mocking his warning ruins your credibility."
          }
        ]
      }
    ]
  },

  // ==========================================
  // A2 MON FRI: MISSION 7: THE FORENSIC CHEMIST (Dr. Aris Thorne)
  // ==========================================
  {
    id: "a2_m7",
    title: "The Bitter Vial",
    characterName: "Dr. Aris Thorne",
    characterRole: "Black-Market Chemist",
    avatar: "images/npc_thorne.png",
    groups: ["A2 Mon Fri"],
    initialSuspicion: 25,
    briefing: "Posing as a desperate syndicate lieutenant, visit underground chemist Dr. Thorne in his hidden lab to identify the rare toxin used to poison the city's district attorney.",
    steps: [
      {
        stageDirection: "Dr. Thorne adjusts his magnifying glass, peering through a bubbling glass bottle without looking up.",
        npcLine: "My secret lab isn't listed anywhere. How did a stranger like you find this place?",
        options: [
          {
            text: "Everyone in the city knows your reputation—even rival chemists envy your skill, and my boss sent me.",
            type: "ideal",
            suspicionDelta: -15,
            points: 400,
            npcReply: "Flattery backed by truth. You've done your homework.",
            explanation: "'Reputation' and 'envy' appeal directly to his scientific pride."
          },
          {
            text: "I rarely visit basements, but I followed in your assistant's footsteps to get here.",
            type: "neutral",
            suspicionDelta: 20,
            points: 150,
            npcReply: "My assistant? I work alone! Who sent you?!",
            explanation: "Inventing a fake assistant makes him paranoid."
          },
          {
            text: "I walked through your open gate by accident while looking for a ballet show!",
            type: "trap",
            suspicionDelta: 50,
            points: 0,
            npcReply: "A ballet show?! You're a cop! *Reaches for a bottle of acid*",
            explanation: "Using a silly excuse about 'a ballet' blows your cover instantly."
          }
        ]
      },
      {
        stageDirection: "Thorne sets down his dropper and points at a locked steel cabinet lined with warning labels.",
        npcLine: "The poison you're asking about works in minutes and leaves zero trace. Why do you need it?",
        options: [
          {
text: "Someone in our crew betrayed the boss, and he wants to punish him without getting into trouble.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Ah, internal security. Discreet and necessary.",
explanation: "'Get into trouble' fits the criminal cover story convincingly."
},
{
text: "I assume it's always wise to keep a bottle full of poison just in case.",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Deadly poison isn't something you buy 'just in case', my friend.",
explanation: "'Assume' and 'full of' are fine, but the reason sounds too vague."
},
{
text: "We want to pour it into the city water—I'm excited to do something violent!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Mass poisoning?! I'm a chemist, not a madman! Get out!",
explanation: "Acting 'excited' about 'violent' mass poisoning scares off even a black-market dealer."
}
]
},
{
stageDirection: "He pulls a small amber bottle from the shelf, holding it up to the dim desk lamp.",
npcLine: "Making this formula takes the whole week—one mistake and the lab explodes. My price is ten thousand.",
options: [
{
text: "We'll gladly pay—I'll be delighted if you confirm you sold a bottle like this last week.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Last week? Yes, I sold two bottles to a man with a silver cane. Why do you ask?",
explanation: "'Delighted' smoothly nudges him into admitting the recent sale."
},
{
text: "Ten thousand is an enormous price, so I'm a bit anxious about the budget.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I don't bargain over rare formulas.",
explanation: "'Enormous' and 'anxious' slow down the interrogation."
},
{
text: "That price is cruel—don't put pressure on me to pay that much!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Calling my price 'cruel' in my own lab?! This meeting is over!",
explanation: "Calling his fee 'cruel' kills the deal immediately."
}
]
},
{
stageDirection: "Thorne suddenly pauses, squinting suspiciously at your question about last week's sale.",
npcLine: "Hold on... why do you care who bought a bottle from me last week? What's going on?",
options: [
{
text: "I realize it sounds strange, Doctor, but our traitor bought poison first—we want to find out if he came to you.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Fair point. He paid in gold coins, so I didn't ask his name.",
explanation: "'Realize' and 'find out' give a believable criminal reason for asking."
},
{
text: "I'm confused—is there a medicine that can keep someone alive if they drink it by accident?",
type: "neutral",
suspicionDelta: 20,
points: 150,
npcReply: "Keep someone alive?! Why would a mobster ask for an antidote?!",
explanation: "Asking how to keep someone 'alive' immediately reveals you're trying to save the victim."
},
{
text: "You're under arrest—you're going to get into serious trouble tonight!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "A cop?! Reaches for the alarm switch",
explanation: "Threatening him prematurely ruins the undercover operation."
}
]
},
{
stageDirection: "Thorne writes down the chemical formula on a slip of paper, keeping one hand near his desk drawer.",
npcLine: "Here is the exact formula. Tell me, how do I know your boss won't try to hurt me after this?",
options: [
{
text: "Because a wise chemist like you is too important—I promise you're completely safe with us. Is that clear?",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Crystal clear. Mutual respect is the best protection. Leave the cash on the table.",
explanation: "'Wise' and 'Is that clear?' reassure him and secure the formula."
},
{
text: "I see why you're worried, but we get along with our partners very well.",
type: "neutral",
suspicionDelta: 5,
points: 200,
npcReply: "See that you do. Now take the paper and leave.",
explanation: "'I see' and 'get along with' work, though slightly less specific."
},
{
text: "Honestly, I assume my boss will decide to shut down your lab tomorrow!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Try it and I'll blow us both up! Throws a smoke flask and escapes",
explanation: "Saying you 'assume' his lab will be shut down ruins the mission."
}
]
}
]
},
// ==========================================
// A2 MON FRI: MISSION 8: THE NIGHT TRAIN BLACKMAILER (Countess Orlova)
// ==========================================
{
id: "a2_m8",
title: "Express to Midnight",
characterName: "Countess Orlova",
characterRole: "Aristocratic Blackmailer",
avatar: "images/npc_orlova.png",
groups: ["A2 Mon Fri"],
initialSuspicion: 25,
briefing: "Aboard the overnight sleeper train, confront Countess Orlova in the dining car and recover the stolen diplomatic letters before the train crosses the border.",
steps: [
{
stageDirection: "The Countess sips tea from fine porcelain as the train rattles through the dark countryside.",
npcLine: "This dining car is for first-class guests only. What brings a detective into my carriage?",
options: [
{
text: "I'm sure you already know who I am—let's focus on those stolen letters.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Direct and clever. Very well, sit down before my tea gets cold.",
explanation: "'Focus on' sets a sharp, confident tone right from the start."
},
{
text: "The second-class car was full of noisy people, so I moved up here.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "A detective doesn't switch carriages just for peace and quiet, monsieur.",
explanation: "'Full of' is used fine, but the excuse sounds too casual."
},
{
text: "You look really upset and embarrassed—I came to see why!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "How terribly rude! Conductor, remove this man at once!",
explanation: "Calling her 'upset' and 'embarrassed' gets you thrown out immediately."
}
]
},
{
stageDirection: "She opens a silver cigarette case, tapping a cigarette lightly on the tablecloth.",
npcLine: "Those secret letters could ruin three powerful ministers. Why shouldn't I sell them to the highest bidder?",
options: [
{
text: "Because blackmailing ministers is a dangerous game that will ruin your reputation forever.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "A dramatic warning, yet... not entirely wrong.",
explanation: "'Dangerous' and 'reputation' deliver a clear, persuasive warning."
},
{
text: "Because stealing letters isn't honest, and you'll feel ashamed later.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Spare me the lecture on being 'honest', detective.",
explanation: "'Honest' and 'ashamed' are good A2 words, but moralizing doesn't sway a blackmailer."
},
{
text: "Because I'm annoyed with you and you're going to get into big trouble!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Annoyed with a Countess? You're pathetic!",
explanation: "Saying you're 'annoyed' makes you look weak and unprofessional."
}
]
},
{
stageDirection: "The train whistle shrieks in the distance; Orlova glances out at the dark pine trees flashing past.",
npcLine: "Suppose I give you the letters. How do I know the police won't arrest me at the border?",
options: [
{
text: "Give me a chance to prove it—if you hand them over quietly now, we'll let you walk away free.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Quiet discretion. That is an offer an aristocrat can accept.",
explanation: "'Give me a chance' clarifies the deal and reassures her."
},
{
text: "We have to make a decision together before the train stops.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I am not putting my freedom in the hands of a maybe!",
explanation: "Leaving her freedom uncertain makes her unwilling to cooperate."
},
{
text: "At best, you'll spend ten years in prison—that's crazy if you think you're going free!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Then I shall burn the letters in the stove right now! Stands up",
explanation: "Threatening her with prison destroys any chance of recovering the letters."
}
]
},
{
stageDirection: "She reaches into her fur muff, her fingers brushing against a wax-sealed envelope.",
npcLine: "One thing still puzzles me. How did you discover I was on this exact night train?",
options: [
{
text: "Your fake passport was almost perfect, except for one small mistake on the date.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "A careless mistake by my forger. How annoying.",
explanation: "'Almost' and 'except for' explain your deduction logically."
},
{
text: "I realized you were here when I looked at your luggage at the station.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "I never carry my own luggage, detective.",
explanation: "Inaccurate detail makes her suspicious of your story."
},
{
text: "You're just too scatterbrained to hide from a clever detective!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "How dare you call me 'scatterbrained'! Guards!",
explanation: "Insulting her intelligence causes an immediate scene."
}
]
},
{
stageDirection: "As the train slows down approaching the border station, Orlova places the sealed envelope on the table.",
npcLine: "You win this round, detective. Take the letters—and keep your word to forget you ever saw me.",
options: [
{
text: "Agreed. Slip off the train instead of walking through the main gate, and you're safe.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Farewell, detective. Slips into the corridor mist as the train halts",
explanation: "'Instead of' and 'gate' give a smart exit tip and complete the mission smoothly."
},
{
text: "I'm relieved we solved this peacefully—have a safe trip.",
type: "neutral",
suspicionDelta: 10,
points: 200,
npcReply: "See that you keep your word. Leaves the envelope and exits",
explanation: "'Relieved' works well, though less tactical."
},
{
text: "Actually, I changed my mind—you're under arrest right now!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Tosses the envelope out the open window into the river Good luck swimming for them!",
explanation: "Saying 'I changed my mind' at the last second makes her destroy the evidence."
}
]
}
]
},
// ==========================================
// A2 MON FRI: MISSION 9: THE UNDERGROUND CASINO BOSS (Bella Fontaine)
// ==========================================
{
id: "a2_m9",
title: "High Stakes at the Mirage",
characterName: "Bella Fontaine",
characterRole: "Underground Casino Owner",
avatar: "images/npc_bella.png",
groups: ["A2 Mon Fri"],
initialSuspicion: 20,
briefing: "Go undercover as a high-rolling gambler at Madame Bella's illegal roulette club to find out which city councilman is paying off massive gambling debts with stolen city funds.",
steps: [
{
stageDirection: "Bella leans over the green velvet roulette table, watching you stack a tower of ivory chips.",
npcLine: "You've been winning every spin for an hour, stranger. Are you just lucky, or are you cheating in my club?",
options: [
{
text: "No tricks, Bella—I'm just having a gripping, exciting night at your table.",
type: "ideal",
suspicionDelta: -15,
points: 400,
npcReply: "Haha! A gambler who knows how to enjoy a streak. Have a drink on the house.",
explanation: "'Gripping' and 'exciting' sound charming and natural for a high roller."
},
{
text: "I rarely lose at games, even when the whole evening feels a bit boring.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "If my tables are 'boring', you can take your money elsewhere.",
explanation: "Calling her casino 'boring' offends the club owner."
},
{
text: "I'm cheating because your wheel is broken—that's crazy!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Cheating in my club?! Boys, throw him in the alley!",
explanation: "Admitting to cheating gets you thrown out immediately."
}
]
},
{
stageDirection: "She signals the bartender for two glasses of bourbon and lowers her voice over the jazz music.",
npcLine: "Big spenders usually want something more than chips. What's your real reason for coming here?",
options: [
{
text: "I want to make friends at City Hall, and I heard one of your regular guests is in serious trouble.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "You have sharp ears. Yes, a certain councilman owes me an enormous amount of money.",
explanation: "Clever cover story that gets her talking about the indebted politician."
},
{
text: "I'm in love with this club and wanted to get along with your regular guests.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Flattery is nice, darling, but what do you really want?",
explanation: "'Be in love with' and 'get along with' are fine, but don't steer her toward the target."
},
{
text: "I'm a detective trying to find out who stole city money!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "A detective?! Presses the hidden alarm button under the bar",
explanation: "Blurting out your real job blows your cover immediately."
}
]
},
{
stageDirection: "Bella glances toward a shadowed VIP booth in the corner where a nervous man in a tuxedo is sweating.",
npcLine: "That councilman keeps losing, and he promised to pay me tomorrow. Should I believe him?",
options: [
{
text: "I wouldn't believe him—unless you hold onto something valuable tonight, he'll disappear by morning.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Exactly what I thought. He already gave me a locked briefcase of city bonds as security.",
explanation: "'Believe' and 'disappear' prompt her to reveal where the stolen bonds are kept."
},
{
text: "I assume he's an honest man who will pay you back tomorrow.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Politicians never pay on time, darling.",
explanation: "Sounding naive makes her dismiss your advice."
},
{
text: "Be kind and forgive his debt—stop being so cruel!",
type: "trap",
suspicionDelta: 45,
points: 0,
npcReply: "Forgive fifty thousand dollars?! Are you out of your mind?!",
explanation: "Telling a ruthless casino boss to be 'kind' makes zero sense."
}
]
},
{
stageDirection: "Suddenly, a loud argument erupts near the entrance as two drunk patrons knock over a table.",
npcLine: "Look at that violent fight by the door! Wait here while my guards throw those troublemakers out.",
options: [
{
text: "I'll stay right here and focus on my drink—don't worry about me.",
type: "ideal",
suspicionDelta: -10,
points: 450,
npcReply: "Stay put, I'll be right back. Walks toward the entrance, leaving her office door open",
explanation: "'Focus on' keeps you low-profile and gives you access to her office."
},
{
text: "Let me help you—I'm athletic and can lift those guys right out the door!",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "I pay big guys to handle fights, darling. Sit down.",
explanation: "Drawing attention to yourself ruins the quiet infiltration."
},
{
text: "I'm full of fear—I'm going to run out the back gate right now!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Running out with my chips? Stop him at the door!",
explanation: "Saying you're 'full of fear' and running makes you look guilty."
}
]
},
{
stageDirection: "Bella returns two minutes later, straightening her bracelet, right after you've photographed the stolen bonds in her office.",
npcLine: "Sorry about the noise. Now, where were we? Are you ready to cash in your chips?",
options: [
{
text: "Actually, hold onto my winnings for tomorrow—I'm delighted to come back and play again.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "A classy high roller. You're welcome at the Mirage anytime.",
explanation: "'Delighted' gives a smooth, natural exit with the evidence secured."
},
{
text: "I'm a bit tired, so I'm going home—keep the chips for next time.",
type: "neutral",
suspicionDelta: 15,
points: 200,
npcReply: "Suit yourself. See you around, stranger.",
explanation: "Works, though sounding excited is more convincing."
},
{
text: "That's it—I'm calling the police to get you into trouble right now!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "In my office?! Boys, lock the doors and grab him!",
explanation: "Threatening her before leaving traps you inside."
}
]
}
]
},
// ==========================================
// A2 MON FRI: MISSION 10: THE MOLE AT HEADQUARTERS (Inspector Sterling)
// ==========================================
{
id: "a2_m10",
title: "Shadow in the Precinct",
characterName: "Inspector Sterling",
characterRole: "Internal Affairs Suspect",
avatar: "images/npc_sterling.png",
groups: ["A2 Mon Fri"],
initialSuspicion: 30,
briefing: "The toughest mission yet: you suspect senior Inspector Sterling is the mole leaking raid schedules to the mob. Corner him in the empty precinct archive without tipping him off too early.",
steps: [
{
stageDirection: "Sterling stands by the metal filing cabinets late at night, holding a folder marked 'CONFIDENTIAL'.",
npcLine: "The archive closed at eight, detective. What are you doing down here after hours?",
options: [
{
text: "I'm trying to focus on some old case files—I didn't expect to see anyone else at midnight.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Working late on cold cases? Dedication is rare these days.",
explanation: "'Focus on' provides a realistic, casual excuse for being in the archive."
},
{
text: "I couldn't sleep, so instead of staying home, I came down to read.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Reading old files at midnight? That's an unusual hobby.",
explanation: "'Instead of' is used fine, though the excuse sounds slightly odd."
},
{
text: "I'm looking for the traitor who ruined our raid—don't try to hide!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Are you accusing a senior inspector in the dark, rookie? Watch your step!",
explanation: "Direct accusation without proof puts him immediately on the defensive."
}
]
},
{
stageDirection: "Sterling casually slips the confidential folder behind a pile of old traffic reports.",
npcLine: "Speaking of leaks, the chief is upset because tonight's raid failed. Why do you think the gang escaped?",
options: [
{
text: "I realized they left ten minutes after the warrant was signed—someone inside told them.",
type: "ideal",
suspicionDelta: -15,
points: 450,
npcReply: "Hmm... only four people in the building knew about that warrant.",
explanation: "'Realized' subtly narrows down the suspect pool without naming him."
},
{
text: "I'm confused—maybe they disappeared by accident right before our cars arrived.",
type: "neutral",
suspicionDelta: 15,
points: 150,
npcReply: "Big gangs don't vanish 'by accident', detective.",
explanation: "'Confused', 'disappeared', and 'by accident' work, though acting naive doesn't press him."
},
{
text: "Stop being annoyed—you clearly forgot to lock the precinct gate!",
type: "trap",
suspicionDelta: 50,
points: 0,
npcReply: "Watch your tone, rookie! Have you lost your mind?",
explanation: "Accusing a senior officer makes him hostile."
}
]
},
{
stageDirection: "Sterling eyes your badge, then glances at the landline telephone on the archive desk.",
npcLine: "You're very sharp for a junior officer. Be careful—digging into internal leaks can get you into serious trouble.",
options: [
{
text: "I see your point, sir, though I won't back down when an honest officer's reputation is at stake.",
type: "ideal",
suspicionDelta: -10,
points: 500,
npcReply: "Stubborn, aren't you? Just remember whose side you're on.",
explanation: "'I see' and 'reputation' show quiet courage while keeping things professional."
},
{
text: "I'm not full of fear, Inspector—I'm only doing my job.",
type: "neutral",
suspicionDelta: 10,
points: 150,
npcReply: "Courage won't save you from politics, kid.",
explanation: "'Full of fear' is safe, slightly rigid."
},
{
text: "You should be ashamed of yourself, Sterling—you're the traitor!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "That's it—you're suspended for disrespect! Hand over your badge!",
explanation: "Insulting a senior officer gets you suspended on the spot."
}
]
},
{
stageDirection: "You notice fresh green ink on Sterling's fingers—the exact same ink used to stamp the leaked raid map.",
npcLine: "Why are you looking at my hands, detective? Did you see something?",
options: [
{
text: "Nothing important, sir—I just looked at the ink and realized I need to clean my own pen.",
type: "ideal",
suspicionDelta: -15,
points: 500,
npcReply: "Yes, these old office pens always leak. Now lock up when you're done.",
explanation: "'Looked at' and 'realized' deflect his suspicion while locking in the clue."
},
{
text: "That's crazy—that green ink looks just like the stamp on the leaked raid map!",
type: "neutral",
suspicionDelta: 25,
points: 150,
npcReply: "Quickly hides hands in pockets I was fixing a broken pen! Mind your own business!",
explanation: "Pointing out the clue directly alerts him so he starts covering his tracks."
},
{
text: "I'm shocked! Now I'm going to find out everything about your betrayal!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Draws his service revolver Step away from the door, detective!",
explanation: "Overly dramatic confrontation triggers a standoff before backup arrives."
}
]
},
{
stageDirection: "Sterling walks toward the archive exit, pausing with his hand on the heavy steel door.",
npcLine: "One last piece of advice: stay away from the chief's office tomorrow morning. He hates wild stories.",
options: [
{
text: "Is that clear? Yes, sir—have a quiet night, and I'll finish up here shortly.",
type: "ideal",
suspicionDelta: -10,
points: 550,
npcReply: "Goodnight, detective. Exits the archive, unaware you already grabbed the hidden folder",
explanation: "Calm, disciplined closing lets him walk out while you secure the evidence!"
},
{
text: "Actually, I think the chief will be proud of what I found tonight.",
type: "neutral",
suspicionDelta: 20,
points: 200,
npcReply: "Then you're making a grave mistake. Slams the door and hurries away",
explanation: "Warning him gives him a head start to flee, though you still have the folder."
},
{
text: "You're going to get into huge trouble tomorrow morning, Sterling!",
type: "trap",
suspicionDelta: 55,
points: 0,
npcReply: "Pulls the fire alarm to create chaos and escapes with the folder",
explanation: "Taunting him lets him grab the folder and escape in the confusion."
}
]
}
]
}
];







