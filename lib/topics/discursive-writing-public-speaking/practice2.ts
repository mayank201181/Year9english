import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Discursive Architecture, Rhetorical Craft & Stage Openings
  // =========================================================================
  {
    id: "discursive-writing-public-speaking-p3",
    title: "Written Paper 3 — Discursive Architecture, Rhetorical Craft & Stage Openings",
    questions: [
      {
        id: "discursive-writing-public-speaking-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "discursive-essay-structure",
        marks: 2,
        question:
          "Explain **two** key differences between a **high-band discursive essay** and a **one-sided persuasive rant** (referring to goal, register, or treatment of opposing views).",
        hints: [
          "Compare what each form tries to accomplish from paragraph one through to the conclusion.",
          "Contrast measured tentative register and steel-manning against emotive shouting and ignoring rival views.",
        ],
        modelAnswer:
          "First, whereas a one-sided persuasive piece tries to push readers toward a single fixed stance immediately using emotive, passionate language, a discursive essay adopts a calm, measured, academic register (using tentative qualifiers like *arguably* and *on balance*) to examine multiple viewpoints before reaching a reasoned verdict. Second, while one-sided persuasion ignores or mocks rival positions, discursive writing carefully steel-mans the strongest opposing arguments before evaluating and weighing them fairly.",
        markScheme: [
          {
            point: "Contrasts overall goal or register (measured, academic, tentative exploration before a weighed verdict vs pushing one fixed side emotively)",
            keywords: ["measured", "tentative", "academic", "weigh", "multiple", "arguably", "verdict", "calm"],
          },
          {
            point: "Contrasts treatment of counter-arguments (steel-manning the strongest opposing view fairly vs dismissing or mocking it)",
            keywords: ["steel-man", "steelman", "strongest", "evaluat", "dismiss", "mock", "fairly"],
          },
        ],
        commonError:
          "Claiming a discursive essay 'never takes a side' or 'has no opinion at the end' — balanced discursive essays still synthesise a sharp, qualified verdict in the conclusion.",
      },
      {
        id: "discursive-writing-public-speaking-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "aristotelian-rhetoric",
        marks: 2,
        question:
          "Explain why relying solely on **Logos** (only data and statistics) or solely on **Pathos** (only emotional stories) weakens a Year 9 speech compared with calibrating Aristotle's full rhetorical triangle.",
        hints: [
          "Explain how an audience reacts to a speech filled purely with cold numbers versus one filled purely with emotion.",
          "Connect both back to why Ethos, Pathos, and Logos work best together.",
        ],
        modelAnswer:
          "A speech built exclusively on statistics feels cold, dry, and emotionally distant, leaving listeners unmoved even if the numbers are accurate. Conversely, relying purely on emotional storytelling without verifiable logic or proof risks sounding manipulative and unsubstantiated; combining trustworthy Ethos with grounded data and restrained empathy aligns the audience's trust, mind, and heart.",
        markScheme: [
          {
            point: "Explains the weakness of Logos alone (feels cold, abstract, or emotionally unengaging despite accuracy)",
            keywords: ["cold", "dry", "distant", "unmoved", "abstract", "detached", "care"],
          },
          {
            point: "Explains the weakness of Pathos alone (feels manipulative, unverified, or unsupported without proof/logic)",
            keywords: ["manipulative", "unsubstantiated", "unverified", "proof", "logic", "ethos", "empathy"],
          },
        ],
        commonError:
          "Merely defining Ethos, Pathos, and Logos separately without explaining *why* relying on one pillar in isolation fails to persuade an audience.",
      },
      {
        id: "discursive-writing-public-speaking-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        marks: 3,
        question:
          'Define a **comma splice**, explain why placing only a comma before **`therefore`** creates one, and rewrite this broken sentence in **two different grammatically valid ways**:\n\n*"Community gardens cool dense estates, therefore, councils should fund rooftop beds."*',
        hints: [
          "Explain what both halves of the sentence are (two complete independent clauses) and clarify that `therefore` is NOT a FANBOYS coordinating conjunction.",
          "Repair using two distinct options from the Punctuation Power Scale (for example, `; therefore,` plus either a full stop or a comma + FANBOYS like `, so`).",
        ],
        modelAnswer:
          "A comma splice occurs when two complete independent clauses are joined by nothing stronger than a bare comma. Because `therefore` is a conjunctive adverb rather than one of the seven FANBOYS coordinating conjunctions, putting a comma before it fails to separate two full sentences cleanly. Valid repair 1 replaces the comma with a semicolon before `therefore`: 'Community gardens cool dense estates; therefore, local councils should fund rooftop beds.' Valid repair 2 uses a comma plus a FANBOYS conjunction: 'Community gardens cool dense estates, so councils should fund rooftop beds.'",
        markScheme: [
          {
            point: "Defines a comma splice accurately (joining two independent clauses / complete sentences with only a comma) and notes `therefore` is a conjunctive adverb, not FANBOYS",
            keywords: ["independent", "conjunctive", "fanboys", "complete", "coordinating"],
          },
          {
            point: "Provides one accurate repair using a semicolon or full stop before `therefore` (e.g. `; therefore,` or `. Therefore,`)",
            keywords: ["; therefore", ". therefore", "semicolon", "full stop"],
          },
          {
            point: "Provides a second distinct valid repair (e.g. comma + FANBOYS `, so` or a full stop / semicolon without `therefore`)",
            keywords: [", so ", "; councils", ". councils", "because community"],
          },
        ],
        commonError:
          "Moving the semicolon to the wrong side (`, therefore;`) or keeping `, therefore,` untouched while changing only the vocabulary.",
      },
      {
        id: "discursive-writing-public-speaking-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        marks: 4,
        question:
          'Motion: *"Should secondary schools make learning a second language compulsory until age sixteen?"*\n\nA classmate writes: *"People against compulsory languages are just lazy and expect the whole world to speak English."*\n\nName the **logical flaw** in your classmate\'s line, then write a mature **CAR** (Concede–Analyse–Rebut) counter-argument paragraph that **steel-mans** the opposition before pivoting into a reasoned rebuttal.',
        hints: [
          "Identify the exact fallacy of attacking a foolish caricature instead of real arguments.",
          "In your CAR paragraph, concede a genuine serious concern (such as timetable pressure on struggling learners or freeing space for STEM/arts), pivot formally ('Nevertheless' / 'Conversely'), and weigh why compulsory language study still carries greater value (or propose a qualified compromise).",
        ],
        modelAnswer:
          "Flaw: The classmate commits a straw-man fallacy by mocking critics as 'lazy' instead of engaging their genuine concerns. CAR paragraph: Admittedly, opponents of compulsory languages raise a reasonable practical point: students with literacy difficulties or strong ambitions in engineering and visual arts may experience frustration when forced into high-stakes language exams, squeezing hours needed for core subjects. Nevertheless, early fluency strengthens cognitive flexibility, cultural empathy, and global career mobility far beyond any single translation app. Consequently, retaining structured language study until sixteen — while offering practical conversational pathways alongside academic exams — preserves inclusion without forfeiting vital global skills.",
        markScheme: [
          {
            point: "Correctly diagnoses the classmate's line as a straw-man fallacy / caricature",
            keywords: ["straw man", "straw-man", "strawman", "caricature"],
          },
          {
            point: "Opens the CAR concession with a formal marker (admittedly, granted, proponents/opponents) steel-manning a genuine rival concern (timetable strain, literacy needs, specialist pathways)",
            keywords: ["admittedly", "granted", "reasonable", "practical", "frustration", "timetable", "literacy", "squeezing", "passion"],
          },
          {
            point: "Pivots clearly using a formal contrast discourse marker (nevertheless, however, conversely, yet)",
            keywords: ["nevertheless", "however", "conversely", "nonetheless", "yet"],
          },
          {
            point: "Rebuts or qualifies with deeper principled weight (cognitive benefits, cultural empathy, global communication, or a practical hybrid pathway)",
            keywords: ["cognitive", "empathy", "cultural", "global", "conversational", "pathways", "communication", "flexibility", "outweigh"],
          },
        ],
        commonError:
          "Forgetting to name the straw-man fallacy first, or writing a fake concession ('Admittedly, some narrow-minded people dislike languages') that still mocks opponents.",
      },
      {
        id: "discursive-writing-public-speaking-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        marks: 3,
        question:
          'Compare two Pathos lines written for a speech on **urban tree loss**:\n- **Draft A:** *"Every warm afternoon, elderly neighbours drag plastic stools into the narrow shadow of a single surviving rain tree outside Block 14."*\n- **Draft B:** *"Heartless developers are brutally murdering Mother Nature while innocent citizens suffer unbearable misery!!!"*\n\nAnalyse why **Draft A** is far stronger Year 9 rhetoric than **Draft B**, referring to **Pathos**, **Ethos**, and **specificity versus melodrama**.',
        hints: [
          "Zoom into concrete sensory details in Draft A ('plastic stools', 'narrow shadow', 'Block 14') and explain how they evoke empathy naturally.",
          "Explain how Draft B's shouting clichés ('brutally murdering', 'unbearable misery!!!') actively undermine speaker credibility (Ethos).",
        ],
        modelAnswer:
          "Draft A achieves powerful, restrained Pathos through specific concrete imagery: picturing elderly residents pulling plastic stools into one remaining patch of shade outside Block 14 invites genuine human empathy without lecturing the audience on what to feel. Because the observation sounds calm, authentic, and grounded in real neighbourhood life, it also protects the speaker's Ethos. By contrast, Draft B relies on theatrical melodrama, aggressive clichés ('brutally murdering Mother Nature'), and triple exclamation marks, making the speaker sound manipulative and eroding audience trust.",
        markScheme: [
          {
            point: "Explains how Draft A's specific, understated concrete details (stools, narrow shadow, Block 14) evoke genuine, unforced Pathos",
            keywords: ["concrete", "understated", "restrained", "empathy", "stools", "shade", "picture", "relatable"],
          },
          {
            point: "Links Draft A's calm authenticity directly to preserving or strengthening Ethos (credibility and trust)",
            keywords: ["authentic", "credibility", "trust", "protects", "calm", "grounded", "authority"],
          },
          {
            point: "Diagnoses Draft B's hyperbole, clichés, and triple exclamation marks as melodrama that alienates listeners or destroys Ethos",
            keywords: ["theatrical", "hyperbol", "clich", "exclamation", "manipulative", "eroding", "exaggerat", "overkill"],
          },
        ],
        commonError:
          "Saying simply 'Draft A is more descriptive' without connecting understated detail to restrained Pathos and showing how melodrama actively damages Ethos.",
      },
      {
        id: "discursive-writing-public-speaking-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        marks: 3,
        question:
          "A classmate writes a **680-word** script for the **3-minute** Tanglin Year 9 Public Speaking Competition and intends to read it aloud from a full A4 page with zero pauses. Recommend **three distinct, actionable stagecraft upgrades** covering script length/pace, cue cards, and delivery mechanics.",
        hints: [
          "Calculate roughly how many words need cutting to hit the ~380–430 word (~130–140 wpm) competition sweet spot.",
          "Give concrete rules for palm-sized cue cards and specific delivery mechanics (strategic pauses `/`, `//`, vocal contrast, or Left–Centre–Right eye contact).",
        ],
        modelAnswer:
          "First, trim roughly 250–280 words so the script lands near 400–430 words (~135 words per minute), preventing frantic sprinting and leaving breathing space for audience comprehension. Second, replace the rustling A4 page with numbered palm-sized cue cards holding 5–6 bold bullet anchors each so you speak with the audience rather than reading downward at dense prose. Third, annotate `/` for quick breaths and `//` for two-second strategic pauses before opening, after rhetorical questions, and before punchlines, pairing quieter vocal contrast with Left–Centre–Right eye contact triangulation.",
        markScheme: [
          {
            point: "Advises cutting ~250–300 words down to the ~380–430 word target (~130–140 wpm) to avoid breathless racing",
            keywords: ["380", "400", "430", "130", "135", "140", "trim", "cut", "wpm"],
          },
          {
            point: "Advises replacing the A4 script with palm-sized numbered cue cards containing brief bold bullet prompts",
            keywords: ["palm", "bullet", "anchor", "numbered", "bold", "keywords", "read at"],
          },
          {
            point: "Specifies live delivery mechanics (1.5–2 second strategic pauses marked `/` or `//`, slower/quieter vocal contrast, or Left–Centre–Right eye contact)",
            keywords: ["strategic", "two-second", "1.5", "quieter", "triangulat", "left", "contrast", "slash"],
          },
        ],
        commonError:
          "Giving vague encouragement like 'practise more and speak clearly' instead of concrete competition targets (~380–430 words, bold bullet cue cards, 1.5–2s pauses / triangulation).",
      },
      {
        id: "discursive-writing-public-speaking-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        marks: 3,
        question:
          'Choose the single best punctuation option — **semicolon (`;`)**, **colon (`:`)**, or **paired dashes (`— … —`)** — for each numbered sentence below, and state the **exact grammatical job** it performs:\n1. *"Winning speeches demand one disciplined habit ___ pausing long enough for silence to speak."*\n2. *"Written essays persuade quiet readers ___ live speeches must hold an entire hall."*\n3. *"Her opening anecdote ___ just twenty words long ___ silenced the auditorium immediately."*',
        hints: [
          "Slot 1 follows a complete clause that sets up a single dramatic reveal ('one disciplined habit').",
          "Slot 2 balances two tightly linked, mirror-image independent clauses; Slot 3 brackets an emphatic parenthetical detail that can be lifted out cleanly.",
        ],
        modelAnswer:
          "1. Colon (`:`): follows a complete independent clause to introduce the specific explanation and reveal defining 'one disciplined habit'. 2. Semicolon (`;`): joins two closely linked, contrasting independent clauses in parallel balance without a conjunction. 3. Paired dashes (`— … —`): frame an emphatic parenthetical detail ('just twenty words long') while leaving a complete outer clause ('Her opening anecdote silenced the auditorium immediately') intact.",
        markScheme: [
          {
            point: "Selects colon (`:`) for Slot 1 and explains it introduces the explanation/reveal after a complete clause",
            keywords: ["reveal", "explanation", "defines", "introduces", "complete clause"],
          },
          {
            point: "Selects semicolon (`;`) for Slot 2 and explains it links two closely related/contrasting independent clauses",
            keywords: ["independent clauses", "parallel", "contrasting", "linked", "two complete"],
          },
          {
            point: "Selects paired dashes (`— … —`) for Slot 3 and explains they frame emphatic parenthetical detail cleanly inside an intact sentence",
            keywords: ["parenthetical", "emphatic", "frame", "interruption", "outer", "bracket", "extra detail"],
          },
        ],
        commonError:
          "Swapping the colon in Slot 1 for a semicolon (missing that 'pausing long enough…' is a phrase revealing 'one disciplined habit', not an independent clause) or forgetting to explain each mark's grammatical role.",
      },
      {
        id: "discursive-writing-public-speaking-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "aristotelian-rhetoric",
        marks: 4,
        question:
          "Write a **3–4 sentence persuasive climax** (designed for minute **2:00–2:40** of a competition speech) arguing that **cities should prioritise funding public libraries over building extra luxury shopping malls**. Deliberately weave in **anaphora**, a **tricolon**, restrained **Logos** or **Pathos**, and poised control with zero melodrama.",
        hints: [
          "Open with one grounded Logos fact or quiet Pathos snapshot of who relies on public libraries (e.g. students without home desks, job-seekers, elderly readers).",
          "Build rising cadence with repeated clause openings (anaphora, e.g. 'Libraries welcome… Libraries shelter… Libraries hand…') and land a crisp three-part tricolon without exclamation marks.",
        ],
        modelAnswer:
          "Across our district, one municipal branch welcomes more than twelve hundred teenagers every exam week who lack a quiet study desk at home. A shopping mall asks what sits inside your wallet before it offers you a chair; a library asks only what you wish to learn. We need spaces that widen curiosity. We need spaces that welcome every postcode equally. We need spaces built for quiet focus, shared knowledge, and lifelong belonging.",
        markScheme: [
          {
            point: "Anchors the argument in concrete Logos data or restrained human Pathos (e.g. students needing quiet desks, cost-free access, visitor numbers)",
            keywords: ["desk", "hundred", "study", "wallet", "free", "cost", "elderly", "exam", "quiet", "families", "access"],
          },
          {
            point: "Uses genuine anaphora repeating the same opening words across consecutive clauses",
            keywords: ["we need", "we deserve", "we must", "libraries ", "every ", "they offer", "give us"],
          },
          {
            point: "Includes a crisp rhythmic tricolon (three parallel phrases or clauses)",
            keywords: ["focus", "knowledge", "belonging", "curiosity", "dignity", "community", "opportunity", "wonder", "shelters", "empowers"],
          },
          {
            point: "Maintains poised Year 9 rhetorical register comparing libraries against commercial malls without melodramatic shouting",
            keywords: ["mall", "wallet", "postcode", "learn", "commercial", "spend", "civic", "citizen", "public"],
          },
        ],
        commonError:
          "Writing a single short list without genuine repeated clause openings (missing anaphora) or slipping into angry melodrama packed with exclamation marks.",
      },
      {
        id: "discursive-writing-public-speaking-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "public-speaking-competition",
        marks: 4,
        question:
          'A Year 9 finalist opens her 3-minute speech on **Why Repairing Beats Replacing** with this 15-second hook:\n*"Sitting on my desk is a dented silver wristwatch from 1994 — twice a neighbourhood repairman replaced its tiny brass spring instead of letting it vanish into landfill."*\n\nWrite a **closing cyclical call-back** (3–4 sentences for minute **2:40–3:00**) that returns to the **dented wristwatch** with transformed metaphorical meaning, deploys **antithesis**, and includes **one explicit stage delivery cue**.',
        hints: [
          "Echo the dented wristwatch and tiny brass spring — now turning every scratch into a symbol of care, craftsmanship, and sustainable stewardship.",
          "Include mirror-image antithesis (such as 'built to endure, not designed to expire' or 'mend what matters, not discard what serves') and one concrete stage cue (2-second pause, softer volume, closing eye contact).",
        ],
        modelAnswer:
          "That dented 1994 wristwatch still ticks beside my textbook tonight, its scratched silver casing proving that durability is an act of care rather than nostalgia. Every time we open a drawer and fix a loose hinge or worn spring, we choose stewardship over convenience, craftsmanship over throwaway haste. Let us measure progress by how well we preserve what we love, not how fast we replace it. [Delivery cue: Slow down and drop slightly quieter before the final antithesis, pause two full seconds before 'not how fast we replace it', and hold calm eye contact for one silent beat at the finish.]",
        markScheme: [
          {
            point: "Executes a clear cyclical call-back revisiting the opening dented wristwatch / spring image",
            keywords: ["ticks", "casing", "scratched", "spring", "silver", "watch", "drawer"],
          },
          {
            point: "Transforms the wristwatch into a deeper metaphorical takeaway about care, sustainability, or stewardship",
            keywords: ["stewardship", "durability", "craftsmanship", "care", "symbol", "sustainab", "endure", "preserve", "throwaway"],
          },
          {
            point: "Includes crisp balanced antithesis contrasting opposing verbs or values",
            keywords: ["not how", "rather than", "instead of", "over convenience", "over throwaway", "preserve", "discard"],
          },
          {
            point: "Specifies an intentional live delivery cue (slowing pace, dropping volume quieter, deliberate pause, or closing silent eye contact)",
            keywords: ["pause", "quieter", "slow", "eye contact", "silent beat", "two full seconds", "volume"],
          },
        ],
        commonError:
          "Briefly tagging 'Remember my watch from earlier?' without transforming its meaning, or forgetting either the balanced antithesis or the stage delivery cue.",
      },
      {
        id: "discursive-writing-public-speaking-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "discursive-essay-structure",
        marks: 5,
        question:
          'Plan and write an **introduction** plus **one thematic synthesis body paragraph** for the discursive motion: *"Should cities abolish physical cash completely in favour of digital payments?"*\n\nYour introduction must frame the genuine competing tension calmly without ranting, and your body paragraph must weigh **both sides inside one unified theme** (such as efficiency and security versus financial inclusion and privacy) using formal discourse markers and accurate SPaG.',
        hints: [
          "In your introduction, set tap-to-pay speed and fraud traceability against inclusion for elderly, unbanked, or privacy-conscious citizens — keeping tentative academic tone.",
          "In your body paragraph, avoid listing 'all pros' alone: open with a thematic lens, concede one side fairly ('Admittedly' / 'Proponents rightly note'), pivot ('Nevertheless' / 'Conversely'), and evaluate the tension using at least one semicolon or colon accurately.",
        ],
        modelAnswer:
          "Introduction: Cashless checkouts promise effortless speed and transparent tax records across modern cities, yet eliminating banknotes altogether raises urgent questions about financial inclusion, privacy, and resilience during power outages. Weighing digital efficiency against universal access reveals why abolishing physical currency demands careful scrutiny rather than hasty enthusiasm.\n\nThematic body paragraph (Financial Inclusion vs Convenience): Proponents of cashless commerce persuasively highlight how contactless apps cut queue times, lower cash-handling costs for small cafés, and deter petty till theft; indeed, urban commuters rarely miss fumbling for coins. Nevertheless, viewing payments solely through convenience overlooks vulnerable groups who depend on physical notes: elderly residents unfamiliar with banking apps, unbanked migrant workers, and young teenagers learning daily budgeting. Conversely, when a single network outage freezes card terminals across a whole district, notes and coins act as an essential civic safety net. On balance within this theme, digital speed brings clear daily gains only when parallel cash acceptance remains protected for citizens who cannot — or choose not to — transact online.",
        markScheme: [
          {
            point: "Introduction frames the genuine discursive tension calmly (convenience/efficiency vs inclusion/privacy/resilience) without one-sided ranting",
            keywords: ["efficiency", "inclusion", "privacy", "outage", "access", "weighing", "scrutiny", "tension"],
          },
          {
            point: "Body paragraph centres on a coherent theme rather than random unrelated points",
            keywords: ["theme", "convenience", "vulnerable", "budgeting", "safety net", "commerce", "commuters"],
          },
          {
            point: "Steel-mans one perspective fairly with concrete examples (speed, lower handling costs, deterring theft)",
            keywords: ["proponents", "persuasively", "queue", "theft", "contactless", "handling", "transparent", "admittedly"],
          },
          {
            point: "Pivots smoothly via formal discourse markers (nevertheless, conversely, however) to weigh the competing side (elderly, unbanked, outages, or privacy)",
            keywords: ["nevertheless", "conversely", "however", "elderly", "unbanked", "outage", "banknotes", "notes"],
          },
          {
            point: "Maintains formal academic register and controlled syntax (such as accurate semicolon, colon, or paired dashes, with zero fence-sitting clichés)",
            keywords: [";", ":", "on balance", "whereas", "protected", "parallel"],
          },
        ],
        commonError:
          "Writing a one-sided persuasive intro ('Cash is dinosaurs' money!') or turning the body paragraph into a mechanical 'for' list without weighing both sides inside one unifying theme.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Counter-Argument Synthesis, Live Q&A & SPaG Editing
  // =========================================================================
  {
    id: "discursive-writing-public-speaking-p4",
    title: "Written Paper 4 — Counter-Argument Synthesis, Live Q&A & SPaG Editing",
    questions: [
      {
        id: "discursive-writing-public-speaking-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "public-speaking-competition",
        marks: 2,
        question:
          "Explain how **Left–Centre–Right eye contact triangulation** works onstage, and explain why it outperforms both reading straight from cue cards and sweeping your gaze rapidly across the back wall.",
        hints: [
          "Describe dividing the auditorium into three zones and holding gentle contact with one real listener for a full thought per zone.",
          "Contrast real personal connection against mechanical 'sprinkler' sweeping or staring downward.",
        ],
        modelAnswer:
          "Eye contact triangulation divides the room into Left, Centre, and Right zones so the speaker completes one full phrase while looking warmly at a real listener in each zone before shifting naturally. Unlike burying your face in cue cards (which breaks engagement and muffles vocal projection) or sweeping rapidly like a sprinkler (which feels robotic because your eyes never land on anyone), triangulation makes every section of the hall feel directly addressed.",
        markScheme: [
          {
            point: "Accurately explains dividing the room into Left, Centre, and Right zones and finishing one full thought/phrase with a real person in each",
            keywords: ["zones", "thought", "phrase", "person", "listener", "divide", "shift"],
          },
          {
            point: "Explains why it beats staring at cards (breaks connection/muffles voice) and sprinkler sweeping (feels mechanical/impersonal)",
            keywords: ["sprinkler", "robotic", "mechanical", "muffles", "impersonal", "addressed", "engaged", "connection"],
          },
        ],
        commonError:
          "Describing eye contact simply as 'looking around the room constantly' — rapid nonstop scanning is the exact sprinkler habit judges warn against.",
      },
      {
        id: "discursive-writing-public-speaking-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "spag-syntax-precision",
        marks: 2,
        question:
          "State the exact grammatical rule separating **`its`** from **`it's`** (naming **both** contractions represented by `it's`), then write **one** original sentence about public speaking that uses **both** forms accurately.",
        hints: [
          "Remember that `it's` expands to TWO possible verb contractions — not just *it is*!",
          "Show possessive `its` (no apostrophe, just like *his* or *hers*) and contracted `it's` cleanly inside one original sentence.",
        ],
        modelAnswer:
          "Rule: `it's` always functions as a contraction of either 'it is' or 'it has', whereas `its` (with no apostrophe) is a possessive pronoun showing ownership, just like 'his' or 'ours'. Example: 'It's clear that a rushed speech loses its authority when a speaker skips every pause.'",
        markScheme: [
          {
            point: "States accurately that `it's` contracts 'it is' or 'it has' while `its` (no apostrophe) shows possession",
            keywords: ["it is", "it has", "possess", "ownership", "no apostrophe", "contraction"],
          },
          {
            point: "Demonstrates both `it's` (contraction) and `its` (possessive) accurately inside one original speech-related sentence",
            keywords: ["it's", "its ", "speech", "pause", "audience", "voice", "hook", "stage", "rhythm"],
          },
        ],
        commonError:
          "Forgetting that `it's` can also contract *it has* (e.g. *It's been a strong round*), or accidentally inserting an apostrophe into possessive `its`.",
      },
      {
        id: "discursive-writing-public-speaking-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        marks: 3,
        question:
          'Rewrite this flawed notice into **crisp, accountable active voice** while fixing the **dangling participle modifier** and the **irregular plural possessive** error:\n\n*"Reviewing the storm damage overnight, the childrens\' swimming pool was closed indefinitely by management, and parents\' emails were left unanswered."*',
        hints: [
          "Spot who actually reviewed the storm damage: 'management' (or 'pool managers') must appear IMMEDIATELY after the opening comma!",
          "Fix irregular plural possessive `children's` (NOT `childrens'`) and turn BOTH passive clauses ('was closed… by management', 'were left unanswered') into sharp active voice.",
        ],
        modelAnswer:
          "Reviewing the storm damage overnight, facility managers closed the children's swimming pool indefinitely and ignored parents' emails.",
        markScheme: [
          {
            point: "Eliminates the dangling participle modifier by placing the human actor (management / managers) directly after the opening comma",
            keywords: ["facility managers", "management closed", "managers closed", "pool managers", "staff closed", "directors closed"],
          },
          {
            point: "Corrects the irregular plural possessive accurately to children's",
            keywords: ["children's"],
          },
          {
            point: "Converts BOTH passive verbs into crisp active voice while preserving parents' accurately",
            keywords: ["closed the", "ignored", "left parents'", "failed to answer", "did not answer"],
          },
        ],
        commonError:
          "Fixing `children's` while leaving `the children's swimming pool` straight after `overnight,` (implying the pool itself reviewed the storm damage!) or keeping the passive `were left unanswered`.",
      },
      {
        id: "discursive-writing-public-speaking-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        marks: 3,
        question:
          'Analyse the rhetorical craft in this Year 9 speech extract on **adolescent sleep and school timetables**:\n\n*"Who gains when schools schedule major exams at 8:00 a.m.? Not exhausted teenagers fighting biology — only timetables built for habit rather than learning. We should shape mornings around growing minds, not outdated bells."*\n\nIdentify and analyse the effect of **two** specific rhetorical devices used here, and explain how the controlled tone protects **Ethos**.',
        hints: [
          "Spot the pointed question immediately answered by the speaker (hypophora), plus the balanced mirror contrast in the final sentence (antithesis).",
          "Comment on the restrained, analytical phrasing (no melodrama or insults) and why that makes judges trust the speaker.",
        ],
        modelAnswer:
          "First, the speaker uses hypophora — posing 'Who gains when schools schedule major exams at 8:00 a.m.?' and immediately answering 'Not exhausted teenagers… only timetables built for habit' — to pre-empt complacency and steer listeners straight to the structural flaw. Second, the closing sentence deploys crisp antithesis ('shape mornings around growing minds, not outdated bells'), turning a complex scheduling policy into a memorable, quotable moral choice. Finally, grounding the critique in calm biological reality rather than angry personal insults or exclamation-filled melodrama protects the speaker's Ethos as a thoughtful, fair-minded advocate.",
        markScheme: [
          {
            point: "Identifies hypophora accurately and explains how asking and immediately answering controls audience reasoning",
            keywords: ["hypophora", "pre-empt", "steer", "control", "answer"],
          },
          {
            point: "Identifies antithesis accurately ('growing minds, not outdated bells' or 'habit rather than learning') and explains its sharp memorable contrast",
            keywords: ["antithesis", "contrast", "mirror", "quotable", "memorable", "parallel"],
          },
          {
            point: "Explains how the restrained, evidence-minded tone (avoiding melodrama or personal attacks) preserves speaker Ethos",
            keywords: ["restrained", "calm", "melodrama", "credibility", "fair", "trust", "insult"],
          },
        ],
        commonError:
          "Calling the opening merely a 'rhetorical question' (missing that the speaker immediately answers it — hypophora) or naming devices without explaining their effect on the listener.",
      },
      {
        id: "discursive-writing-public-speaking-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        marks: 4,
        question:
          'You have just delivered a 3-minute competition speech arguing that **schools should replace single-use plastic water bottles with chilled campus refill stations**. In Q&A, a judge asks:\n*"What exact percentage of campus waste comes from plastic bottles, and won\'t installing chilled fountains cost far too much?"*\n\nAssume you do **not** know the exact campus percentage. Write a poised **Bridge & Pivot + PREP** answer (3–4 sentences) that handles the unknown statistic honestly and answers the cost challenge directly.',
        hints: [
          "Start by pausing/validating calmly and candidly admitting you do not have the exact percentage — NEVER invent a fake number!",
          "Bridge cleanly into real value using PREP: Point (upfront cost pays back rapidly), Reason (schools stop buying thousands of disposable bottles for events/visitors), Example (neighbouring campuses or annual canteen savings), closing Point.",
        ],
        modelAnswer:
          "Thank you for raising both questions — I do not have the exact campus waste percentage to hand, though our Eco-Council bin counts after sports days consistently show single-use bottles filling over half the recycling sacks. Regarding budget, installing chilled refill stations actually pays for itself over time rather than draining funds. Because schools spend thousands annually supplying disposable bottles for fixtures, open mornings, and guest visits, switching to durable dispensers trims recurring procurement costs — just as two local partner schools recovered installation expenses within two academic years. Refill stations therefore make both environmental and financial sense.",
        markScheme: [
          {
            point: "Validates calmly and candidly admits lacking the exact campus percentage without inventing fake statistics (protecting Ethos)",
            keywords: ["do not have", "don't have", "to hand", "honest", "thank you", "important", "fair"],
          },
          {
            point: "Bridges smoothly to relevant grounded observation or evidence instead of stalling",
            keywords: ["though", "however", "what we", "counts", "observed", "bin", "sacks", "data"],
          },
          {
            point: "Uses PREP Point + Reason + Example to tackle the cost concern directly (long-term savings offsetting upfront installation)",
            keywords: ["pays for itself", "savings", "recurring", "upfront", "events", "fixtures", "years", "recover", "budget"],
          },
          {
            point: "Closes with a crisp wrap-up Point reconciling sustainability with financial practicality",
            keywords: ["therefore", "financial", "environmental", "both", "sense", "practical", "smart"],
          },
        ],
        commonError:
          "Guessing a fabricated figure like 'approximately 47%' (which destroys Ethos) or answering only the percentage half while forgetting to address the judge's cost objection.",
      },
      {
        id: "discursive-writing-public-speaking-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        marks: 4,
        question:
          'Replace this weak fence-sitting conclusion on **moving secondary school start times to 9:00 a.m.**:\n*"In conclusion, starting school at 9:00 a.m. has some good points and some bad points, so every school should just do whatever it wants."*\n\nWrite a **nuanced, qualified discursive synthesis conclusion** (3–4 sentences) weighing adolescent sleep science against family commute and childcare realities.',
        hints: [
          "Open with a sharp synthesis signal ('On balance,' / 'Ultimately,') and ban 'pros and cons' or 'good points and bad points'.",
          "Weigh both sleep-cycle science and real working-family logistics, then deliver a decisive, qualified compromise verdict (such as shifting formal lessons to 8:45–9:00 a.m. while keeping supervised early library/breakfast drop-off open).",
        ],
        modelAnswer:
          "On balance, treating school start times as a clash between careless teenagers and rigid timetables misses the genuine logistical tension. While biological research consistently demonstrates that shifting secondary classes closer to 9:00 a.m. improves adolescent alertness, mood, and memory, working parents still rely on predictable early drop-offs and synchronised bus routes. Ultimately, secondary schools should move first-period academic lessons to 8:50 a.m., provided campuses keep supervised study halls and breakfast clubs open from 7:45 a.m. — honouring teenage biology without stranding working families.",
        markScheme: [
          {
            point: "Opens with formal synthesis framing ('on balance', 'ultimately', 'weighing') completely free of fence-sitting clichés",
            keywords: ["on balance", "ultimately", "weighing", "tension", "overall"],
          },
          {
            point: "Synthesises the adolescent sleep / biological benefit fairly",
            keywords: ["biology", "biological", "alertness", "sleep", "circadian", "memory", "focus", "health"],
          },
          {
            point: "Synthesises real family commute, childcare, or transport constraints fairly",
            keywords: ["parents", "drop-off", "commute", "bus", "transport", "working", "childcare", "logistics"],
          },
          {
            point: "Delivers a decisive, qualified policy verdict (such as later lessons paired with early supervised campus opening / transport safeguards)",
            keywords: ["provided", "supervised", "breakfast", "should move", "shift", "safeguard", "hybrid", "honouring", "without"],
          },
        ],
        commonError:
          "Swapping 'good points and bad points' for fancier synonyms ('merits and drawbacks, so schools must choose') — still fence-sitting without a qualified judgement.",
      },
      {
        id: "discursive-writing-public-speaking-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        marks: 4,
        question:
          'Proofread and rewrite this flawed Year 9 draft so it achieves **100% SPaG accuracy** and **formal academic register** (fix the stray plural apostrophes, the colon misuse after `including:`, the comma splice before `moreover`, and the informal slang):\n\n*"In the 1980\'s, schools banned loads of distractions, including: comic\'s, walkman\'s, and noisy toy\'s, moreover, teacher\'s (plural) rules were kinda strict."*',
        hints: [
          "Fix 1: remove every stray plural apostrophe (`1980s`, `comics`, `walkmans`, `toys`) and punctuate the plural possessive `teachers'` accurately.",
          "Fix 2: remove the colon right after `including` (or rewrite with a complete clause before a colon), fix `, moreover,` with `; moreover,`, and upgrade 'loads of' / 'kinda' into crisp formal diction.",
        ],
        modelAnswer:
          "In the 1980s, schools banned numerous classroom distractions, including comics, Walkmans, and noisy toys; moreover, teachers' rules were notably strict.",
        markScheme: [
          {
            point: "Removes all unnecessary plural apostrophes (`1980s`, `comics`, `walkmans`, `toys`)",
            keywords: ["1980s", "comics", "toys"],
          },
          {
            point: "Corrects the illegal colon after `including:` (either removing the colon cleanly or preceding a colon with a full clause)",
            keywords: ["including comics", "distractions: comics", "such as comics"],
          },
          {
            point: "Eliminates the comma splice before `moreover` using a semicolon or full stop (`; moreover,` / `. Moreover,`)",
            keywords: ["; moreover", ". moreover", "; furthermore", ". furthermore"],
          },
          {
            point: "Punctuates plural possessive `teachers'` accurately AND upgrades informal slang ('loads of', 'kinda') into formal academic diction",
            keywords: ["teachers'", "numerous", "notably", "considerably", "markedly", "remarkably", "particularly", "strict"],
          },
        ],
        commonError:
          "Fixing the plural apostrophes while overlooking `including:` or leaving `, moreover,` as a comma splice and keeping informal phrasing like `loads of` or `kinda`.",
      },
      {
        id: "discursive-writing-public-speaking-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "public-speaking-competition",
        marks: 4,
        question:
          'Rewrite this stiff, essay-heavy opening so it is **written for the ear** for the **0:00–0:20 hook + opening of Pillar 1** of a Tanglin competition speech on **Why Teenagers Should Still Read Printed Books**:\n\n*"Hello judges, today I am going to talk about reading. According to multiple extensive cognitive psychology investigations conducted longitudinally over the past decade, individuals who process extended narratives upon physical paper pages exhibit measurably superior retention compared with digital screen skimmers."*\n\nEliminate throat-clearing, open with a vivid hook, translate the Logos finding into crisp spoken rhythm, and add **one specific cue-card delivery direction**.',
        hints: [
          "Cut 'Hello judges, today I am going to talk about…' completely and open with a quick concrete question or vivid physical image (e.g. a glowing phone screen vs turning a dog-eared chapter).",
          "Break the 38-word Latinate sentence into crisp spoken clauses that preserve the psychology/retention finding cleanly, and specify pause slashes (`/` / `//`), vocal contrast, or eye contact.",
        ],
        modelAnswer:
          "Picture the last long article you scrolled through on a phone — could you summarise its third paragraph right now? // Most of us swipe rapidly, catch the headline, and forget the nuance by lunchtime. Yet a decade of cognitive psychology studies reveals a striking pattern: teenagers who read on printed paper remember storylines, arguments, and details far more deeply than screen skimmers. [Cue-card delivery direction: Pause two full seconds (`//`) and triangulate eye contact Left–Centre–Right after the opening question before slowing slightly on 'remember storylines, arguments, and details'.]",
        markScheme: [
          {
            point: "Cuts all throat-clearing ('Hello judges, today I will talk about') and launches directly into a vivid 15-second hook",
            keywords: ["picture", "imagine", "last time", "scroll", "swipe", "turn a page", "hold"],
          },
          {
            point: "Translates dense jargon ('longitudinal cognitive investigations… exhibit measurably superior retention') into shorter, natural spoken clauses",
            keywords: ["remember", "forget", "deeply", "nuance", "decade", "pattern", "storylines"],
          },
          {
            point: "Preserves the core Logos contrast accurately (cognitive/psychology evidence favouring printed paper over screen skimming)",
            keywords: ["psychology", "studies", "research", "paper", "skimmers", "screen", "retention"],
          },
          {
            point: "Includes a specific cue-card stagecraft direction (pause slashes `/` or `//`, two-second pause, vocal slowing/contrast, or Left–Centre–Right eye contact)",
            keywords: ["//", "pause", "triangulat", "eye contact", "slow", "quieter", "cue-card", "two full seconds"],
          },
        ],
        commonError:
          "Keeping 'Hello judges' at the top or keeping unreadable 35-word bureaucratic clauses instead of rewriting genuinely for the live ear.",
      },
      {
        id: "discursive-writing-public-speaking-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "spag-syntax-precision",
        marks: 4,
        question:
          'Read this council press release issued after cancelling a school bus service:\n*"Following budget adjustments, Route 14 was discontinued last Friday, and alternative travel arrangements were expected to be organised by families."*\n\n1. Analyse **why** the council chose **passive voice** here (2 marks).\n2. Rewrite the statement in **crisp, accountable active voice** using **one accurate semicolon or colon** and a **varied clause opening** (such as a subordinate clause or participle phrase) (2 marks).',
        hints: [
          "Part 1: Notice who disappears from 'was discontinued' (agentless passive) and how placing 'by families' at the very end shifts attention away from council officials.",
          "Part 2: Open with 'Although…' or 'Citing tighter budgets,…', make 'the council' the clear active subject, and link two crisp clauses with `;` or `:`.",
        ],
        modelAnswer:
          "1. Passive analysis: The council uses agentless passive voice ('Route 14 was discontinued') to erase the decision-makers from the sentence, softening institutional blame and deflecting public accountability. Framing the second clause passively ('were expected to be organised by families') makes the burden sound neutral and inevitable rather than an abrupt demand imposed by officials.\n2. Active rewrite: Citing tighter budgets, the council cancelled Route 14 last Friday; consequently, officials forced local families to scramble for alternative transport overnight.",
        markScheme: [
          {
            point: "Explains that agentless passive voice ('was discontinued') hides/erases the responsible officials to deflect blame or soften accountability",
            keywords: ["erase", "hides", "omit", "blame", "accountability", "agentless", "deflect", "responsibility"],
          },
          {
            point: "Analyses how the second passive clause ('were expected to be organised') makes the council's shift of burden onto families sound neutral, detached, or inevitable",
            keywords: ["burden", "neutral", "inevitable", "detached", "demand", "shift", "soften", "cushion"],
          },
          {
            point: "Rewrites clearly in active voice putting the council/officials as direct subjects performing strong active verbs",
            keywords: ["council cancelled", "council cut", "council ended", "council scrapped", "officials forced", "officials expected", "council discontinued"],
          },
          {
            point: "Incorporates BOTH a varied non-subject opening (participle phrase or subordinate clause like 'although/citing') AND an accurate semicolon or colon",
            keywords: [";", ":"],
          },
        ],
        commonError:
          "Only writing 'passive voice sounds boring' without explaining institutional blame-evasion, or forgetting to include either the varied opening or the semicolon/colon in Part 2.",
      },
      {
        id: "discursive-writing-public-speaking-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "discursive-essay-structure",
        marks: 6,
        question:
          'Write a **two-paragraph discursive mini-essay** on the motion: *"Should Year 9 students be permitted to use AI tools when drafting school essays?"*\n\n- **Paragraph 1 (CAR Counter-Argument):** Steel-man the strongest case *for* allowing AI drafting assistance, pivot cleanly with a formal discourse marker, and rebut or qualify with sharper intellectual weight.\n- **Paragraph 2 (Qualified Synthesis Verdict):** Avoid fence-sitting; synthesise both sides into a sharp, qualified school policy using **formal academic register** and **at least one accurate semicolon or colon**.',
        hints: [
          "Paragraph 1 (CAR): Concede genuine benefits cleanly (e.g. personalised grammar feedback, supporting multilingual learners, overcoming blank-page anxiety), pivot ('Nevertheless' / 'Conversely'), and show what is lost if algorithms replace human thinking.",
          "Paragraph 2 (Verdict): Open with 'On balance,' or 'Ultimately,', weigh both learning support and intellectual ownership, and propose a crisp conditional policy ('provided that…') punctuated accurately with a semicolon or colon.",
        ],
        modelAnswer:
          "Admittedly, advocates of permitting AI drafting tools present a compelling educational case: instant feedback can clarify tricky sentence structure, support multilingual pupils building academic vocabulary, and help anxious writers overcome initial blank-page paralysis outside school hours. Nevertheless, treating an algorithm as a ghostwriter undermines the core purpose of Year 9 English, because struggling through messy early sentences is precisely how adolescents forge independent voice and critical judgement. When software supplies smooth paragraphs effortlessly, pupils gain polished pages at the cost of genuine analytical muscle.\n\nOn balance, banning AI outright is as shortsighted as allowing unmonitored ghostwriting: both extremes fail to prepare teenagers for an adult world shaped by intelligent software. Ultimately, secondary schools should permit transparent AI coaching during early brainstorming or proofreading stages, provided pupils complete core assessed essays through unassisted handwritten drafting; that clear boundary harnesses modern support while safeguarding authentic human thought.",
        markScheme: [
          {
            point: "Opens Paragraph 1 with a formal steel-man concession marker (admittedly, granted, advocates/proponents)",
            keywords: ["admittedly", "granted", "advocates", "proponents", "compelling", "concede"],
          },
          {
            point: "Presents a genuinely strong benefit of AI support (personalised feedback, multilingual equity, structure, or overcoming writer's block)",
            keywords: ["feedback", "multilingual", "vocabulary", "paralysis", "block", "personal", "structure", "clarify", "grammar"],
          },
          {
            point: "Pivots clearly with a formal discourse marker (nevertheless, however, conversely, yet) into a substantive rebuttal about independent thinking/voice",
            keywords: ["nevertheless", "however", "conversely", "independent", "voice", "judgement", "judgment", "muscle", "ghostwrit", "thinking"],
          },
          {
            point: "Opens Paragraph 2 with formal synthesis framing ('on balance', 'ultimately') avoiding empty fence-sitting",
            keywords: ["on balance", "ultimately", "weighing", "shortsighted", "extremes"],
          },
          {
            point: "Proposes a sharp, qualified policy compromise (e.g. structured coaching/brainstorming alongside unassisted handwritten drafting or clear disclosure boundaries)",
            keywords: ["provided", "handwritten", "unassisted", "boundary", "transparent", "brainstorming", "safeguard", "permit", "policy"],
          },
          {
            point: "Demonstrates controlled Year 9 SPaG using at least one semicolon or colon accurately inside formal academic prose",
            keywords: [";", ":"],
          },
        ],
        commonError:
          "Slipping into a one-sided ban rant in Paragraph 1 (straw-manning AI users as 'lazy cheaters'), ending with 'both sides have pros and cons', or forgetting to include an accurate semicolon or colon.",
      },
    ],
  },
];
