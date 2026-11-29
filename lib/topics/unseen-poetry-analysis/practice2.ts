import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Protocol, Imagery Decoding & Structural Craft (10 Qs)
  // =========================================================================
  {
    id: "unseen-poetry-analysis-p3",
    title: "Written Paper 3 — Protocol, Imagery Decoding & Structural Craft",
    questions: [
      {
        id: "unseen-poetry-analysis-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "first-read-protocol",
        marks: 2,
        question:
          "Read these unseen lines spoken by an ambitious town planner:\n\n*\"I paved the old duck-pond into sixty tidy bays;*\n*Progress needs straight white lines, not tangled reeds.\"*\n\nExplain the contrast between the **speaker's** attitude and the **poet's** attitude toward this redevelopment. [2 marks]",
        hints: [
          "Identify how the fictional planner (the speaker) views paving over wildlife for neat parking bays.",
          "Explain how the poet uses irony and sterile phrasing ('sixty tidy bays', 'straight white lines') to expose soulless arrogance.",
        ],
        markScheme: [
          {
            point: "Identifies the speaker's proud, smug or dismissive attitude celebrating rigid efficiency over living nature.",
            keywords: ["smug", "proud", "arrogant", "dismiss", "boast", "efficiency", "callous"],
          },
          {
            point: "Explains the poet's ironic, critical stance condemning soulless modernisation that erases natural vitality.",
            keywords: ["ironic", "irony", "critiqu", "condemn", "expos", "soulless", "sterile", "satir"],
          },
        ],
        modelAnswer:
          "The planner speaker adopts a smug, dismissive tone, boasting that replacing living 'tangled reeds' with 'sixty tidy bays' proves sensible progress. By contrast, the poet adopts a sharply ironic stance, letting the cold, sterile obsession with painted concrete condemn reckless urban arrogance that destroys natural life.",
        commonError:
          "Confusing the dramatic speaker with the poet by writing 'the poet thinks tidy car parks are better than messy ponds', missing the ironic gap between persona and writer.",
      },
      {
        id: "unseen-poetry-analysis-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "first-read-protocol",
        marks: 2,
        question:
          "Read this fresh unseen couplet spoken by a retired baker:\n\n*My alarm stays silent now, yet four a.m. still wakes my wrists*\n*to knead pale air beside the quiet stove.*\n\nA student writes: *\"The speaker feels sad and happy.\"* Replace *'sad'* and *'happy'* with **two precise, exam-grade tone adjectives** and justify each with an embedded micro-quotation. [2 marks]",
        hints: [
          "Upgrade 'sad' to a nuanced word for quiet, bittersweet longing over a life's routine now vanished ('quiet stove', 'knead pale air').",
          "Upgrade 'happy' to a word capturing tender devotion, wistful attachment, or enduring muscle memory ('still wakes my wrists').",
        ],
        markScheme: [
          {
            point: "Replaces 'sad' with a nuanced tone adjective (e.g. wistful, elegiac, poignant, melancholic) justified by absence/emptiness ('pale air', 'quiet stove').",
            keywords: ["wistful", "elegiac", "poignant", "melanchol", "longing", "absence", "emptiness"],
          },
          {
            point: "Replaces 'happy' with a nuanced tone adjective (e.g. tender, affectionate, devoted, nostalgic) justified by enduring craft/habit ('wakes my wrists', 'knead').",
            keywords: ["tender", "affection", "devot", "nostalg", "craft", "muscle", "habit", "enduring"],
          },
        ],
        modelAnswer:
          "Instead of flat 'sad', the speaker sounds wistful and elegiac as the empty gesture to 'knead pale air' beside a 'quiet stove' registers the quiet absence of a lifelong trade. Rather than 'happy', the tone feels deeply tender and devoted: the phrasing 'wakes my wrists' implies affectionate muscle memory that lovingly refuses to forget decades of daily craft.",
        commonError:
          "Keeping vague everyday adjectives like 'upset' or 'nice' instead of deploying nuanced Year 9 tone vocabulary rooted closely in short micro-quotations.",
      },
      {
        id: "unseen-poetry-analysis-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "decoding-imagery-ambiguity",
        marks: 3,
        question:
          "Read this unseen couplet about an unanswered letter:\n\n*My folded note sat on your desk, a paper moth*\n*pinned silent underneath the cold brass lamp.*\n\nUsing the **Tenor–Vehicle Formula (`V → Q → T → A`)**, decode the metaphor *'a paper moth pinned silent'* with tentative phrasing. [3 marks]",
        hints: [
          "Name the Tenor (the folded note/letter) and the Vehicle (a pinned paper moth).",
          "List literal qualities of a pinned moth (delicate wings, drawn toward light, trapped motionless as a specimen) and transfer them onto the unanswered note.",
          "Add a Layer 2 reading using tentative phrasing ('arguably', 'simultaneously implies') examining 'cold brass lamp' or emotional vulnerability.",
        ],
        markScheme: [
          {
            point: "Correctly identifies the Tenor (the speaker's folded note/letter) and Vehicle (a pinned paper moth).",
            keywords: ["tenor", "vehicle", "specimen", "delicate", "fragil"],
          },
          {
            point: "Transfers literal Vehicle qualities (fragility, trapped immobility, longing drawn to light) onto the speaker's vulnerable message.",
            keywords: ["trapped", "vulnerab", "helpless", "motionless", "captive", "unanswered", "silenced"],
          },
          {
            point: "Explores layered meaning with tentative academic phrasing ('arguably', 'implies', 'suggests') linking to emotional coldness or scrutiny ('cold brass lamp').",
            keywords: ["arguably", "implies", "suggests", "scrutiny", "indifferen", "alternatively", "simultaneously"],
          },
        ],
        modelAnswer:
          "Here the Tenor is the speaker's unanswered 'folded note', described through the Vehicle of a 'paper moth' pinned beneath a lamp. Literally, a pinned moth is delicate, fragile, and trapped motionless like a preserved specimen; transferring those qualities implies the speaker's honest confession feels helpless and silenced once exposed. Arguably, placing it under a 'cold brass lamp' simultaneously suggests clinical scrutiny and chilly emotional indifference, leaving tenderness pinned down instead of welcomed.",
        commonError:
          "Paraphrasing literally ('the note looks white like an insect under a desk light') instead of transferring literal Vehicle Qualities onto the emotional power dynamic.",
      },
      {
        id: "unseen-poetry-analysis-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "decoding-imagery-ambiguity",
        marks: 3,
        question:
          "Read this fresh unseen quatrain:\n\n**After the Hailstorm**\n*Sharp pellets cracked the greenhouse panes,*\n*clipped bruised stems cleanly from the vine —*\n*then soft mist settled smooth across*\n*the silver silence of the glass.*\n\nAnalyse how the acoustic shift from **plosives** in lines 1–2 to **sibilance** in lines 3–4 mirrors the changing atmosphere. [3 marks]",
        hints: [
          "Quote specific harsh plosives in lines 1–2 (/p, k, b, t, d/ in 'pellets cracked', 'clipped bruised') and connect their percussive snap to hail damaging fragile plants.",
          "Identify the volta ('— then') launching hushed sibilance (/s/ in 'soft mist settled smooth', 'silver silence').",
          "Prove from context why sibilance here feels soothing or eerily hushed rather than sinister.",
        ],
        markScheme: [
          {
            point: "Analyses harsh plosives ('pellets cracked', 'clipped bruised') aurally enacting sharp percussive impact and violent botanical damage.",
            keywords: ["plosive", "percuss", "impact", "violent", "snap", "hammer", "harsh", "damage"],
          },
          {
            point: "Identifies the structural/tonal volta ('— then') pivoting from chaotic assault into hushed stillness.",
            keywords: ["volta", "pivot", "shift", "dash", "stillness", "calm", "aftermath"],
          },
          {
            point: "Links context-dependent sibilance ('soft mist settled smooth', 'silver silence') to soothing, hushed or eerily tranquil calm.",
            keywords: ["sibilan", "hushed", "sooth", "tranquil", "whisper", "quiet", "eerie"],
          },
        ],
        modelAnswer:
          "In the opening couplet, crisp plosives across 'pellets cracked' and 'clipped bruised' fire percussive acoustic snaps that audibly mimic hail hammering glass and severing delicate vines with harsh force. Pivoting across the dash volta onto 'then', that violent percussion yields abruptly to hushed sibilance ('soft mist', 'settled smooth', 'silver silence'). Grounded in the calm aftermath, these gliding /s/ sounds evoke a soothing yet arguably eerie blanket of quiet settling softly over ruined growth.",
        commonError:
          "Writing 'the sibilance creates an evil snake sound' automatically without noticing the peaceful aftermath imagery, or claiming plosives merely 'make the lines stand out'.",
      },
      {
        id: "unseen-poetry-analysis-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "unseen-structure-form",
        marks: 3,
        question:
          "Read these unseen lines about learning to swim:\n\n*She kicked away from tile and shallow rail*\n*and reached through bright blue length without a pause —*\n*then felt the floor drop out beneath her heel.*\n\nExplain how **enjambment** and the **line-end dash** work together to enact confidence turning into sudden alarm. [3 marks]",
        hints: [
          "Link the unpunctuated run-on across line 1 into line 2 ('rail / and reached') directly to smooth gliding momentum and fearless confidence.",
          "Show how the dash after 'pause —' abruptly ruptures that effortless glide right at the moment she reaches deep water.",
          "Comment on the heavy end-stopped full stop at 'heel.' grounding the sudden shock.",
        ],
        markScheme: [
          {
            point: "Links enjambment ('rail / and reached') to smooth forward momentum, effortless gliding, or swelling confidence leaving safety.",
            keywords: ["enjamb", "momentum", "glide", "forward", "confiden", "effortless", "spill"],
          },
          {
            point: "Analyses the line-end dash ('pause —') snapping that momentum abruptly to enact sudden shock or alarm as depth opens.",
            keywords: ["caesura", "dash", "ruptur", "snap", "shock", "alarm", "abrupt", "halt"],
          },
          {
            point: "Comments on the closing end-stopped line/verbs ('drop out', 'heel.') conveying sudden vulnerability or loss of grounding.",
            keywords: ["vulnerab", "end-stop", "ground", "support", "vanish", "depth", "plunge", "finality"],
          },
        ],
        modelAnswer:
          "Initially, smooth enjambment across 'shallow rail / and reached' propels the clause effortlessly onward, physically enacting the swimmer's fearless glide away from safety as confidence builds. That unbroken momentum is snapped dead by the sharp line-end dash immediately after 'pause —', mimicking the exact instant panic strikes when deep water replaces solid footing. Closing cleanly on an end-stopped full stop at 'heel.' leaves the swimmer hanging in sudden vulnerability with all familiar support vanished.",
        commonError:
          "Writing generic structural clichés ('enjambment makes the poem flow nicely and the dash makes the reader pause') without connecting layout to swimming momentum and sudden shock.",
      },
      {
        id: "unseen-poetry-analysis-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "unseen-structure-form",
        marks: 3,
        question:
          "Read the opening and closing lines from an unseen poem titled **The Ferry Pier**:\n\n**Stanza 1:** *We leaned against the salt-grey rail and watched the ferries glide.*\n**Final stanza:** *I lean against the salt-grey rail and watch the ferries glide.*\n\nAnalyse how this **altered refrain** conveys both quiet loss and enduring devotion. [3 marks]",
        hints: [
          "Pinpoint BOTH exact grammatical changes: plural 'We' → singular 'I' AND past tense 'leaned / watched' → present tense 'lean / watch'.",
          "Explain what shrinking 'We' into 'I' reveals without needing melodramatic statements of grief.",
          "Explain what keeping 'salt-grey rail' and 'ferries glide' unchanged in present tense implies about ritual and constancy.",
        ],
        markScheme: [
          {
            point: "Identifies the pronoun shift ('We' → 'I') exposing quiet solitude, bereavement, or separation.",
            keywords: ["pronoun", "solitud", "alone", "bereav", "separat", "loss", "singular"],
          },
          {
            point: "Identifies the tense shift ('leaned/watched' → 'lean/watch') showing an ongoing present-day habit keeping memory alive.",
            keywords: ["tense", "present", "ongoing", "habit", "ritual", "alive", "continu"],
          },
          {
            point: "Explains the poignant contrast between unchanged setting ('salt-grey rail', 'ferries glide') and human absence, signalling understated devotion.",
            keywords: ["unchanged", "constan", "devot", "understat", "poignant", "endur", "indifferen"],
          },
        ],
        modelAnswer:
          "The altered refrain distils profound bereavement into two surgical grammatical shifts. First, contracting the plural pronoun 'We' into singular 'I' quietly strips companionship away, revealing acute solitude without melodrama. Second, shifting from past verbs ('leaned', 'watched') into ongoing present tense ('lean', 'watch') signals a tender daily ritual keeping shared memory alive. Leaving the 'salt-grey rail' and gliding ferries utterly unchanged intensifies the poignant contrast between an enduring world and unspoken human devotion.",
        commonError:
          "Calling the refrain 'simple repetition for emphasis' while failing to spot BOTH exact shifts — pronoun ('We' → 'I') and verb tense (past → present).",
      },
      {
        id: "unseen-poetry-analysis-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "decoding-imagery-ambiguity",
        marks: 4,
        question:
          "Read this fresh unseen stanza describing students entering an examination hall:\n\n*Rows of desks wait like anchored hulls;*\n*compass needles tremble inside every chest*\n*while ink blurs the horizon into fog —*\n*yet steady hands still find the rudder's grip.*\n\nAnalyse how the poet uses a **maritime semantic field** and the **volta** to explore pressure and composure. [4 marks]",
        hints: [
          "Gather the cohesive sea-voyage cluster ('anchored hulls', 'compass needles', 'horizon', 'fog', 'rudder').",
          "Unpack 'anchored hulls' and 'compass needles tremble' to reveal isolated tension and disorientation.",
          "Identify the volta ('— yet') shifting from dizzying anxiety ('fog') into calm agency.",
          "Zoom into 'rudder's grip' showing active self-direction overcoming fear.",
        ],
        markScheme: [
          {
            point: "Identifies the sustained maritime/nautical semantic field ('anchored hulls', 'compass', 'horizon', 'rudder') elevating an exam into a perilous voyage.",
            keywords: ["semantic", "maritime", "nautical", "voyage", "sea", "cluster", "extended"],
          },
          {
            point: "Unpacks opening tension through 'anchored hulls' (isolated vessels waiting) and/or 'compass needles tremble' (internalised panic or lost bearings).",
            keywords: ["isolat", "tremble", "anxiet", "panic", "disorient", "bearing", "nervous"],
          },
          {
            point: "Identifies the volta ('— yet') pivoting from blinded dread ('fog') toward calm self-mastery.",
            keywords: ["volta", "yet", "pivot", "shift", "composur", "mastery", "control"],
          },
          {
            point: "Zooms into 'steady hands' and 'rudder's grip' to explain purposeful agency steering cleanly through pressure.",
            keywords: ["rudder", "steer", "agency", "direction", "purpose", "resilien", "calm"],
          },
        ],
        modelAnswer:
          "Through a cohesive maritime semantic field ('anchored hulls', 'compass', 'horizon', 'rudder'), the poet elevates an ordinary school test into a solitary sea voyage. Comparing desks to 'anchored hulls' portrays students as isolated vessels bracing before launch, while 'compass needles' that tremble inside the chest vividly evoke internalised anxiety and racing hearts when pressure blurs clarity into 'fog'. Pivoting across the dash volta onto 'yet', however, the mood steadies from disorientation into composed determination. Grasping 'the rudder's grip' conveys purposeful agency, suggesting calm focus lets students steer cleanly through uncertainty.",
        commonError:
          "Explaining only one isolated simile ('desks are like boats') instead of tracking how the sustained semantic field develops across the volta from panic to self-direction.",
      },
      {
        id: "unseen-poetry-analysis-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "unseen-structure-form",
        marks: 4,
        question:
          "Read this fresh unseen poem:\n\n**Empty Music Room**\n*Bows rest unrosined near slack strings,*\n*the upright lid shut stiff and strong;*\n*no brass sustains a bright full chord,*\n*just scuff-marks left where stands once scarred.*\n\n*Sheets tilt across one lonely stand,*\n*still waiting for a guiding hand.*\n\n*Only dust holds the final note.*\n\nAnalyse how **stanza contraction, rhyme shifts, and the isolated closing line** enact fading harmony. [4 marks]",
        hints: [
          "Track the visual collapse on the page: 4-line quatrain → 2-line couplet → 1-line isolated monostich.",
          "Spot Stanza 1's jarring half-rhymes ('strings / strong', 'chord / scarred') refusing clean musical harmony.",
          "Contrast that discord with Stanza 2's tender full couplet ('stand / hand') evoking longing for human touch.",
          "Analyse how surrounding white space around the final monostich ('Only dust holds the final note.') enacts lingering silence.",
        ],
        markScheme: [
          {
            point: "Tracks stanza contraction (quatrain → couplet → monostich) visually mirroring sound and human activity dwindling away.",
            keywords: ["contract", "shrink", "dwindl", "quatrain", "couplet", "monostich", "narrow"],
          },
          {
            point: "Analyses Stanza 1's half-rhymes ('strings/strong', 'chord/scarred') creating acoustic dissonance that withholds full musical chime.",
            keywords: ["half-rhyme", "slant", "dissonan", "discord", "unease", "unresolv", "jar"],
          },
          {
            point: "Explains Stanza 2's full rhyming couplet ('stand/hand') briefly restoring tender resonance and poignant longing for the absent player.",
            keywords: ["tender", "longing", "absent", "player", "touch", "chime", "brief"],
          },
          {
            point: "Analyses the isolated closing monostich surrounded by white space, unpacking the ambiguous metaphor 'dust holds the final note'.",
            keywords: ["white space", "isolat", "silenc", "dust", "linger", "absence", "arguably"],
          },
        ],
        modelAnswer:
          "The poem's architecture visibly dies away like fading resonance, contracting steadily from a four-line quatrain to a couplet and finally an isolated monostich. In Stanza 1, jarring half-rhymes ('strings / strong' and 'chord / scarred') deliberately withhold satisfying musical harmony, acoustically enacting instruments left silent and worn. Briefly, Stanza 2 restores a gentle full rhyme ('stand / hand'), evoking tender longing for the missing musician's touch. Ending on an isolated single line wrapped in stark white space amplifies quiet emptiness: arguably, saying 'dust holds' the closing note implies silence itself tenderly preserves vanished music.",
        commonError:
          "Missing the half-rhymes in Stanza 1 by writing 'the poem rhymes in pairs throughout', or failing to connect the visual shrinkage on the page to fading sound.",
      },
      {
        id: "unseen-poetry-analysis-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "first-read-protocol",
        marks: 4,
        question:
          "Read this fresh unseen six-line poem:\n\n**Lost Property Box**\n*Odd scarlet mittens, one scratched brass flute,*\n*a raincoat labelled in faded biro ink —*\n*small orphans heaped inside a plastic crate.*\n*Yet every Friday at the closing bell,*\n*small fingers rummage hopeful through the pile*\n*to claim a stray piece of their vanished week.*\n\nRun the full **5-Minute Protocol (`T–L–S–V–T`)**, explaining the title, literal situation, nuanced tonal shift at the volta, and deeper theme. [4 marks]",
        hints: [
          "Title & Literal Story: connect 'Lost Property Box' literally to forgotten school items piled in a crate until Friday pickup.",
          "Speaker & Opening Tone: notice the poignant metaphor 'small orphans' evoking tender, wistful sympathy for abandoned objects.",
          "Volta: locate 'Yet every Friday' shifting tone into warm, hopeful reunion.",
          "Deeper Theme: what universal human idea about childhood, memory, or holding onto passing time sits in 'claim a stray piece of their vanished week'?",
        ],
        markScheme: [
          {
            point: "Explains the title and literal story accurately (forgotten school belongings collected in a crate until children search it on Friday afternoon).",
            keywords: ["school", "forgotten", "belonging", "crate", "friday", "rummage", "search"],
          },
          {
            point: "Names a nuanced opening tone (wistful, tender, sympathetic) linked to discarded items cast as 'small orphans'.",
            keywords: ["wistful", "tender", "sympath", "orphan", "abandon", "neglect", "poignant"],
          },
          {
            point: "Identifies the volta ('Yet') tracking the shift toward warm, hopeful or joyful rediscovery.",
            keywords: ["volta", "yet", "hopeful", "warm", "reunion", "shift", "eager"],
          },
          {
            point: "Articulates a conceptual deeper theme about childhood, attachment, or rescuing fragments of fleeting time ('vanished week').",
            keywords: ["childhood", "fleeting", "memory", "passing", "time", "reclaim", "attach"],
          },
        ],
        modelAnswer:
          "On the surface, 'Lost Property Box' depicts forgotten school belongings — mittens, a brass flute, a raincoat — piled inside a hallway crate until pupils search through it every Friday afternoon. In lines 1–3, the tone is tender and wistful, personifying discarded belongings as 'small orphans' to evoke gentle sympathy for neglected everyday treasures. At the volta 'Yet', mood lifts into warm, eager anticipation as children search hopefully for what went missing. On a deeper conceptual level, reclaiming 'a stray piece' of a 'vanished week' reflects humanity's poignant urge to rescue small tangible fragments from fast-passing time.",
        commonError:
          "Treating 'Lost Property Box' purely as a funny list of messy school gear while missing the deeper emotional theme compressed inside 'small orphans' and 'vanished week'.",
      },
      {
        id: "unseen-poetry-analysis-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "unseen-structure-form",
        marks: 5,
        question:
          "Read this complete fresh unseen poem:\n\n**At the Boarding Gate**\n*I check your passport twice and smooth your sleeve;*\n*my voice stays level as the final call.*\n*We talk of train times, coats, the rain you leave —*\n*safe, ordinary bricks to build a wall.*\n\n*You lift your rucksack past the velvet cord.*\n*I smile and wave until you clear the bend,*\n*then grip the plastic seat without a word*\n*where tidy manners break and grief can spend.*\n\nAnalyse how the poet uses **regular form, imagery, caesura, and ending tension** to portray suppressed grief. [5 marks]",
        hints: [
          "Comment on the ironic contrast between rigid regular ABAB quatrains / neat end-stopped lines and intense hidden grief.",
          "Unpack the Vehicle Qualities of 'safe, ordinary bricks to build a wall' (protective barrier vs emotional confinement).",
          "Analyse the tonal and physical threshold at Stanza 2 ('past the velvet cord') and the sharp contrast between 'smile and wave' and 'grip the plastic seat'.",
          "Zoom into the closing line's shift ('tidy manners break and grief can spend') plus the final chime ('bend / spend').",
          "Weave tentative academic phrasing ('arguably', 'implies') throughout instead of feature-spotting.",
        ],
        markScheme: [
          {
            point: "Analyses the ironic tension between strict symmetrical ABAB quatrains / controlled end-stopped lines and intense suppressed emotion.",
            keywords: ["quatrain", "abab", "regular", "contain", "ironic", "suppress", "cage", "rigid"],
          },
          {
            point: "Unpacks the metaphor 'ordinary bricks to build a wall' showing small talk used as a fragile emotional defence against crying.",
            keywords: ["bricks", "wall", "barrier", "defence", "small talk", "shield", "protect"],
          },
          {
            point: "Analyses the shift across Stanza 2 ('velvet cord', contrast between outward 'smile and wave' and desperate physical 'grip').",
            keywords: ["velvet", "threshold", "outward", "grip", "desperat", "mask", "composure"],
          },
          {
            point: "Zooms into the closing line's release ('tidy manners break', 'grief can spend') and/or enjambment from line 6–8 letting pent-up feeling finally spill.",
            keywords: ["break", "release", "spend", "enjamb", "spill", "exhaust", "shatter"],
          },
          {
            point: "Explores nuanced ambiguity or reader insight using tentative academic phrasing ('arguably', 'implies', 'suggests').",
            keywords: ["arguably", "implies", "suggests", "ambigu", "cost", "restraint", "simultaneously"],
          },
        ],
        modelAnswer:
          "Across two impeccably symmetrical ABAB quatrains, the poet stages an ironic tension between rigid poetic walls and overflowing private sorrow. In Stanza 1, poised end-stopped lines and the clipped comma caesuras of 'train times, coats, the rain you leave' mirror disciplined self-control while the metaphor of everyday chatter as 'ordinary bricks' forming 'a wall' implies small talk acts defensively as a fragile shield holding tears back. Crossing the threshold of the 'velvet cord' in Stanza 2 sharpens the divide between public performance ('smile and wave') and private agony: running on past line 6's comma, the sentence drops composure into the desperate physical verb 'grip'. Finally, the closing line lets 'tidy manners break', while the ambiguous verb 'spend' arguably conveys both aching emotional cost and exhausted relief once polite restraint finally dissolves.",
        commonError:
          "Assuming the neat ABAB rhyme scheme means the poem feels calm and cheerful, instead of spotting how orderly form visually mirrors emotional repression until line 8 breaks open.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Timed Essay Craft, Ambiguity & Exam Simulation (10 Qs)
  // =========================================================================
  {
    id: "unseen-poetry-analysis-p4",
    title: "Written Paper 4 — Timed Essay Craft, Ambiguity & Exam Simulation",
    questions: [
      {
        id: "unseen-poetry-analysis-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "writing-high-band-unseen",
        marks: 2,
        question:
          "Read this unseen line about an industrial town at dawn:\n\n*Fog bandaged every broken chimney pot.*\n\nA student writes: *\"The poet uses a metaphor 'bandaged' which puts a vivid image in the reader's mind and makes them want to read on.\"*\n\nDiagnose the **main exam weakness**, then rewrite the point as **one sharp analytical sentence** unpacking connotations of *'bandaged'*. [2 marks]",
        hints: [
          "Name the weakness: feature-spotting plus empty universal filler ('vivid image', 'makes them want to read on') with zero connotation zoom.",
          "Unpack literal qualities of 'bandaged' (medical healing, tender wrapping, hiding a wound) transferred onto 'broken chimney pot' with a tentative verb.",
        ],
        markScheme: [
          {
            point: "Diagnoses feature-spotting and/or generic reader-effect filler ('vivid image', 'read on') lacking specific connotation analysis.",
            keywords: ["feature-spot", "feature spot", "generic", "filler", "connotation", "vague", "unpack"],
          },
          {
            point: "Rewrites concisely using tentative phrasing to unpack medical/protective connotations of 'bandaged' softening or concealing urban decay.",
            keywords: ["heal", "wound", "tender", "conceal", "decay", "suggests", "implies", "arguably"],
          },
        ],
        modelAnswer:
          "The student's weakness is feature-spotting paired with generic filler ('vivid image', 'read on') that never unpacks any word connotations. Upgraded sentence: Describing mist as having 'bandaged' each ruined chimney conveys tender medical care, arguably implying nature gently wraps and conceals scarred industrial decay.",
        commonError:
          "Replacing 'vivid image' with another empty praise word like 'powerful descriptive metaphor' instead of actually unpacking medical healing and concealment.",
      },
      {
        id: "unseen-poetry-analysis-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "writing-high-band-unseen",
        marks: 2,
        question:
          "Read this fresh unseen quatrain:\n\n**Rain on Canvas**\n*Wet nylon sags beneath the mountain squall;*\n*cold gusts test every peg along the ridge.*\n*Yet zipped inside, our brass stove hums low gold —*\n*a palm-sized sun defying all the dark.*\n\nWrite a crisp **2-sentence conceptual thesis introduction** (zero technique shopping lists!) answering: *How does the poet present shelter against nature?* [2 marks]",
        hints: [
          "Sentence 1: state a conceptual big idea contrasting hostile mountain scale with tiny intimate warmth.",
          "Sentence 2: chart the emotional/tonal shift across the poem from threatened vulnerability to quiet defiance/comfort.",
        ],
        markScheme: [
          {
            point: "Presents a clear conceptual big idea framing modest human shelter as intimate resilience against vast hostile weather (no technique checklist).",
            keywords: ["resilien", "hostil", "intimate", "vast", "fragil", "sanctuar", "warmth", "contrast"],
          },
          {
            point: "Charts the poem's tonal/emotional shift from exposed unease or vulnerability to cosy, quiet defiance.",
            keywords: ["shift", "vulnerab", "unease", "defian", "comfort", "reassur", "arc"],
          },
        ],
        modelAnswer:
          "In 'Rain on Canvas', the poet presents shelter not as grand fortress strength, but as fragile, intimate warmth holding steady against vast hostile weather. Tracing a clear tonal shift from exposed vulnerability beneath the storm to quiet, cosy defiance inside the tent, the poem celebrates humble resilience glowing within overwhelming darkness.",
        commonError:
          "Opening with a technique shopping list ('In this essay I will analyse metaphors, caesura, and rhyme in Rain on Canvas') instead of leading with a conceptual thesis.",
      },
      {
        id: "unseen-poetry-analysis-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "decoding-imagery-ambiguity",
        marks: 3,
        question:
          "Read this unseen couplet about looking into an inherited antique mirror:\n\n*Its silver glass gives back my mother's eyes —*\n*a gentle gift, or quiet warning in the frame.*\n\nAnalyse how the poet crafts **productive ambiguity** across both contrasting readings using tentative academic phrasing. [3 marks]",
        hints: [
          "Explore Layer 1 ('gentle gift'): comforting family continuity, love, and treasured heritage living on in the speaker's reflection.",
          "Explore Layer 2 ('quiet warning in the frame'): subtle dread of inheriting ageing, unspoken sadness, or being trapped inside family expectation ('frame').",
          "Connect both layers smoothly using tentative connectors ('On one level... yet alternatively / simultaneously...').",
        ],
        markScheme: [
          {
            point: "Analyses Layer 1 ('gentle gift') as comforting heritage, tender continuity, or enduring maternal presence.",
            keywords: ["comfort", "heritage", "continuit", "tender", "belong", "presence", "blessing"],
          },
          {
            point: "Analyses Layer 2 ('quiet warning', 'frame') as anxiety over ageing, inherited fate, or feeling boxed/trapped by resemblance.",
            keywords: ["dread", "anxiet", "trapped", "fate", "ageing", "confine", "expectation", "unease"],
          },
          {
            point: "Uses mature tentative phrasing ('arguably', 'alternatively', 'simultaneously', 'implies') to hold both interpretations in productive tension.",
            keywords: ["arguably", "alternatively", "simultaneously", "implies", "suggests", "ambigu", "tension"],
          },
        ],
        modelAnswer:
          "The poet creates rich productive ambiguity by suspending family resemblance between consolation and quiet unease. On one level, calling the reflection a 'gentle gift' evokes tender continuity, suggesting the speaker treasures enduring maternal presence inside her own face. Yet alternatively, describing those eyes as a 'quiet warning' locked inside a 'frame' arguably implies subtle anxiety about ageing or feeling confined by inherited fate, refusing to reduce family identity to simple comfort.",
        commonError:
          "Forcing one rigid meaning ('the speaker definitely hates looking like her mother') instead of exploring how both tender gratitude and quiet apprehension coexist inside the couplet.",
      },
      {
        id: "unseen-poetry-analysis-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "writing-high-band-unseen",
        marks: 3,
        question:
          "An unseen poem titled **Outgrown Coat** describes packing away a child's winter jacket and discovering one shiny dry chestnut tucked deep inside its stitched pocket, ending: *\"the sleeves stop short, yet autumn fits my palm.\"*\n\nA student ends their essay: *\"To sum up, the poet uses imagery, rhyme, and caesura very effectively to show growing up and make the poem nice.\"*\n\nDiagnose **two specific flaws**, then write a **sharp 2-sentence conceptual closing judgement** linking the ending back to the title. [3 marks]",
        hints: [
          "Flaw 1: recycling a dull technique list ('imagery, rhyme, and caesura'); Flaw 2: vague praise ('very effectively', 'make the poem nice') with no thematic insight.",
          "Sentence 1 of your rewrite: step back to the poet's wider message about growing up and childhood memory.",
          "Sentence 2: connect 'sleeves stop short' / 'autumn fits my palm' directly back to the title 'Outgrown Coat'.",
        ],
        markScheme: [
          {
            point: "Diagnoses two specific flaws (recycled technique shopping list AND vague evaluation like 'effectively'/'nice' with no thematic insight).",
            keywords: ["technique", "list", "vague", "praise", "generic", "filler", "nice"],
          },
          {
            point: "Delivers a conceptual human judgement about growing up leaving physical clothes behind while preserving emotional memory.",
            keywords: ["ultimately", "memory", "childhood", "physical", "preserv", "endur", "grow"],
          },
          {
            point: "Explicitly links the closing image ('sleeves stop short' / 'fits my palm') back to the title ('Outgrown Coat') with resonant finality.",
            keywords: ["title", "outgrown", "palm", "chestnut", "reframe", "contrast", "paradox"],
          },
        ],
        modelAnswer:
          "This weak conclusion commits two classic flaws: it recycles a dull technique list ('imagery, rhyme, and caesura') and relies on empty praise ('very effectively', 'nice') without evaluating human meaning. Stronger closing judgement: Ultimately, 'Outgrown Coat' suggests that although childhood bodies inevitably leave familiar garments behind, sensory memory refuses to shrink away. By setting sleeves that 'stop short' against a chestnut that still 'fits my palm', the poet leaves readers with the quiet paradox that we outgrow sizes without ever outgrowing wonder.",
        commonError:
          "Rewriting the conclusion by merely repeating Paragraph 1's opening quotation rather than zooming out to a reflective final verdict linked back to the title.",
      },
      {
        id: "unseen-poetry-analysis-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "writing-high-band-unseen",
        marks: 4,
        question:
          "Read this fresh unseen five-line poem:\n\n**Dawn Fisherman**\n*Before the harbour wakes, he casts pale line*\n*into black mirror water, still as slate,*\n*and waits while mist unravels from the buoys —*\n*then silver breaks the surface in a flash*\n*and turns grey stillness into living light.*\n\nWrite ONE **top-band integrated WHAT–HOW–WHY paragraph** (blending language AND structure) answering: *How does the poet present patience and sudden wonder?* [4 marks]",
        hints: [
          "Open with a conceptual WHAT topic sentence contrasting quiet, colourless patience with sudden radiant transformation.",
          "Embed micro-quotations analysing monochrome stillness ('black mirror', 'still as slate', 'mist unravels').",
          "Integrate structure: track the slow enjambed waiting across lines 1–3 snapping at the dash volta ('— / then') into rapid brightness.",
          "Zoom into 'silver breaks' and 'living light' with tentative phrasing explaining why wonder feels earned.",
        ],
        markScheme: [
          {
            point: "Opens with a sharp conceptual claim linking patient quiet watchfulness to sudden luminous reward (no technique-led opener).",
            keywords: ["patien", "stillness", "watchful", "transform", "wonder", "reward", "monochrome"],
          },
          {
            point: "Embeds and unpacks opening stillness/colourless imagery ('black mirror', 'slate', or 'unravels').",
            keywords: ["mirror", "slate", "unravel", "muted", "hushed", "drab", "serene"],
          },
          {
            point: "Integrates structural craft (unhurried enjambment in lines 1–3 pivoting sharply across the dash volta '— / then').",
            keywords: ["enjamb", "dash", "volta", "pivot", "caesura", "pace", "sudden"],
          },
          {
            point: "Zooms into closing radiant diction ('silver breaks', 'flash', 'living light') using tentative verbs to capture sudden vitality.",
            keywords: ["silver", "flash", "vital", "radiant", "arguably", "implies", "suggests", "earned"],
          },
        ],
        modelAnswer:
          "Throughout 'Dawn Fisherman', the poet portrays patient stillness not as dull emptiness, but as the hush that makes sudden wonder electric. Initially, unhurried enjambment glides across lines 1 to 3 while muted monochrome images — 'black mirror' and 'still as slate' — suspend the harbour in glassy quiet as mist slowly 'unravels'. Pivoting sharply across the dash volta onto 'then', the sudden explosive verb 'breaks' shatters that muted surface with a kinetic 'flash' of silver. Transforming drab grey into 'living light' arguably implies that nature's rarest beauty reveals itself only to those disciplined enough to wait silently in the dark.",
        commonError:
          "Splitting language and structure into disconnected sentences ('First there is a simile. Also there is a dash.') instead of showing how the dash volta physically unleashes the sudden flash of light.",
      },
      {
        id: "unseen-poetry-analysis-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "unseen-structure-form",
        marks: 4,
        question:
          "Read this fresh unrhymed **free-verse** unseen poem:\n\n**City Tree**\n*Concrete seals its collar tight around the trunk;*\n*exhaust coats every narrow leaf in grit,*\n*and sirens rattle past its iron grille.*\n\n*Yet each March, unseen beneath the kerb,*\n*pale roots widen one hairline crack*\n\n*until green answers stone.*\n\nUsing the **3-Beat Structural Arc** (Opening Frame → Pivot → Closing Compression), analyse how the poet creates disciplined structure **without any rhyme scheme**. [4 marks]",
        hints: [
          "Beat 1 (Stanza 1): note the dense 3-line block with heavy end-stopping mirroring concrete claustrophobia ('seals its collar tight').",
          "Beat 2 (Stanza 2): locate the volta ('Yet each March') shifting beneath the surface where hidden roots push back.",
          "Beat 3 (Cross-stanza enjambment + isolated closing line): note how 'hairline crack // until green answers stone' leaps over blank white space into four crisp victorious words.",
          "Avoid claiming free verse has 'no structure' — prove how layout enacts resistance!",
        ],
        markScheme: [
          {
            point: "Analyses Beat 1 (Stanza 1's dense end-stopped tercet + claustrophobic imagery like 'seals its collar tight') establishing urban confinement.",
            keywords: ["confin", "claustrophob", "collar", "trap", "end-stop", "dense", "suffocat"],
          },
          {
            point: "Analyses Beat 2 (Stanza 2's volta 'Yet' shifting focus underground to patient hidden force widening a 'hairline crack').",
            keywords: ["volta", "yet", "underground", "hidden", "crack", "patient", "push"],
          },
          {
            point: "Analyses cross-stanza enjambment leaping across blank white space ('hairline crack // until') mimicking roots physically breaking through concrete.",
            keywords: ["enjamb", "white space", "gap", "break", "leap", "cross-stanza", "breach"],
          },
          {
            point: "Analyses Beat 3's compressed four-word closing monostich ('until green answers stone.') delivering epigrammatic quiet defiance.",
            keywords: ["monostich", "compress", "four-word", "defian", "verdict", "victorious", "short"],
          },
        ],
        modelAnswer:
          "Even without rhyme or fixed metre, 'City Tree' uses free-verse architecture like physical choreography. Beat 1 locks urban suffocation inside a dense, heavily end-stopped tercet where concrete 'seals its collar tight', visually boxing the tree behind pavement and iron. At Beat 2, the seasonal volta 'Yet each March' drops beneath the street into a leaner two-line stanza as hidden roots quietly pry open a 'hairline crack'. Crucially, cross-stanza enjambment pushes right across the white gap into Beat 3's stark closing monostich, 'until green answers stone.' — visually cracking the page open to deliver quiet, triumphant defiance in four spare words.",
        commonError:
          "Writing 'the poem has no structure because it is unrhymed free verse', missing stanza contraction, cross-stanza enjambment, and the punchy isolated final line.",
      },
      {
        id: "unseen-poetry-analysis-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "decoding-imagery-ambiguity",
        marks: 4,
        question:
          "Read Robert Frost's complete public-domain poem *Fire and Ice* (1920):\n\n*Some say the world will end in fire,*\n*Some say in ice.*\n*From what I've tasted of desire*\n*I hold with those who favor fire.*\n*But if it had to perish twice,*\n*I think I know enough of hate*\n*To say that for destruction ice*\n*Is also great*\n*And would suffice.*\n\nAnalyse how Frost uses **extended metaphor, casual understatement, and shrinking closing lines** to convey chilling irony about human destruction. [4 marks]",
        hints: [
          "Unpack the twin metaphors: 'fire' paired with passionate, consuming 'desire', and 'ice' paired with cold, calculating 'hate'.",
          "Notice the volta ('But if it had to perish twice') shifting from fiery passion to frozen hostility.",
          "Zoom into deceptively casual, polite phrasing ('I hold with', 'Is also great', 'would suffice') creating dark understatement.",
          "Link the abruptly shortened final two lines ('Is also great / And would suffice.') and crisp rhyme ('ice / suffice') to icy finality.",
        ],
        markScheme: [
          {
            point: "Unpacks the twin metaphors linking scorching 'fire' to consuming 'desire' and freezing 'ice' to cold, rigid 'hate'.",
            keywords: ["desire", "passion", "consum", "hate", "cold", "metaphor", "freezing"],
          },
          {
            point: "Identifies the volta ('But') pivoting from violent fiery passion toward equally lethal icy resentment.",
            keywords: ["volta", "but", "pivot", "shift", "lethal", "resent", "twice"],
          },
          {
            point: "Analyses chilling understatement and conversational tone ('tasted', 'also great', 'would suffice') creating sardonic dark irony.",
            keywords: ["understat", "casual", "conversational", "irony", "sardonic", "chill", "polite"],
          },
          {
            point: "Links the clipped, shrinking final two lines and tight rhyme ('ice / suffice') to blunt, merciless finality.",
            keywords: ["short", "shrink", "clipped", "rhyme", "finality", "blunt", "snap"],
          },
        ],
        modelAnswer:
          "Frost compresses cosmic apocalypse into human psychology through twin elemental metaphors: scorching 'fire' embodies consuming 'desire', while after the volta 'But', numbing 'ice' embodies cold, unforgiving 'hate'. Rather than using melodramatic horror, the speaker adopts eerily casual, conversational understatement — noting what he has 'tasted' and remarking politely that ice 'Is also great' — creating sardonic irony that makes global ruin sound chillingly routine. Compressing the final two lines down to clipped four-syllable beats locked by the sharp chime 'ice / suffice' snaps the poem shut with cold, matter-of-fact finality.",
        commonError:
          "Reading 'Is also great' literally as cheerful praise instead of recognising Frost's dark understatement and sardonic irony.",
      },
      {
        id: "unseen-poetry-analysis-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "writing-high-band-unseen",
        marks: 5,
        question:
          "Read this complete fresh unseen exam poem:\n\n**The Lighthouse Keeper's Ledger**\n*Page after page in neat blue ink he logged*\n*each gale force, fog-bell hour, and passing hull —*\n*a tidy fortress built against the dark.*\n\n*Yet on the final margin, crooked pencil marks*\n*count swallows resting on the lantern rail,*\n*and note how violet broke across the foam.*\n\n*The glass turns automatic now; no keeper climbs the stair —*\n*still margin birds outshine the measured storms.*\n\nImagine you have 5 minutes to plan a 40-minute essay on: *How does the poet present duty and human wonder?* Write a **conceptual thesis**, a **3-paragraph arc plan** (Opening / Volta / Closing integrating language + structure), and a **closing link back to the title**. [5 marks]",
        hints: [
          "Thesis: capture the contrast between disciplined official duty ('neat blue ink', 'tidy fortress') and tender private awe ('crooked pencil marks', 'violet').",
          "Para 1 plan: Stanza 1's ordered tercet + maritime ledger imagery ('neat blue ink', 'tidy fortress') establishing strict vigilance.",
          "Para 2 plan: Stanza 2's volta ('Yet') + shift from pen to 'crooked pencil' noticing living beauty ('swallows', 'violet').",
          "Para 3 plan: Stanza 3's long line split by a semicolon + dash caesura contrasting cold automation with enduring human tenderness ('outshine').",
          "Closing link: explain how the ending reframes what truly belongs in 'The Lighthouse Keeper's Ledger'.",
        ],
        markScheme: [
          {
            point: "Presents a focused conceptual thesis contrasting disciplined official duty against intimate, unmeasured human wonder (zero technique list).",
            keywords: ["thesis", "duty", "wonder", "disciplin", "contrast", "intimate", "arc"],
          },
          {
            point: "Plans Para 1 (Opening): integrates Stanza 1's ordered tercet/triadic list with defensive imagery ('neat blue ink', 'tidy fortress').",
            keywords: ["para 1", "opening", "fortress", "ink", "order", "tercet", "vigilan"],
          },
          {
            point: "Plans Para 2 (Volta): tracks 'Yet' shifting into spontaneous private awe ('crooked pencil', 'swallows', 'violet').",
            keywords: ["para 2", "volta", "yet", "pencil", "swallow", "violet", "spontaneous"],
          },
          {
            point: "Plans Para 3 (Closing): integrates Stanza 3's structural collapse/caesura (semicolon + dash) with automation vs 'outshine' ambiguity.",
            keywords: ["para 3", "closing", "automatic", "caesura", "dash", "outshine", "couplet"],
          },
          {
            point: "Links the closing image back to the title ('Ledger'), arguing emotional memory outweighs official record-keeping.",
            keywords: ["title", "ledger", "record", "outweigh", "reframe", "human", "endur"],
          },
        ],
        modelAnswer:
          "Thesis: In 'The Lighthouse Keeper's Ledger', the poet suggests that while disciplined duty guards against external storms, quiet unrecorded moments of human wonder give a life its truest light, shifting from rigid order to poignant endurance. Para 1 (Opening): Examine Stanza 1's steady tercet and triadic list ('gale force, fog-bell hour, and passing hull') alongside 'neat blue ink' and 'tidy fortress', showing record-keeping as psychological armour against darkness. Para 2 (Volta): Track the pivot 'Yet' shifting into Stanza 2's 'crooked pencil' and living imagery ('swallows', 'violet'), revealing spontaneous private awe escaping strict columns. Para 3 (Closing): Integrate Stanza 3's contraction into an uneven couplet split by a sharp semicolon and dash ('automatic now; ... stair —') with the closing metaphor 'outshine', exploring how human warmth resists cold mechanical replacement. Closing Link: Returning to the title 'Ledger', the final line implies a human life's real accounting lives not inside official storm columns, but in the tender pencil notes written in the margins.",
        commonError:
          "Planning three paragraphs grouped by disconnected techniques ('Para 1: Metaphors; Para 2: Colour; Para 3: Punctuation') instead of tracking the poem's chronological arc from Stanza 1 to the title-linked ending.",
      },
      {
        id: "unseen-poetry-analysis-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "writing-high-band-unseen",
        marks: 5,
        question:
          "Re-read Stanzas 2 and 3 of **The Lighthouse Keeper's Ledger**:\n\n*Yet on the final margin, crooked pencil marks*\n*count swallows resting on the lantern rail,*\n*and note how violet broke across the foam.*\n\n*The glass turns automatic now; no keeper climbs the stair —*\n*still margin birds outshine the measured storms.*\n\nWrite **two concise integrated WHAT–HOW–WHY paragraphs**: Paragraph 1 analysing Stanza 2's volta and lexical contrast; Paragraph 2 analysing Stanza 3's punctuation, automation, and the layered closing metaphor *'margin birds outshine the measured storms'*. [5 marks]",
        hints: [
          "Para 1: open with a conceptual topic sentence (not a device name!), zoom into 'crooked pencil' vs earlier official ink, and unpack 'swallows' + 'violet'.",
          "Para 2: integrate Stanza 3's mid-line semicolon and line-end dash ('now; ... stair —') showing human absence replaced by cold machinery.",
          "Zoom into the pivot 'still' and the luminous verb 'outshine' contrasting emotional radiance with 'measured storms'.",
          "Include tentative phrasing ('arguably', 'simultaneously implies') to explore productive ambiguity in the final line.",
        ],
        markScheme: [
          {
            point: "Para 1 opens conceptually and tracks Stanza 2's volta ('Yet') pivoting from disciplined duty to intimate spontaneous wonder.",
            keywords: ["volta", "yet", "spontaneous", "intimate", "wonder", "duty", "shift"],
          },
          {
            point: "Para 1 zooms into concrete connotations of 'crooked pencil' (informal, human, hurried) and/or sensory beauty ('swallows', 'violet').",
            keywords: ["crooked", "pencil", "informal", "human", "hurried", "violet", "delicate"],
          },
          {
            point: "Para 2 integrates Stanza 3's structure (semicolon/dash caesura and/or couplet drop) enacting sterile mechanical replacement ('automatic now').",
            keywords: ["semicolon", "dash", "caesura", "automatic", "mechan", "sterile", "absence"],
          },
          {
            point: "Para 2 analyses the final pivot 'still' and metaphor 'outshine' elevating delicate tenderness above 'measured storms'.",
            keywords: ["still", "outshine", "radian", "luminous", "measured", "triumph", "endur"],
          },
          {
            point: "Explores layered ambiguity using tentative academic phrasing ('arguably', 'simultaneously', 'implies') on memory outlasting progress.",
            keywords: ["arguably", "simultaneously", "implies", "suggests", "ambigu", "progress", "memory"],
          },
        ],
        modelAnswer:
          "At the stanza-two volta, official discipline softens into quiet, unguarded tenderness. Pivoting on 'Yet', the shift to 'crooked pencil' immediately connotes informal, human spontaneity — hurried notes jotted purely for private delight rather than maritime duty. Recording fragile 'swallows' and 'violet' breaking across sea foam reveals a keeper whose heart remains open to fleeting grace even inside lonely vigil.\n\nIn the closing couplet, sleek modern progress threatens to erase that human presence, yet memory stubbornly resists. Splitting line 7 with a blunt semicolon ('automatic now;') and an abrupt closing dash ('stair —') visually separates sterile machinery from the vanished keeper's footsteps. Pivoting across the dash onto 'still', the luminous verb 'outshine' casts tiny 'margin birds' as brighter than official 'measured storms', arguably implying both that gentle noticing outlives mechanical efficiency and, simultaneously, that human vulnerability leaves a warmer beacon than any automated lamp.",
        commonError:
          "Summarising what happens in Stanzas 2 and 3 without zooming into single-word contrasts ('crooked', 'automatic', 'outshine') or ignoring the semicolon and dash caesura.",
      },
      {
        id: "unseen-poetry-analysis-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "writing-high-band-unseen",
        marks: 6,
        question:
          "Read this complete fresh unseen exam poem:\n\n**Evening Train Through Flooded Fields**\n*All week the swollen river climbed the hedge*\n*and drowned the narrow bridleway in silt;*\n*we pressed cold foreheads to the rattling glass,*\n*watching submerged fence-posts mark old bounds.*\n\n*Then dusk tipped copper straight across the flood —*\n*where mud had stood, a wide sky suddenly lay*\n*bright at our wheels, as if the earth itself*\n*had lent its ruined fields to hold the stars.*\n\nAnswer this Year 9 End-of-Year exam prompt with a complete **structured mini-essay** (Conceptual Thesis → Opening → Volta & Structure → Closing Ambiguity → Reflective Judgement): *How does the poet present loss and unexpected beauty in 'Evening Train Through Flooded Fields'?* [6 marks]",
        hints: [
          "Conceptual Thesis: state the big idea (destruction unexpectedly transformed into wonder) and tonal arc (dismay → awestruck reverence).",
          "Opening (Stanza 1): unpack destructive personification ('climbed', 'drowned'), bleak confinement ('cold foreheads', 'rattling glass'), and lost order ('submerged fence-posts').",
          "Volta & Structure (Stanza 2): track 'Then', the vivid dash ('flood —'), and spilling enjambment across lines 6–8 mimicking water opening into reflected sky.",
          "Closing Image & Ambiguity: zoom into 'lent its ruined fields to hold the stars' using tentative phrasing ('arguably', 'simultaneously') — generosity/grace alongside acknowledged ruin ('ruined').",
          "Closing Judgement: link the final image back to the title without repeating a technique list.",
        ],
        markScheme: [
          {
            point: "Opens with a clear conceptual thesis capturing the tension between rural devastation and sudden radiant beauty across the poem's tonal shift.",
            keywords: ["thesis", "devastat", "transform", "dismay", "reveren", "awe", "shift"],
          },
          {
            point: "Analyses Stanza 1's destructive imagery ('drowned', 'silt', 'submerged fence-posts') and/or detached passenger gloom ('cold foreheads', 'rattling glass').",
            keywords: ["drowned", "submerged", "gloom", "bleak", "boundar", "erasure", "detached"],
          },
          {
            point: "Identifies Stanza 2's volta ('Then') and vibrant light/colour shift ('tipped copper', 'wide sky') reversing earlier dull mud.",
            keywords: ["volta", "then", "copper", "radiant", "luminous", "revers", "warmth"],
          },
          {
            point: "Integrates structural craft (Stanza 1's heavy end-stop vs Stanza 2's dash and sweeping enjambment across lines 6–8 mirroring vast reflection).",
            keywords: ["enjamb", "dash", "caesura", "end-stop", "sweep", "expans", "mirror"],
          },
          {
            point: "Unpacks closing productive ambiguity in 'lent its ruined fields to hold the stars' with tentative phrasing (generous wonder coexisting with real ruin).",
            keywords: ["lent", "generos", "ruined", "arguably", "simultaneously", "implies", "ambigu"],
          },
          {
            point: "Closes with a reflective final judgement linking the ending's wonder back to the title ('Evening Train Through Flooded Fields') without technique-listing.",
            keywords: ["ultimately", "title", "flooded", "train", "passing", "transien", "grace"],
          },
        ],
        modelAnswer:
          "In 'Evening Train Through Flooded Fields', the poet portrays environmental loss not solely as bleak destruction, but as an unexpected mirror capable of revealing sudden celestial grace. Shifting cleanly from dismayed confinement to hushed reverence, the poem discovers transcendent beauty right inside ruined ground.\n\nIn the opening quatrain, relentless personification casts the river as an invasive force that 'climbed' and 'drowned' familiar paths under dull 'silt', erasing human order as 'submerged fence-posts' disappear. Pressing 'cold foreheads' against 'rattling glass' traps the commuters in detached gloom, sealed neatly by Stanza 1's heavy end-stopped full stop.\n\nAt Stanza 2, however, the temporal volta 'Then' ignites a dramatic tonal and visual reversal as dusk spills molten 'copper' over grey mud. Breaking across the revealing dash ('flood —'), sweeping enjambment carries lines 6 through 8 seamlessly past every line edge, physically enacting the cramped carriage gaze expanding outward into a 'wide sky' gleaming beneath the wheels.\n\nClosing with the tender personification that earth 'lent its ruined fields' to cradle starlight unlocks rich productive ambiguity. On one level, the generous verb 'lent' suggests serene, selfless grace transforming disaster into skyward reflection; yet simultaneously, retaining the candid adjective 'ruined' arguably implies that sudden beauty consoles without erasing genuine loss.\n\nUltimately, 'Evening Train Through Flooded Fields' reminds readers that human grief and fleeting wonder often inhabit the very same landscape. Returning to the title's passing evening journey, the poet leaves us suspended between drowned boundaries and reflected stars — affirming how a brief shift of light can sanctify even broken ground.",
        commonError:
          "Writing a one-sided summary claiming the flood turns 'completely happy' at the end, missing the bittersweet tension retained in 'ruined fields', or neglecting to integrate Stanza 2's sweeping enjambment with its imagery.",
      },
    ],
  },
];
