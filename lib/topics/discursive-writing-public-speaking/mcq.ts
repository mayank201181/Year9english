import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER M1: Discursive Essays, Counter-Arguments & Aristotelian Rhetoric
  // =========================================================================
  {
    id: "discursive-writing-public-speaking-m1",
    title: "MCQ Paper 1 — Discursive Structure & Aristotelian Rhetoric",
    questions: [
      {
        id: "discursive-writing-public-speaking-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "discursive-essay-structure",
        question:
          "How does a **discursive essay** differ most fundamentally from a one-sided persuasive rant?",
        options: [
          "It weighs competing perspectives fairly before reaching a reasoned verdict.",
          "It uses dramatic exclamation marks to push one side from sentence one.",
          "It avoids reaching any conclusion at all so nobody feels offended.",
          "It relies entirely on personal anecdotes rather than logical reasoning.",
        ],
        answerIndex: 0,
        hints: [
          "Think about the balance between exploring multiple angles and forming a qualified conclusion.",
        ],
        explanation:
          "Discursive writing explores rival viewpoints calmly and analytically before synthesising a reasoned conclusion — unlike one-sided persuasion or empty fence-sitting.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "discursive-essay-structure",
        question:
          'A Year 9 essay on banning smartphones in schools states: *"People who oppose phone bans just want pupils watching dance videos during science labs."* Which logical flaw has the writer committed?',
        options: [
          "Steel-manning the rival position",
          "Delivering a qualified synthesis",
          "Mocking a weak straw-man caricature",
          "Using an Aristotelian Logos appeal",
        ],
        answerIndex: 2,
        hints: [
          "Ask whether critics of phone bans genuinely want students watching videos in science, or whether the writer twisted their view into something silly.",
        ],
        explanation:
          "Distorting opponents’ real concerns (such as emergency contact or teaching self-regulation) into a foolish caricature is the straw-man fallacy, which damages credibility.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        question:
          'Which opening best **steel-mans** a counter-argument against four-day school weeks before pivoting into rebuttal?',
        options: [
          "Supporters of five-day weeks are clearly stuck in the Victorian era and refuse to adapt to modern schools.",
          "Admittedly, five-day weeks give families steady childcare; nevertheless, shorter weeks can reduce pupil burnout.",
          "Some people disagree with four-day weeks, which is why there are good pros and cons on both sides of the issue.",
          "Everyone agrees that Fridays feel exhausting, so defending a traditional five-day week makes zero logical sense.",
        ],
        answerIndex: 1,
        hints: [
          "Apply the CAR pattern: Concede the opponent’s *strongest* real-world point, then pivot cleanly.",
          "Eliminate dismissive mockery and empty fence-sitting.",
        ],
        explanation:
          "Conceding a genuine practical strength ('steady childcare') via 'Admittedly' before pivoting with 'nevertheless' exemplifies mature steel-manning.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        question:
          'Why do examiners penalise discursive conclusions such as *"In conclusion, there are good arguments on both sides, so it depends on your opinion"*?',
        options: [
          "It uses overly sophisticated academic discourse markers.",
          "It takes a clear stance supported by earlier counter-arguments.",
          "It introduces too many new statistical citations at the end.",
          "It dodges evaluation with empty fence-sitting instead of synthesis.",
        ],
        answerIndex: 3,
        hints: [
          "Remember: being balanced during the essay does NOT mean refusing to form a reasoned judgement at the end.",
          "Look for what a top-band discursive conclusion must accomplish.",
        ],
        explanation:
          "Stating 'there are good arguments on both sides' refuses to weigh the evidence. High-band discursive conclusions synthesise the debate into a nuanced, qualified verdict.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this opening of a speech on urban flood defences:\n\n*"As a civil engineer who has inspected thirty coastal seawalls across Southeast Asia over fifteen years, I have seen firsthand which barriers hold when tides surge."*\n\nWhich Aristotelian appeal is primarily established here?',
        options: [
          "Pathos through tragic emotional imagery",
          "Logos through algebraic statistics",
          "Ethos through relevant lived authority",
          "Antithesis through balanced contrast",
        ],
        answerIndex: 2,
        hints: [
          "Notice how the speaker earns the audience’s trust by establishing fifteen years of relevant hands-on experience.",
        ],
        explanation:
          "Establishing direct expertise and reliable character ('civil engineer… fifteen years') builds Ethos so listeners trust the arguments that follow.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this line from a student speech:\n\n*"Schools should measure success by curiosity awakened, not test scores memorised."*\n\nWhich rhetorical device sharpens this memorable contrast?',
        options: [
          "Antithesis",
          "Anaphora",
          "Hypophora",
          "Anecdote",
        ],
        answerIndex: 0,
        hints: [
          "Look at the mirror-image grammatical structure placing two opposite ideas side by side.",
          "What classical device balances opposing ideas inside parallel syntax?",
        ],
        explanation:
          "Balancing 'curiosity awakened' directly against 'test scores memorised' in parallel grammatical form is classic antithesis.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this speech excerpt:\n\n*"We owe young people honest air. We owe young people shaded streets. We owe young people a future that does not feel borrowed on credit."*\n\nWhich two devices work together here?',
        options: [
          "Hypophora and passive voice",
          "Euphemism and statistical proof",
          "Straw man and chronological narration",
          "Anaphora and tricolon",
        ],
        answerIndex: 3,
        hints: [
          "Notice the exact opening phrase repeated three times ('We owe young people…').",
          "Combine the name for repeated clause openings with the name for a three-part series.",
        ],
        explanation:
          "Repeating 'We owe young people' at the start of each clause is anaphora, while structuring the cadence in three escalating sentences creates a powerful tricolon.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this line from an opinion column:\n\n*"Who pays the hidden price when local bus routes vanish? Not commuters with company cars — shift nurses and elderly shoppers left stranded at dusk."*\n\nWhat is the precise rhetorical device used across these two sentences?',
        options: [
          "Tricolon",
          "Hypophora",
          "Anaphora",
          "Simile",
        ],
        answerIndex: 1,
        hints: [
          "Notice that the writer poses a targeted question and immediately supplies the sharp answer.",
          "Think of the device starting with 'h' that lets a speaker control the answer.",
        ],
        explanation:
          "Posing a pointed question and answering it immediately is hypophora, allowing the writer to steer the audience’s reasoning without leaving room for doubt.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          'Compare two Pathos attempts in a speech on exam stress:\n- Attempt 1: *"At 11:40 p.m., my fourteen-year-old brother stared at a blank revision card, too exhausted to remember his own date of birth."*\n- Attempt 2: *"Countless tragic teenagers are crying endless rivers of sorrow in terrible academic prisons!"*\n\nWhy is Attempt 1 far stronger Year 9 rhetoric?',
        options: [
          "Specific, understated detail evokes real empathy while preserving credibility.",
          "Longer adjectives and exclamation marks weaken statistical evidence.",
          "Mentioning a specific time of night converts Pathos into pure Logos.",
          "Brothers are always more persuasive than mentioning larger student groups.",
        ],
        answerIndex: 0,
        hints: [
          "Think about how melodrama ('endless rivers of sorrow', 'academic prisons!') affects an audience’s trust (Ethos).",
          "Compare believable human detail against theatrical exaggeration.",
        ],
        explanation:
          "Concrete, restrained storytelling lets listeners feel genuine empathy on their own without eroding Ethos, whereas melodramatic clichés sound artificial and manipulative.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        question:
          'Which sequence of discourse markers best maps a single **CAR counter-argument paragraph**?',
        options: [
          "Firstly → Secondly → Thirdly",
          "For example → Similarly → In addition",
          "Admittedly → Nevertheless → Consequently",
          "Initially → Meanwhile → Eventually",
        ],
        answerIndex: 2,
        hints: [
          "Recall CAR: Concede the rival point → Pivot/Analyse → Rebut/Weigh outcome.",
          "Match each stage to the marker that signals concession, contrast, and logical conclusion.",
        ],
        explanation:
          "'Admittedly' concedes the steel-manned counter-view, 'Nevertheless' signals the rebuttal pivot, and 'Consequently' lands the reasoned deduction.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this excerpt from a science-policy article:\n\n*"Adding fifteen minutes of morning daylight walk cut late arrivals by 31% across six trial schools while improving first-period quiz scores by an average of nine points."*\n\nWhich Aristotelian appeal dominates this sentence?',
        options: [
          "Pathos driven by poignant personal stories",
          "Logos anchored in measurable empirical evidence",
          "Ethos built through apologetic modesty",
          "Anaphora built through rhythmic repetition",
        ],
        answerIndex: 1,
        hints: [
          "Spot the specific trial figures ('31%', 'six trial schools', 'nine points') and cause-and-effect link.",
          "Which pillar convinces the mind through verifiable data and logic?",
        ],
        explanation:
          "Concrete percentages, sample sizes ('six trial schools'), and clear cause-and-effect outcomes represent a textbook Logos appeal.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        question:
          'Which discursive thesis statement on **grades vs narrative feedback** shows the highest Year 9 conceptual maturity?',
        options: [
          "Grades are horrible and must be destroyed immediately by every school.",
          "Some teachers like letter grades while some parents prefer written comments.",
          "Narrative feedback is very nice and grades are sometimes stressful for pupils.",
          "While numerical grades offer quick clarity, pairing them with diagnostic feedback better sustains curiosity.",
        ],
        answerIndex: 3,
        hints: [
          "Look for a thesis that acknowledges the tension cleanly and points toward a nuanced, analytical line of inquiry.",
          "Eliminate one-sided shouting and flat, vague observations.",
        ],
        explanation:
          "Using 'While…' to honour the legitimate clarity of grades before arguing for diagnostic feedback establishes an intelligent, balanced discursive thesis.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "aristotelian-rhetoric",
        question:
          'How can **conceding an opponent’s strongest point** actually strengthen a speaker’s **Ethos**?',
        options: [
          "It confuses the audience so they forget the speaker’s main argument.",
          "It replaces the need to supply any Logos statistics or real examples.",
          "It demonstrates intellectual honesty and fair-minded mastery of the topic.",
          "It fills up thirty extra seconds when a speech falls below time.",
        ],
        answerIndex: 2,
        hints: [
          "Think about how you judge two debaters: one pretends no flaws exist, while the other openly faces the hardest counter-point and answers it.",
          "Which quality defines Aristotelian Ethos?",
        ],
        explanation:
          "Facing the hardest objection openly proves the speaker is fair, well-informed, and unafraid of scrutiny — dramatically elevating their credibility (Ethos).",
      },
      {
        id: "discursive-writing-public-speaking-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this persuasive climax:\n\n*"A library is not a silent warehouse for obsolete paper; it is a noisy workshop for curiosity, a refuge for quiet focus, and an engine of equal opportunity."*\n\nWhich pair of rhetorical devices combines inside this single sentence?',
        options: [
          "Antithesis opening into a rising tricolon",
          "Hypophora closing with a statistical caveat",
          "Passive evasion paired with sardonic irony",
          "Chronological flashback paired with direct address",
        ],
        answerIndex: 0,
        hints: [
          "Look at the semicolon splitting 'not a silent warehouse' against 'it is…' — a crisp contrast.",
          "Now count the three parallel noun phrases defining what a library IS.",
        ],
        explanation:
          "Contrasting 'not a silent warehouse' against 'it is…' creates sharp antithesis, which immediately unfolds into a rhythmic three-part tricolon ('workshop… refuge… engine').",
      },
      {
        id: "discursive-writing-public-speaking-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "discursive-essay-structure",
        question:
          'A discursive essay asks: *"Should zoos still exist in the twenty-first century?"* Which paragraph plan demonstrates genuine **thematic synthesis** rather than a mechanical ping-pong list?',
        options: [
          "Paragraph 1: three random facts about lions; Paragraph 2: three facts about elephants; Paragraph 3: zoos are fine.",
          "Paragraph 1: five reasons zoos are brilliant; Paragraph 2: five reasons zoos are awful; Paragraph 3: both sides have points.",
          "Paragraph 1: personal holiday story at a safari park; Paragraph 2: dictionary definition of a zoo; Paragraph 3: call to ban tickets.",
          "Organise paragraphs by shared principles — conservation ethics, animal welfare, and public education — weighing both sides within each.",
        ],
        answerIndex: 3,
        hints: [
          "Compare dumping all 'for' points in one block and all 'against' points in another versus debating core themes directly.",
          "Which architecture produces deeper comparative evaluation?",
        ],
        explanation:
          "Structuring paragraphs around conceptual principles (conservation, welfare, education) and weighing rival arguments inside each creates sophisticated, cohesive discursive analysis.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        question:
          'A Year 9 writer wants to replace the dogmatic sentence *"Obviously, extending library hours proves students will stop failing exams"* with measured **discursive register**. Which revision is strongest?',
        options: [
          "Clearly, anyone who doubts extended library hours simply refuses to notice how hard students work.",
          "Arguably, extending quiet library hours can support revision, though exam outcomes still depend on wider habits.",
          "In conclusion, extended library hours have some advantages and some disadvantages depending on the pupil.",
          "Undoubtedly, keeping school libraries open late guarantees top marks for every single teenager immediately.",
        ],
        answerIndex: 1,
        hints: [
          "Look for tentative academic qualifiers such as *arguably* or *can*, paired with fair qualification rather than absolute claims.",
          "Eliminate dogmatic words like *clearly*, *undoubtedly*, and *guarantees*, as well as empty fence-sitting.",
        ],
        explanation:
          "Opening with 'Arguably' and qualifying the claim with 'though exam outcomes still depend on wider habits' achieves measured academic register. Students often mistakenly pick sweeping words like 'Undoubtedly' or 'Clearly', which turn a balanced discursive argument into an overstated persuasive claim.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          "A Year 9 speech advocating shaded campus water fountains is packed with verified budget tables, pipe-flow ratios, and rainfall statistics, yet the audience looks disengaged. Using the **E-P-L Audit**, which pillar is missing and why does that weaken the speech?",
        options: [
          "Pathos is missing, leaving strong Logos statistics sounding cold and emotionally distant.",
          "Logos is missing, leaving the speech packed with unverified feelings instead of evidence.",
          "Ethos is missing, because citing budget figures automatically makes speakers seem dishonest.",
          "Anaphora is missing, because audiences cannot follow statistical tables without repeated openings.",
        ],
        answerIndex: 0,
        hints: [
          "Check which Aristotelian appeal is already heavily represented by budget tables, ratios, and rainfall statistics.",
          "Ask what happens when a speech speaks only to the head without giving listeners a concrete human reason to care.",
        ],
        explanation:
          "Budget tables and rainfall statistics already deliver strong Logos, so the missing pillar is Pathos — without a relatable human scene, raw numbers feel cold and abstract. A common trap is blaming Ethos or assuming statistics alone persuade without emotional connection.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        question:
          "How should a Year 9 writer apply **the Steel-Man Test** while proofreading a counter-argument paragraph before submitting a discursive essay?",
        options: [
          "Check whether the rival argument has been shortened to a single sarcastic sentence.",
          "Verify that every opposing claim is immediately labelled biased or completely illogical.",
          "Confirm that the counter-argument paragraph ends without reaching any clear evaluation.",
          "Ask whether a sincere supporter of the rival view would agree you stated their best case fairly.",
        ],
        answerIndex: 3,
        hints: [
          "Imagine handing your counter-argument paragraph to someone who strongly holds the opposite opinion.",
          "Remember that steel-manning strengthens an opposing argument to its fairest form before answering it.",
        ],
        explanation:
          "The Steel-Man Test asks whether a supporter of the opposite view could read your concession and nod that you captured their strongest argument honestly. Students often confuse steel-manning with either shrinking the rival view into mockery or refusing to evaluate it afterwards.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "aristotelian-rhetoric",
        question:
          "A student revises a single body paragraph to pack in six metaphors, four exclamation marks, shouting capital letters, and three stacked rhetorical questions. Why does this **rhetorical overkill** backfire?",
        options: [
          "Stacked metaphors break standard comma-splice punctuation rules inside academic paragraphs.",
          "Examiners automatically prohibit using more than one rhetorical device across an entire essay.",
          "Overcrowding loud effects erodes Ethos and sounds manipulative instead of letting one sharp device land.",
          "Combining metaphors with rhetorical questions accidentally converts active voice into passive voice.",
        ],
        answerIndex: 2,
        hints: [
          "Recall Aristotle's emphasis on calibrated balance and the 'One Showstopper Per Minute' principle.",
          "Ask how a thoughtful judge or reader reacts when every single line shouts for attention.",
        ],
        explanation:
          "Cramming exaggerated effects and exclamation marks into one paragraph undermines Ethos by making the writer sound frantic and manipulative; reserving one crisp antithesis or tricolon at a turning point is far more memorable. A common misconception is assuming more devices automatically equal higher marks.",
      },
      {
        id: "discursive-writing-public-speaking-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "discursive-essay-structure",
        question:
          'On a complex discursive prompt such as *"Should cities ban private cars from downtown centres?"*, why can proposing a **qualified third compromise** (such as car-free cores paired with electric shuttles and disability exemptions) outperform a blunt yes-or-no verdict?',
        options: [
          "It lets the writer avoid addressing public health or accessibility data anywhere in the body.",
          "It synthesises competing real-world priorities into a practical judgement rather than ignoring trade-offs.",
          "It keeps the essay neutral by repeating that there are pros and cons on both sides.",
          "It turns a discursive essay into an emotional persuasive rant right at the final sentence.",
        ],
        answerIndex: 1,
        hints: [
          "Think about the real tension in the downtown car debate: cleaner air versus mobility for elderly or disabled residents.",
          "Distinguish an intelligent policy compromise from lazy fence-sitting.",
        ],
        explanation:
          "A qualified third compromise synthesises rival principles — protecting clean air while safeguarding essential mobility — showing high-band analytical maturity. Students often mistake a reasoned compromise for empty fence-sitting ('there are pros and cons'), when in fact a qualified compromise takes a decisive, practical stance.",
      },
    ],
  },

  // =========================================================================
  // PAPER M2: Tanglin Year 9 Public Speaking Competition & Delivery Craft
  // =========================================================================
  {
    id: "discursive-writing-public-speaking-m2",
    title: "MCQ Paper 2 — Speech Craft, Delivery & Q&A Mastery",
    questions: [
      {
        id: "discursive-writing-public-speaking-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "public-speaking-competition",
        question:
          "Which opening line is **most effective** in the first 15 seconds of the Tanglin Year 9 Public Speaking Competition?",
        options: [
          "Good afternoon judges, my name is Priya and today I will talk about sleep.",
          "At 1:17 a.m. last Tuesday, half the teenagers in this room were still wide awake.",
          "According to the Oxford English Dictionary, sleep is defined as resting your eyes.",
          "I hope you enjoy my three-minute speech, which has three main points to cover.",
        ],
        answerIndex: 1,
        hints: [
          "Skip throat-clearing introductions and dictionary clichés — look for an immediate, vivid hook aimed directly at the room.",
        ],
        explanation:
          "Opening immediately with a sharp timestamp ('1:17 a.m.') tied directly to 'the teenagers in this room' hooks curiosity and relevance inside five seconds.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "public-speaking-competition",
        question:
          "For a poised **3-minute** competition speech that includes deliberate pauses and vocal contrast, what is the ideal target word count?",
        options: [
          "Roughly 150–190 words",
          "Roughly 650–750 words",
          "Roughly 900–1,000 words",
          "Roughly 380–430 words",
        ],
        answerIndex: 3,
        hints: [
          "A natural, expressive speaking pace with room for dramatic pauses is roughly 130–140 words per minute.",
        ],
        explanation:
          "At ~130–140 words per minute, a 3-minute speech sits cleanly at 380–430 words — avoiding both awkward empty silence and breathless rushing.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "A finalist opens her speech by holding up a single tangled earphone wire to illustrate modern distraction, explores digital calm for two minutes, and finishes at 2:50 by slipping the neatly coiled wire into her pocket.\n\nWhat structural technique elevates this closing?",
        options: [
          "A cyclical call-back transforming the opening image",
          "A straw-man rebuttal dismantling audience questions",
          "A comma-splice transition joining two unrelated scenes",
          "A formal bibliography listing all cited research studies",
        ],
        answerIndex: 0,
        hints: [
          "Notice how the exact opening object returns at the very end, now changed ('tangled' → 'neatly coiled').",
          "Recall the signature closing move of winning competition speeches.",
        ],
        explanation:
          "Revisiting the opening image with transformed meaning ('tangled' to 'neatly coiled') delivers a memorable cyclical call-back that gives the speech artistic closure.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "Why is pausing silently for **two full seconds** *before* delivering your very first sentence a powerful stage habit?",
        options: [
          "It lets you silently read through the entire first paragraph on your card.",
          "It uses up precious competition time so you have less to memorise.",
          "It projects calm authority, settles the room, and earns quiet focus.",
          "It signals to the judges that you are nervous and need encouragement.",
        ],
        answerIndex: 2,
        hints: [
          "Think about how rushed speakers look when they start talking while still walking to the microphone.",
          "What does calm stillness communicate before a single word is spoken?",
        ],
        explanation:
          "Planting your feet, breathing, making eye contact, and holding two seconds of silence commands attention immediately and radiates poised Ethos.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "Which eye-contact technique feels most genuine and engaging to a hall of judges and peers?",
        options: [
          "Completing one clear thought while looking warmly at a real listener in Left, Centre, then Right zones.",
          "Sweeping your gaze rapidly back and forth across the back wall without stopping on any face.",
          "Staring continuously at your best friend in the front row so you never feel distracted.",
          "Keeping your eyes fixed calmly on your cue cards so you never mispronounce a syllable.",
        ],
        answerIndex: 0,
        hints: [
          "Compare mechanical 'sprinkler' scanning or staring at one spot against real human connection across the room.",
          "Remember Left–Centre–Right triangulation.",
        ],
        explanation:
          "Triangulating Left, Centre, and Right — holding gentle contact for one full phrase per zone — makes every section of the hall feel directly addressed.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "How should you format **cue cards** for a Year 9 public speaking final?",
        options: [
          "Print your entire 420-word speech in tiny 8-point font across one sheet.",
          "Write out every transition word in full cursive sentences so nothing is missed.",
          "Avoid numbering the cards so you can rearrange your points randomly on stage.",
          "Use bold 3–5 word bullet prompts, marked pause slashes, and clear card numbers.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happens if you glance down at a dense wall of tiny text mid-speech.",
          "Good cue cards act as quick visual anchors, not a script to read aloud.",
        ],
        explanation:
          "Numbered palm-sized cards with bold keyword anchors and pause marks (`/` or `//`) keep your eyes on the audience and prevent getting lost in dense prose.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "During a serious emotional turning point at 2:15 in your speech, which **vocal adjustment** usually commands the hall most powerfully?",
        options: [
          "Shouting at maximum volume while speeding up to show enthusiasm",
          "Slowing your pace slightly and dropping to a quieter, crisp tone",
          "Keeping the exact same pitch and speed from start to finish",
          "Adding nervous laughter right before delivering the serious point",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens physically in a noisy room when a confident speaker drops their voice and slows down.",
          "Contrast draws listeners in far better than relentless shouting.",
        ],
        explanation:
          "Deliberately slowing down and lowering volume creates magnetic vocal contrast, making listeners lean forward to catch every syllable.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "In the **Q&A** round after your speech, a judge asks for a national statistic you genuinely do not know. What is the strongest response?",
        options: [
          "Invent a plausible percentage like 'roughly 62%' so you sound confident.",
          "Say 'I have no idea, next question please' and look down at your shoes.",
          "Acknowledge honestly you lack that exact figure, then bridge calmly to evidence you do know.",
          "Change the subject completely and repeat your opening anecdote word for word.",
        ],
        answerIndex: 2,
        hints: [
          "Ask which action protects your **Ethos** (honesty and credibility) while still giving the judge real value.",
          "Never fabricate data in front of sharp judges!",
        ],
        explanation:
          "Admitting the gap candidly ('I don’t have the exact national percentage to hand…') and bridging cleanly to relevant evidence you know preserves Ethos and composure.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "What do the four letters of the **PREP** framework for crisp competition Q&A answers stand for?",
        options: [
          "Pause, Repeat, Exaggerate, Persuade",
          "Plan, Rehearse, Enunciate, Project",
          "Problem, Rhetoric, Emotion, Punchline",
          "Point, Reason, Example, Point",
        ],
        answerIndex: 3,
        hints: [
          "Think about how to structure a focused 30-second spoken answer so it never rambles off track.",
          "It opens and closes on the same direct takeaway, supported by why and a concrete case.",
        ],
        explanation:
          "PREP — Point, Reason, Example, Point — guarantees a focused, persuasive 25–35 second Q&A response that lands cleanly without trailing off.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "Why does a speech written *for the ear* use shorter average sentences and clear **signposting** (*'First… Yet consider the flip side…'*) compared with a written academic essay?",
        options: [
          "Live listeners cannot re-read a tangled clause, so acoustic landmarks keep them tracking every turn.",
          "Public speaking judges dislike formal vocabulary and prefer very simple primary-school words.",
          "Short sentences automatically prevent speakers from running out of breath during Q&A sessions.",
          "Signposting replaces the need to include any evidence or counter-arguments in the speech.",
        ],
        answerIndex: 0,
        hints: [
          "Think about the physical difference between reading text on paper versus hearing words vanish into air in real time.",
          "How do you make a live audience follow your structure effortlessly?",
        ],
        explanation:
          "Because spoken words vanish instantly, listeners rely on crisp syntax and audible signposts to track shifts between core pillars, counter-points, and conclusion.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "Which gesture and posture habit reinforces stage confidence most effectively?",
        options: [
          "Pacing constantly left and right while clicking a pen behind your back",
          "Gripping both edges of the lectern tightly with locked shoulders",
          "Standing balanced with open, purposeful gestures timed to key ideas",
          "Keeping both hands buried deep inside trouser pockets throughout",
        ],
        answerIndex: 2,
        hints: [
          "Compare restless nervous habits (pacing, pen-clicking, rigid gripping) against calm, open physical presence.",
          "Notice the word 'purposeful' — gestures should match meaning, not fidget.",
        ],
        explanation:
          "A grounded stance paired with open, deliberate hand gestures timed to contrasts or tricolons projects relaxed command rather than nervous energy.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "After delivering your final word at 2:58, what should you do in the **last two seconds** before stepping away?",
        options: [
          "Hurriedly mutter 'Yeah, so… that’s it, thanks' while walking off mid-syllable.",
          "Hold calm eye contact for one full beat so the final image resonates, then nod politely.",
          "Immediately ask the timekeeper aloud whether you stayed under three minutes.",
          "Shuffle your cue cards noisily into the microphone while exhaling with relief.",
        ],
        answerIndex: 1,
        hints: [
          "Think about how muttering 'so yeah, thanks' punctures a brilliant closing line.",
          "Let the silence after your final word do the work.",
        ],
        explanation:
          "Holding a poised beat of silence and eye contact lets your closing call-back echo across the room before applause breaks.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "public-speaking-competition",
        question:
          "Midway through your speech, you blank for a second on your next line. What recovery move preserves your **Ethos** best?",
        options: [
          "Pause calmly as if for effect, glance smoothly at your bold bullet anchor, and continue without apologising.",
          "Say 'Oh sorry, I completely forgot my script!' and laugh nervously into the microphone.",
          "Stop speaking for ten seconds while flipping back through earlier cue cards in panic.",
          "Skip straight to 'Thank you for listening' even though ninety seconds remain.",
        ],
        answerIndex: 0,
        hints: [
          "Remember: the audience does NOT have a copy of your script — they cannot tell a brief silent pause from a dramatic pause!",
          "Which action keeps the illusion of total poise intact?",
        ],
        explanation:
          "Because the audience never sees your script, a calm one-second pause while checking a bold bullet looks intentional and poised — whereas apologising breaks the spell immediately.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "public-speaking-competition",
        question:
          "Compare two ways of delivering a rhetorical question in a 3-minute speech:\n- Delivery 1: Ask the question and rush straight into the next sentence with zero gap.\n- Delivery 2: Ask the question with slightly raised clarity, then hold **1.5 seconds of silence** while meeting eyes across the hall.\n\nWhy does Delivery 2 multiply the rhetorical impact?",
        options: [
          "It lets listeners whisper answers aloud to their neighbours.",
          "It gives the speaker extra seconds to rewrite the ending mentally.",
          "It turns an emotional appeal into an objective statistical proof.",
          "The silence forces each listener’s own brain to answer the question.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happens inside an audience member’s head during the beat *after* a pointed question.",
          "If you race straight on, does the listener ever actually reflect?",
        ],
        explanation:
          "A deliberate 1.5-second pause turns a rhetorical question from mere decoration into active persuasion: listeners mentally supply the answer themselves.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "public-speaking-competition",
        question:
          "During Q&A, a judge frames a slightly hostile question: *'Isn’t your whole proposal completely unrealistic for busy state schools?'* Which opening move shows peak debating maturity?",
        options: [
          "Snap back defensively: 'No, you clearly misunderstood my second pillar!'",
          "Stay warm and calm: 'That’s a crucial practicality test — let’s look at how a low-cost pilot works…'",
          "Agree completely: 'Yes, you’re right, my proposal probably wouldn’t work in real life.'",
          "Ignore the question about cost and recite your closing call-back a second time.",
        ],
        answerIndex: 1,
        hints: [
          "Avoid both aggressive defensiveness and collapsing under pressure.",
          "Validate the legitimacy of the practical test, then pivot straight into concrete proof.",
        ],
        explanation:
          "Calmly reframing a sharp challenge as a 'crucial practicality test' disarms hostility, displays mature Ethos, and pivots directly into a concrete PREP rebuttal.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "In the **3-Minute Speech Blueprint**, what is the strategic advantage of placing the **Counter & Pivot** stage around **1:15–2:00** (after Pillar 1 and before the Climax)?",
        options: [
          "It fills the middle minute so the speaker can avoid preparing any closing call-back.",
          "It lets the speaker save their central thesis until the final thirty seconds of the round.",
          "It pre-empts the hall's main objection once your core case is clear, boosting credibility before the climax.",
          "It forces judges to forget the opening hook so they focus only on opposing viewpoints.",
        ],
        answerIndex: 2,
        hints: [
          "Look at the five-stage arc: Hook → Pillar 1 (Core Case) → Counter & Pivot → Climax & Call → Cyclical Call-Back.",
          "Think about when listeners naturally start thinking 'Wait, what about the other side?'",
        ],
        explanation:
          "Addressing the most obvious objection right after establishing Pillar 1 anticipates audience doubts at the exact moment they arise, strengthening Ethos before lifting emotional energy into the climax. A common student mistake is ignoring objections altogether or pushing the main thesis to the end.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "When annotating palm-sized cue cards for a competition speech, what pacing distinction do a single slash (`/`) and a double slash (`//`) signal?",
        options: [
          "A single slash marks a brief one-beat breath, whereas a double slash cues a full two-second dramatic pause.",
          "A single slash cues shouting at full volume, whereas a double slash cues whispering through the whole card.",
          "A single slash warns to speed up immediately, whereas a double slash signals skipping to the closing line.",
          "A single slash divides Paragraphs 1 and 2, whereas a double slash signals stepping down from the lectern.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the 'Mark Your Pauses' cue-card strategy from the guide.",
          "Compare a short natural breathing beat against a deliberate 2-second silence before a punchline.",
        ],
        explanation:
          "Marking `/` for a quick one-beat breath and `//` for a deliberate two-second dramatic pause gives speakers instant visual pacing anchors under stage adrenaline. Students often assume pause symbols mean cutting content or changing volume drastically rather than controlling silence cleanly.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "According to the **3-Minute Speech Blueprint**, which pairing inside **Pillar 1 (0:20–1:15)** anchors a speaker's central thesis most persuasively?",
        options: [
          "Reading two full dictionary definitions followed by an apology for speaking too quickly.",
          "Reciting five unrelated statistics in a row without telling listeners your main argument.",
          "Delivering a loud vocal climax immediately before introducing any evidence or story.",
          "Establishing your thesis with one sharp Logos anchor paired with one relatable Pathos story.",
        ],
        answerIndex: 3,
        hints: [
          "Check what Pillar 1 needs to achieve right after your 15-second hook grabs attention.",
          "Think about marrying head (proof) and heart (human detail) early in your core case.",
        ],
        explanation:
          "Pairing a sharp Logos anchor with one relatable Pathos story inside Pillar 1 grounds your central thesis in both reason and empathy right after the hook. Students often overload Pillar 1 with dry statistics alone or burn their vocal climax far too early.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "public-speaking-competition",
        question:
          "Why does holding palm-sized cue cards with **5–6 bold bullet anchors** outperform reading from a word-for-word printed script during a public speaking final?",
        options: [
          "Cue cards force you to cut out all Logos evidence so you can improvise random jokes.",
          "Bullet anchors let you maintain natural eye contact and speak *with* listeners rather than reading *at* paper.",
          "Printed scripts are automatically disqualified unless every sentence is written in passive voice.",
          "Small cards make your speech sound faster so you can pack 750 words into three minutes.",
        ],
        answerIndex: 1,
        hints: [
          "Notice the guide's exact contrast: speaking *with* an audience versus reading *at* them.",
          "Think about what happens to your voice, posture, and eye contact when your eyes lock onto dense lines of prose.",
        ],
        explanation:
          "Bold keyword anchors jog your memory with a half-second glance, freeing your eyes, posture, and vocal phrasing to connect directly *with* the hall. Many nervous speakers cling to full written scripts thinking it guarantees accuracy, yet reading word for word creates flat monotone delivery and breaks eye contact.",
      },
      {
        id: "discursive-writing-public-speaking-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "public-speaking-competition",
        question:
          "A Year 9 finalist drafts a **750-word** speech for a strict **3-minute** competition round and argues she can fit everything in by talking nonstop at 250 words per minute. What specific stagecraft failure will this cause?",
        options: [
          "Speaking faster than 200 words per minute violates formal essay rules about irregular plurals.",
          "Judges dislike speeches longer than 300 words because shorter talks never require counter-arguments.",
          "Nonstop sprinting erases strategic pauses, flattens vocal contrast, and prevents listeners from absorbing key pivots.",
          "Fast delivery guarantees higher Pathos marks even when the speaker runs out of breath mid-sentence.",
        ],
        answerIndex: 2,
        hints: [
          "Compare 250 words per minute against the poised ~130–140 words-per-minute competition pace.",
          "Ask what happens to your rhetorical questions, pauses, and listeners' comprehension when every syllable races past.",
        ],
        explanation:
          "Racing through 750 words at 250 wpm destroys strategic pauses and vocal variation, overwhelming listeners who cannot rewind live speech. A classic competition trap is believing more words equal a stronger argument, when trimming to ~380–430 words lets every punchline and pause resonate.",
      },
    ],
  },

  // =========================================================================
  // PAPER M3: Year 9 SPaG — Punctuation, Syntax & Academic Register
  // =========================================================================
  {
    id: "discursive-writing-public-speaking-m3",
    title: "MCQ Paper 3 — SPaG Precision, Punctuation & Syntax",
    questions: [
      {
        id: "discursive-writing-public-speaking-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence contains a **comma splice**?",
        options: [
          "Although the hall was crowded, every listener fell quiet.",
          "The speaker paused briefly, met the judges’ eyes, and smiled.",
          "The debate ran overtime, the chair allowed one final question.",
          "Because the evidence was clear, the committee revised its plan.",
        ],
        answerIndex: 2,
        hints: [
          "Apply the Full-Stop Test: look for a bare comma sitting between two complete sentences.",
        ],
        explanation:
          "'The debate ran overtime' and 'the chair allowed one final question' are both full independent clauses — joining them with only a comma creates a comma splice.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence fixes the classic **`however`** comma splice accurately?",
        options: [
          "Solar panels demand high upfront investment; however, they slash energy bills within five years.",
          "Solar panels demand high upfront investment, however, they slash energy bills within five years.",
          "Solar panels demand high upfront investment, however; they slash energy bills within five years.",
          "Solar panels demand high upfront investment: however they slash energy bills within five years.",
        ],
        answerIndex: 0,
        hints: [
          "Remember: 'however' is NOT a FANBOYS conjunction — it needs a semicolon (or full stop) BEFORE it and a comma AFTER it.",
        ],
        explanation:
          "Between two independent clauses, place a semicolon before 'however' and a comma after it: `…investment; however, they…`.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence uses **`its`** and **`it's`** with 100% accuracy?",
        options: [
          "Its clear that the charity lost it's funding last autumn.",
          "It's clear that the charity lost it's funding last autumn.",
          "Its clear that the charity lost its funding last autumn.",
          "It's clear that the charity lost its funding last autumn.",
        ],
        answerIndex: 3,
        hints: [
          "Test each slot with 'it is': only the slot where 'it is' makes sense takes an apostrophe.",
        ],
        explanation:
          "'It's' contracts 'It is' ('It is clear…'), while 'its' (no apostrophe) shows possession ('its funding').",
      },
      {
        id: "discursive-writing-public-speaking-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence uses a **colon (`:`)** with strict grammatical accuracy?",
        options: [
          "Strong speeches rely on: calm pacing, clear signposting, and vivid stories.",
          "Strong speeches rely on three essentials: calm pacing, clear signposting, and vivid stories.",
          "Strong speeches rely on calm pacing: and clear signposting plus vivid stories.",
          "Although strong speeches rely on: calm pacing, clear signposting matters too.",
        ],
        answerIndex: 1,
        hints: [
          "Check the words BEFORE the colon — they should form a complete, standalone clause.",
          "Never break a verb or preposition ('rely on:') straight into a list with a colon.",
        ],
        explanation:
          "A colon should follow a complete independent clause ('Strong speeches rely on three essentials') to introduce the list or explanation cleanly.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence uses a **semicolon (`;`)** accurately?",
        options: [
          "Because the rain intensified; the outdoor rehearsal moved indoors.",
          "She packed three essentials; cue cards, water, and a stopwatch.",
          "Essays persuade the silent reader; speeches must move a live room.",
          "Although the panel asked tough questions; Kabir stayed composed.",
        ],
        answerIndex: 2,
        hints: [
          "Check BOTH sides of the semicolon: each side must be able to stand alone as a full sentence (unless separating complex list items).",
          "Eliminate sentences starting with 'Because' or 'Although' right before a semicolon.",
        ],
        explanation:
          "Both 'Essays persuade the silent reader' and 'speeches must move a live room' are tightly linked independent clauses — the ideal match for a semicolon.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "A report refers to the opinions of **all the Year 9 students** (plural) and the play area belonging to **the children** (irregular plural). Which phrase punctuates both possessives accurately?",
        options: [
          "the student's opinions and the childrens' play area",
          "the students' opinions and the children's play area",
          "the students's opinions and the childrens's play area",
          "the students opinions and the childrens play area",
        ],
        answerIndex: 1,
        hints: [
          "Regular plural ending in -s ('students'): place the apostrophe AFTER the s (`students'`).",
          "Irregular plural NOT ending in -s ('children'): add `'s` (`children's`).",
        ],
        explanation:
          "Regular plural possessives take `s'` (`students'`), whereas irregular plurals like `children` do not end in -s and therefore take `'s` (`children's`).",
      },
      {
        id: "discursive-writing-public-speaking-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence is written in the **active voice**?",
        options: [
          "The student council drafted the new sustainability charter.",
          "The new sustainability charter was drafted by the student council.",
          "Several recycling bins were relocated near the canteen gates.",
          "A formal apology was issued after the delayed timetable change.",
        ],
        answerIndex: 0,
        hints: [
          "Try the 'by zombies' test after each verb — passive clauses accept 'by zombies' smoothly.",
          "In active voice, the doer of the action sits right in the subject slot.",
        ],
        explanation:
          "'The student council drafted…' puts the actor first performing the verb directly (active voice); the other three options all use passive `be + past participle` constructions.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Read this pair of sentences:\n- Version 1: *\"Three classrooms were left unlocked overnight, and equipment was misplaced.\"*\n- Version 2: *\"Security staff left three classrooms unlocked overnight and misplaced equipment.\"*\n\nWhy might an official apology deliberately prefer **Version 1 (passive voice)**?",
        options: [
          "Passive voice makes the sentence shorter and punchier for headlines.",
          "Passive voice guarantees the reader knows exactly who holds responsibility.",
          "Passive voice automatically converts an informal tone into vivid Pathos.",
          "Passive voice hides the responsible agent to soften accountability and blame.",
        ],
        answerIndex: 3,
        hints: [
          "Ask: in Version 1, WHO left the classrooms unlocked? Notice the missing subject!",
          "Think about why politicians and institutions sometimes omit the doer.",
        ],
        explanation:
          "Agentless passive voice ('were left… was misplaced') removes the person or group responsible, cushioning institutional blame.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          'Which sentence uses **paired dashes (`— … —`)** effectively to highlight emphatic parenthetical detail?',
        options: [
          "The winning speech — lasted three minutes — and moved the judges.",
          "The winning speech — written on the bus that morning — stunned every judge.",
          "The winning speech stunned — every judge in the packed hall.",
          "The winning speech — although brief, stunned every judge in the hall.",
        ],
        answerIndex: 1,
        hints: [
          "Remove everything between the two dashes: the remaining outer words must still read as a complete, grammatical sentence!",
          "Check also that paired dashes are symmetric (dash opens, dash closes — not dash + comma).",
        ],
        explanation:
          "Removing '— written on the bus that morning —' leaves the intact clause 'The winning speech stunned every judge', while the dashes spotlight the surprising twist.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence uses a **FANBOYS** coordinating conjunction with a comma accurately to join two independent clauses?",
        options: [
          "The park stayed open late, therefore families walked home together.",
          "The park stayed open late, however few visitors brought torches.",
          "The park stayed open late, yet fewer litter problems occurred.",
          "The park stayed open late, moreover streetlamps lit every trail.",
        ],
        answerIndex: 2,
        hints: [
          "Check FANBOYS: For, And, Nor, But, Or, Yet, So.",
          "Words like 'therefore', 'however', and 'moreover' are conjunctive adverbs — they cause comma splices after a bare comma!",
        ],
        explanation:
          "'Yet' is one of the seven FANBOYS coordinating conjunctions, so `, yet` validly joins two independent clauses; 'therefore', 'however', and 'moreover' require a semicolon or full stop.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence opens with a **fronted participle phrase** to vary Year 9 academic syntax cleanly (without creating a dangling modifier)?",
        options: [
          "Weighing both budgets carefully, the council opted for electric buses.",
          "Weighing both budgets carefully, electric buses were opted for quickly.",
          "Weighing both budgets carefully; the council opted for electric buses.",
          "Weighing both budgets carefully the council, opted for electric buses.",
        ],
        answerIndex: 0,
        hints: [
          "Check who is doing the 'Weighing': the noun immediately after the comma must be the person/group actually weighing the budgets!",
          "Also check punctuation: a fronted phrase takes a comma, never a semicolon.",
        ],
        explanation:
          "'the council' sits right after the comma as the logical agent doing the weighing, cleanly punctuated with a single comma.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence is completely **free of unnecessary plural apostrophes**?",
        options: [
          "Several Year 9 essay's from the 1990's examined digital camera's.",
          "Several Year 9 essays from the 1990's examined digital cameras.",
          "Several Year 9 essays from the 1990s examined digital cameras.",
          "Several Year 9 essay's from the 1990s examined digital cameras.",
        ],
        answerIndex: 2,
        hints: [
          "Simple plurals — including decades like '1990s' — NEVER take an apostrophe!",
          "Check every single plural word: essays, 1990s, cameras.",
        ],
        explanation:
          "None of 'essays', '1990s', or 'cameras' show possession or contraction, so zero apostrophes belong in the sentence.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "spag-syntax-precision",
        question:
          "When is using **semicolons inside a list** the *only* clear grammatical choice?",
        options: [
          "Whenever a list contains three or more short single-word nouns.",
          "Whenever the writer wants the list to look more formal than a comma list.",
          "Whenever a list opens immediately after the verb 'including'.",
          "Whenever individual items in the list already contain internal commas.",
        ],
        answerIndex: 3,
        hints: [
          "Picture this list: 'delegates from Kyoto, Japan; Bergen, Norway; and Valdivia, Chile'.",
          "Why would commas alone turn that sentence into six separate places instead of three?",
        ],
        explanation:
          "When list items contain internal commas (e.g. 'Kyoto, Japan; Bergen, Norway; and Valdivia, Chile'), semicolons act as 'super-commas' to prevent ambiguity.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "spag-syntax-precision",
        question:
          'Compare the punctuation effect in these two grammatically valid sentences:\n- Sentence 1: *"The survey exposed one uncomfortable truth; half of pupils sleep beside unlocked phones."*\n- Sentence 2: *"The survey exposed one uncomfortable truth: half of pupils sleep beside unlocked phones."*\n\nWhy is the **colon** in Sentence 2 stylistically sharper than the semicolon?',
        options: [
          "The second clause is a fragment that cannot legally follow a semicolon.",
          "The second clause directly defines and reveals 'one uncomfortable truth', which is a colon’s exact signal.",
          "Semicolons are prohibited whenever a sentence mentions survey percentages or numbers.",
          "Colons always force the reader to pause twice as long as a full stop.",
        ],
        answerIndex: 1,
        hints: [
          "Notice the setup phrase 'one uncomfortable truth' — it creates anticipation for a reveal.",
          "Which punctuation mark acts as an arrow pointing straight into an explanation or reveal?",
        ],
        explanation:
          "While both clauses are independent, the second clause explicitly reveals what 'one uncomfortable truth' IS — making the colon far more purposeful than a semicolon.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence maintains **formal academic discursive register** without slipping into slang, clichés, or grammatical errors?",
        options: [
          "Loads of experts reckon homework is kinda pointless, however, parents totally freak out without it.",
          "At the end of the day, homework is a massive pain, it's benefits are basically zero for kids.",
          "Although excessive nightly homework can erode adolescent sleep, targeted practice consolidates long-term mastery.",
          "Being as homework stresses out Year 9's, schools ought to bin it pronto for everybody's sake.",
        ],
        answerIndex: 2,
        hints: [
          "Check both register (formal academic vocabulary vs slang like 'reckon', 'kinda', 'bin it') and punctuation accuracy.",
          "Notice the subordinate opening 'Although…' balancing two nuanced ideas cleanly.",
        ],
        explanation:
          "Precise academic verbs ('erode', 'consolidates'), balanced syntax ('Although…'), and flawless SPaG maintain authoritative Year 9 discursive register.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence uses **`it's`** accurately as a contraction of ***it has*** (rather than *it is* or possession)?",
        options: [
          "It's taken three terms for the recycling council to halve its canteen waste.",
          "It's clear that the recycling council reduced it's canteen waste significantly.",
          "Its taken three terms for the recycling council to halve it's canteen waste.",
          "The recycling council revised it's guidelines after checking its canteen waste.",
        ],
        answerIndex: 0,
        hints: [
          "Expand every `it's` / `its` into either *it is* or *it has* to check which contraction works grammatically.",
          "Remember that possessive `its` ('its canteen waste') NEVER takes an apostrophe.",
        ],
        explanation:
          "'It's taken three terms…' expands cleanly to 'It has taken three terms', while 'its canteen waste' uses apostrophe-free possessive `its`. Many students forget that `it's` contracts both *it is* and *it has*, or mistakenly insert an apostrophe into possessive `its`.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "A student wants to elevate a discursive essay on local transport by placing a **prepositional phrase** at the start of the sentence. Which draft punctuates that opener accurately?",
        options: [
          "Beneath the glossy campaign slogans; local bus timetables reveal steep funding cuts.",
          "Beneath the glossy campaign slogans, revealing steep funding cuts in timetables.",
          "Beneath the glossy campaign slogans local bus timetables, reveal steep funding cuts.",
          "Beneath the glossy campaign slogans, local bus timetables reveal steep funding cuts.",
        ],
        answerIndex: 3,
        hints: [
          "Identify the fronted prepositional phrase ('Beneath the glossy campaign slogans') and check what mark separates it from the main clause.",
          "Make sure the main clause after the comma contains a complete subject and finite verb, and never place a semicolon after a phrase.",
        ],
        explanation:
          "A single comma separates the fronted prepositional phrase ('Beneath the glossy campaign slogans,') cleanly from the complete main clause ('local bus timetables reveal steep funding cuts'). Common traps include putting a semicolon after a non-clause opener or splitting the subject from its verb with a stray comma.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          'Why is the sentence *"Effective discursive writing requires three habits, including: fair steel-manning, crisp signposting, and qualified conclusions"* grammatically flawed?',
        options: [
          "A list of three items must always be separated by semicolons instead of commas.",
          "A colon should follow a complete independent clause rather than interrupting 'including'.",
          "The phrase 'three habits' requires an apostrophe before the list can begin.",
          "Academic discursive essays forbid listing more than two techniques inside one sentence.",
        ],
        answerIndex: 1,
        hints: [
          "Read the exact words leading up to the colon: '…requires three habits, including:'.",
          "Recall the guide's rule: never drop a bare colon right after 'are' or 'including'.",
        ],
        explanation:
          "A colon must normally follow a complete independent clause ('Effective discursive writing requires three habits: fair steel-manning…') rather than breaking directly after 'including' or 'are'. Students frequently treat a colon like a casual label after 'including:', splitting a verb or participle from its objects.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "spag-syntax-precision",
        question:
          "Although Year 9 writers should default to **active voice**, in which specific context is **passive voice** genuinely the most effective stylistic choice?",
        options: [
          "In a scientific method report where the experimental procedure matters more than who poured the liquid.",
          "In a personal competition speech hook where you want to show immediate human responsibility.",
          "In a newspaper headline where you want to make an active decision-maker punchier and clearer.",
          "In every discursive thesis statement so that the essay sounds longer and more mysterious.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the two deliberate uses of passive voice highlighted in the guide: scientific objectivity and analysing evasive political apologies.",
          "Ask when the action itself truly outweighs who performed it.",
        ],
        explanation:
          "Scientific methods deliberately favour passive voice (such as 'Fifty millilitres of rainwater were filtered through gauze') because the repeatable procedure matters more than the individual student. A common trap is overusing clunky passive constructions in persuasive essays thinking it sounds more formal.",
      },
      {
        id: "discursive-writing-public-speaking-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence repairs a comma splice involving the conjunctive adverb **`therefore`** with 100% accuracy?",
        options: [
          "The ferry timetable proved unreliable, therefore, commuters shifted to coastal rail.",
          "The ferry timetable proved unreliable, therefore; commuters shifted to coastal rail.",
          "The ferry timetable proved unreliable: therefore commuters shifted to coastal rail.",
          "The ferry timetable proved unreliable; therefore, commuters shifted to coastal rail.",
        ],
        answerIndex: 3,
        hints: [
          "Check whether `therefore` is one of the seven FANBOYS coordinating conjunctions — it is not!",
          "Like `however`, `therefore` between two complete clauses requires a semicolon (or full stop) BEFORE it and a comma AFTER it.",
        ],
        explanation:
          "Because `therefore` is a conjunctive adverb rather than a FANBOYS conjunction, placing a semicolon before it and a comma after it (`…unreliable; therefore, commuters…`) resolves the comma splice cleanly. Students often mistakenly put a bare comma before `therefore` or move the semicolon to the wrong side of the word.",
      },
    ],
  },

  // =========================================================================
  // PAPER M4: Rhetorical Precision, Register & Discursive Nuance
  // =========================================================================
  {
    id: "discursive-writing-public-speaking-m4",
    title: "MCQ Paper 4 — Rhetorical Precision, Register & Discursive Nuance",
    questions: [
      {
        id: "discursive-writing-public-speaking-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "discursive-essay-structure",
        question:
          'Which opening paragraph best frames a **balanced discursive essay** on the motion *"Should coding be mandatory for all secondary pupils?"*?',
        options: [
          "Mandatory coding is an awful idea because teenagers already stare at glowing screens far too long every day!",
          "Yesterday my friend built a cool quiz app in ten minutes, which reminded me how fun computer lessons can be.",
          "Compulsory coding equips young citizens for an automated economy, yet crowding the timetable risks squeezing music, drama, and humanities.",
          "In conclusion, mandatory coding has lots of benefits and lots of drawbacks, so every teenager will hold a different view.",
        ],
        answerIndex: 2,
        hints: [
          "Look for an opening that names the genuine competing tension calmly without ranting or jumping straight to a fence-sitting conclusion.",
        ],
        explanation:
          "Setting economic readiness directly alongside timetable pressure on music and humanities frames the core discursive tension with calm academic poise. Students often slip into angry exclamation-filled rants or casual personal diary openings that undermine discursive register.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this persuasive speech extract:\n\n*"Give students time to question. Give students space to stumble. Give students mentors who genuinely listen."*\n\nWhich rhetorical device is created by repeating *"Give students"* at the start of all three clauses?',
        options: [
          "Anaphora",
          "Hypophora",
          "Antithesis",
          "Euphemism",
        ],
        answerIndex: 0,
        hints: [
          "Look strictly at the exact repeated opening words across consecutive sentences ('Give students…').",
        ],
        explanation:
          "Repeating the exact opening phrase 'Give students' across consecutive clauses is anaphora, building rhythmic unity and rising insistence. Students frequently confuse anaphora (repeated clause openings) with antithesis (mirror-image opposites) or hypophora (asking and answering a question).",
      },
      {
        id: "discursive-writing-public-speaking-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "discursive-essay-structure",
        question:
          'In an essay on plant-based canteen Mondays, a writer claims: *"Anyone who questions meat-free Mondays simply hates vegetables and wants rainforests destroyed."* Which reasoning error weakens this line?',
        options: [
          "Deploying a qualified policy synthesis",
          "Applying Aristotelian Logos statistics",
          "Practising fair steel-manning concession",
          "Attacking a weak straw-man caricature",
        ],
        answerIndex: 3,
        hints: [
          "Ask whether real critics of meat-free Mondays actually 'want rainforests destroyed', or whether their argument has been twisted into an absurd caricature.",
        ],
        explanation:
          "Reducing opponents' real concerns (such as nutrition variety, cultural dishes, or student choice) to 'hating vegetables' and 'wanting rainforests destroyed' is a textbook straw-man fallacy. Mistaking aggressive mockery for steel-manning costs marks rapidly in discursive writing.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this opening from a Year 9 assembly talk:\n\n*"As someone who once dismissed peer-tutoring schemes as awkward until I watched two reluctant Year 7 readers finish their first novel last term, I learned how wrong first impressions can be."*\n\nWhich Aristotelian appeal is primarily established here?',
        options: [
          "Logos through verified national literacy percentages",
          "Ethos through candid self-reflection and lived experience",
          "Antithesis through balanced parallel contrasts",
          "Pathos through theatrical hyperbolic exclamation",
        ],
        answerIndex: 1,
        hints: [
          "Notice the guide's example of Ethos: 'As someone who once supported…' — honest personal evolution builds audience trust.",
        ],
        explanation:
          "Openly admitting a changed mind grounded in direct lived experience earns the audience's trust and projects fair-minded character — classic Ethos. A common student trap is thinking Ethos only comes from formal job titles rather than honesty, humility, and shared values.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this sentence from an urban-planning article:\n\n*"A resilient neighbourhood needs shaded walkways, reliable night buses, and welcoming public benches."*\n\nWhat rhetorical effect does the **tricolon** create here?',
        options: [
          "It pre-empts a tough judge's objection by asking and answering a question immediately.",
          "It contrasts two diametrically opposed moral values inside mirror-image clauses.",
          "It delivers rhythmic completeness that feels punchy, structured, and effortless to remember.",
          "It disguises a lack of logical evidence behind exaggerated emotional melodrama.",
        ],
        answerIndex: 2,
        hints: [
          "Notice the three parallel adjective-noun phrases ('shaded walkways', 'reliable night buses', 'welcoming public benches').",
          "Recall why grouping ideas in threes appeals so reliably to both the ear and memory.",
        ],
        explanation:
          "Three parallel phrases form a tricolon, giving the line satisfying acoustic completeness and memorability. Students sometimes confuse the effect of a tricolon with hypophora (question + answer) or antithesis (sharp binary contrast).",
      },
      {
        id: "discursive-writing-public-speaking-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        question:
          'A writer begins a CAR paragraph on banning high-caffeine energy drinks for under-sixteens:\n*"Admittedly, corner-shop owners raise a practical concern that checking identification slows busy after-school queues."*\n\nWhich follow-up sentence best executes the **Analyse/Pivot and Rebut** steps?',
        options: [
          "Furthermore, shopkeepers probably just want teenagers to lose sleep so they can sell extra cans.",
          "Therefore, there are valid retail arguments and health arguments so everyone should choose freely.",
          "In addition, energy drinks come in bright metallic cans that attract younger shoppers easily.",
          "Nevertheless, paediatric sleep studies link adolescent caffeine spikes to anxiety and disrupted focus, outweighing minor checkout delays.",
        ],
        answerIndex: 3,
        hints: [
          "Look for a formal pivot marker ('Nevertheless', 'However', 'Conversely') followed by evidence showing why health carries greater weight than queue speed.",
          "Eliminate straw-man attacks, empty fence-sitting, and markers that merely add instead of pivoting.",
        ],
        explanation:
          "'Nevertheless' signals a clean analytical turn, and weighing paediatric sleep evidence against 'minor checkout delays' demonstrates why public health carries greater weight. Choosing 'Furthermore' fails to pivot, while attacking shopkeepers' motives collapses back into a straw man.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          'Compare these two speech lines:\n- Line X: *"We must fund clinics. We must train nurses. We must trust evidence."*\n- Line Y: *"We should build bridges of trust, not walls of suspicion."*\n\nWhich statement distinguishes the two micro-devices accurately?',
        options: [
          "Line X uses anaphora through repeated clause openings; Line Y uses antithesis through balanced opposites.",
          "Line X uses antithesis through escalating verbs; Line Y uses anaphora through paired nouns.",
          "Line X uses hypophora to steer audience doubts; Line Y uses tricolon through three parallel images.",
          "Both lines rely exclusively on melodramatic Pathos rather than structured rhetorical syntax.",
        ],
        answerIndex: 0,
        hints: [
          "Look at what repeats at the START of every sentence in Line X ('We must…').",
          "Now look at the mirror-image opposition inside Line Y ('bridges of trust' vs 'walls of suspicion').",
        ],
        explanation:
          "Line X repeats 'We must' at the opening of consecutive clauses (anaphora), whereas Line Y sets 'bridges of trust' directly against 'walls of suspicion' in balanced syntax (antithesis). Confusing anaphora and antithesis is one of the most frequent Year 9 exam mistakes.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        question:
          "Inside a discursive body paragraph supporting neighbourhood community gardens, you have presented one reason (cooler microclimates) and now want to add a **second reinforcing point** (fresh local produce) without reversing direction. Which discourse marker fits best?",
        options: [
          "Conversely,",
          "Furthermore,",
          "Nevertheless,",
          "Admittedly,",
        ],
        answerIndex: 1,
        hints: [
          "Check the logical job of each marker: addition vs concession vs contrast pivot.",
          "You are building further weight on the SAME side of the argument, not turning to the rival side.",
        ],
        explanation:
          "'Furthermore' signals clean academic addition on the same side of the argument. Students often misapply 'Conversely' or 'Nevertheless' when adding a supporting point, accidentally signalling a contradiction that confuses the reader.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          "A charity appeal speech relies entirely on four tearful stories of flooded households without supplying any repair budget, flood-engineering logic, or verifiable outcome data. According to Aristotle's triad, what weakness undermines this speech?",
        options: [
          "Excessive Logos leaves listeners emotionally detached from the residents' experience.",
          "Too much Ethos stops the audience from trusting the speaker's personal motives.",
          "Using four anecdotes automatically converts emotional Pathos into formal antithesis.",
          "Without Logos to prove the plan works, heavy Pathos risks feeling manipulative or unverified.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the guide's warning about what happens when one Aristotelian pillar operates completely alone.",
          "Ask what thoughtful listeners wonder when a speaker tugs hard at their heartstrings without explaining how the solution actually works.",
        ],
        explanation:
          "As Aristotle showed, Pathos without Logos feels emotionally manipulative because listeners have no logical proof that their support will solve the problem. A common student mistake is assuming strong emotion alone makes a speech persuasive even when evidence is absent.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        question:
          'A Year 9 writer opens a counter-argument with: *"Admittedly, a few stubborn traditionalists still cling to handwritten exams, which is obviously outdated."* Why does this sentence fail as genuine **steel-manning** despite starting with *Admittedly*?',
        options: [
          "It forgets to include a semicolon immediately after the opening adverb 'Admittedly'.",
          "It spends too many words praising handwritten exams before offering any rebuttal.",
          "Loaded sneering words like 'stubborn' and 'obviously outdated' mock opponents instead of stating their strongest case.",
          "It opens with a concession marker rather than waiting until the conclusion to mention opposing views.",
        ],
        answerIndex: 2,
        hints: [
          "Apply the Steel-Man Test: would a sincere supporter of handwritten exams feel fairly represented by 'stubborn traditionalists' and 'obviously outdated'?",
          "Look past the opening word 'Admittedly' to examine the tone and substance of the claim.",
        ],
        explanation:
          "True steel-manning states the opponent's best logical case fairly (such as testing unassisted recall under equal conditions); sneaking in dismissive words like 'stubborn' and 'obviously outdated' turns a fake concession back into a straw man. Adding 'Admittedly' at the front never fixes a mocking tone.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this extract from a student talk on phone-free lunchtimes:\n\n*"Could one quiet hour without notifications really transform a school day? Recent trial logs suggest it does far more: it revives unhurried conversation."*\n\nWhy is **hypophora** more effective here than leaving the question unanswered?',
        options: [
          "Answering immediately keeps control of audience logic and steers sceptics straight to the intended proof.",
          "Answering immediately prevents the speaker from needing to pause or make eye contact onstage.",
          "Answering immediately turns a balanced discursive argument into a one-sided emotional rant.",
          "Answering immediately replaces the need for any Logos evidence or trial examples later.",
        ],
        answerIndex: 0,
        hints: [
          "Think about what might happen if a sceptical listener silently answers an open question with 'No, probably not!'",
          "Recall why hypophora gives a speaker total command of the room.",
        ],
        explanation:
          "If left hanging, a sceptical listener might mentally answer 'No'; by answering immediately with concrete trial evidence, hypophora pre-empts doubt and steers audience reasoning cleanly. Students often treat hypophora as identical to an open rhetorical question, missing its decisive control.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        question:
          "Which combination of features accurately defines a **high-band discursive essay** rather than one-sided persuasion?",
        options: [
          "Passionate first-person urgency, dismissed counter-views, and an immediate fixed stance from line one.",
          "Measured academic register, tentative qualifiers like *arguably*, steel-manned counter-views, and a weighed verdict.",
          "Casual conversational slang, equal lists of bullet pros and cons, and no final conclusion.",
          "Frequent exclamation marks, dramatic rhetorical questions, and personal anecdotes replacing evidence.",
        ],
        answerIndex: 1,
        hints: [
          "Check the three rows of the guide's Discursive vs One-Sided Persuasion comparison table: Goal, Register, and Opposing View.",
          "Eliminate both one-sided persuasion and fence-sitting lists with no verdict.",
        ],
        explanation:
          "High-band discursive essays combine a measured, tentative academic register ('arguably, nevertheless, on balance') with steel-manned counter-arguments and a reasoned closing synthesis. A frequent exam error is confusing discursive balance with either fiery persuasion or refusing to reach a verdict.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this excerpt from a speech on city flood resilience:\n\n*"Pouring concrete over every riverbank is like sealing every drain in a bathroom and acting surprised when the floor floods; restoring sponge parks lets water sink naturally before streets submerge."*\n\nWhy does this sentence function primarily as **Logos**?',
        options: [
          "It relies on dramatic exclamation and tragic personal memories to provoke tears.",
          "It cites the speaker's fifteen-year professional engineering qualifications to earn trust.",
          "It repeats the exact same opening phrase three times to build musical urgency.",
          "It uses a clear logical analogy and cause-and-effect chain to demonstrate why sponge parks work.",
        ],
        answerIndex: 3,
        hints: [
          "Notice there are no numbers here — yet Logos covers more than statistics!",
          "Look closely at the bathroom-drain comparison and the clear physical cause-and-effect link.",
        ],
        explanation:
          "Logos persuades the mind not only with statistics but also through clear analogies and cause-and-effect chains ('sealing every drain… restoring sponge parks lets water sink naturally'). Students often fall into the trap of assuming Logos only exists when percentages appear.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        question:
          "Which conclusion best synthesises the competing arguments on **school uniforms** (self-expression and family expense versus equality and reduced peer pressure) into a sharp Year 9 discursive verdict?",
        options: [
          "On balance, simple uniforms sourced from standard shops protect social equality while optional badges or layers preserve personal expression.",
          "In conclusion, uniforms clearly have good sides and bad sides, so every family should simply decide independently.",
          "Therefore, rigid designer blazers must be abolished immediately because teenagers hate matching trousers.",
          "To summarise, many schools across Britain and Singapore require uniforms while some colleges allow casual clothing.",
        ],
        answerIndex: 0,
        hints: [
          "Look for 'On balance' paired with a specific, practical synthesis that respects BOTH cost/self-expression AND social cohesion.",
          "Rule out fence-sitting, angry one-sided absolutes, and mere factual summary with no evaluation.",
        ],
        explanation:
          "Recommending affordable, standard-shop uniforms paired with modest expression options synthesises both ethical priorities into a decisive, qualified judgement. Students often settle for mere factual summary ('some schools require… while some allow…') or fence-sitting clichés instead of weighing the debate.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          'A student wants to upgrade the melodramatic line *"Horrible traffic noise is destroying innocent citizens\' wonderful peaceful lives everywhere!"* using the strategy **Specificity Over Volume**. Which revision is strongest?',
        options: [
          "Dreadful roaring trucks are cruelly shattering millions of tragic neighbourhoods every single day!",
          "Noise pollution is widely regarded as an undesirable environmental problem affecting residential comfort.",
          "Every morning at 5:20 a.m., freight lorries rattle the windowpanes above Mrs Tan's kitchen table before her kettle boils.",
          "Loud vehicles are bad for residents because high decibel levels disturb people trying to sleep.",
        ],
        answerIndex: 2,
        hints: [
          "Compare vague emotional adjectives ('horrible', 'dreadful', 'tragic') and abstract generalities against one sharp, believable everyday image.",
          "Which line lets the audience picture and hear the problem for themselves?",
        ],
        explanation:
          "Replacing loud adjectives with one quiet, concrete morning detail ('5:20 a.m.', 'windowpanes', 'before her kettle boils') creates genuine human empathy while preserving Ethos. Abstract textbook phrasing feels flat, while swapping 'horrible' for 'dreadful' simply repeats melodrama.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "discursive-essay-structure",
        question:
          "In the **R (Rebut / Qualify)** step of a CAR paragraph debating whether **school exam league tables** should be published, what makes a rebuttal genuinely high-band rather than mere contradiction?",
        options: [
          "Repeating your opening thesis statement in louder vocabulary without referring back to the conceded point.",
          "Demonstrating clearly why a weightier principle — such as fair student progress over raw scores — outweighs the conceded benefit.",
          "Adding three rhetorical questions in a row so the reader feels pressured to agree immediately.",
          "Switching abruptly to an unrelated topic such as school lunch prices to distract from the counter-argument.",
        ],
        answerIndex: 1,
        hints: [
          "Recall step 3 of CAR: show *why* another principle, piece of evidence, or compromise carries greater weight than the conceded strength.",
          "Simply saying 'Nevertheless, I disagree' does not weigh the rival principle.",
        ],
        explanation:
          "A top-band rebuttal directly compares the weight of competing principles — acknowledging parental transparency while proving that raw league tables distort fairness by rewarding selective intake over real teaching progress. Merely restating your side ignores the concession you just made.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this three-sentence speech excerpt advocating coastal mangrove restoration:\n\n*"Having logged weekend cleanups along Sungei Buloh with our biology club for two years, I have watched tidal waste choke living roots. Last Saturday, we lifted fourteen kilograms of tangled nylon off a single mudflat in forty minutes. Beneath the last mesh, a thumbnail-sized hermit crab was dragging a plastic bottle cap as its shell."*\n\nHow do these three sentences operate rhetorically?',
        options: [
          "They calibrate Ethos, Logos, and restrained Pathos together so trust, measurable proof, and quiet empathy reinforce one another.",
          "They rely solely on melodramatic Pathos, leaving the argument unsupported by evidence or speaker authority.",
          "They combine straw-manning, hypophora, and passive evasion to hide who caused the coastal litter.",
          "They build pure Logos throughout while deliberately excluding any human observation or personal credibility.",
        ],
        answerIndex: 0,
        hints: [
          "Map each sentence to one Aristotelian pillar: (1) two years with the biology club, (2) 14 kg in 40 minutes, (3) a hermit crab carrying a bottle cap.",
          "Notice how understated that closing image is — zero exclamation marks or preaching!",
        ],
        explanation:
          "Sentence 1 establishes lived Ethos ('two years'), sentence 2 supplies concrete Logos ('fourteen kilograms… forty minutes'), and sentence 3 delivers restrained, haunting Pathos (the hermit crab's bottle-cap shell). Students often miss subtle Pathos when it lacks loud emotional adjectives.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "discursive-essay-structure",
        question:
          'Read this conclusion to a discursive essay on year-round schooling:\n\n*"Ultimately, while both proponents and critics present compelling perspectives on restructuring term calendars, each community must weigh these varied advantages and disadvantages independently."*\n\nWhy would an examiner still penalise this polished-sounding ending?',
        options: [
          "Opening a conclusion with 'Ultimately' is considered overly informal slang in Year 9 essays.",
          "Mentioning both proponents and critics inside a conclusion breaks the rule of discursive balance.",
          "The sentence contains a comma splice before the word 'while' that weakens clarity.",
          "Despite sophisticated vocabulary, it still ducks evaluation with disguised fence-sitting instead of synthesising a verdict.",
        ],
        answerIndex: 3,
        hints: [
          "Look past formal words like 'Ultimately' and 'compelling perspectives' — has the writer actually reached ANY reasoned judgement?",
          "Compare this ending with 'there are pros and cons on both sides, so everyone must decide for themselves'.",
        ],
        explanation:
          "Dressing up 'there are pros and cons so everyone must decide' in academic vocabulary ('varied advantages and disadvantages independently') is still fence-sitting; examiners reward a clear, qualified synthesis verdict. Many students mistakenly think formal diction alone turns a non-answer into a strong conclusion.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "aristotelian-rhetoric",
        question:
          "According to the guide's **One Showstopper Per Minute** principle, where does a crisp **antithesis** or **tricolon** achieve maximum rhetorical impact inside a speech or essay?",
        options: [
          "Repeated back-to-back in every single sentence from opening line to final full stop.",
          "Buried inside a long statistical footnote so listeners barely notice the shift in cadence.",
          "Placed purposefully at a key conceptual turning point or climax so its rhythm rings out against plainer prose.",
          "Saved strictly for answering factual questions during the spontaneous post-speech Q&A round.",
        ],
        answerIndex: 2,
        hints: [
          "Think about contrast: if EVERY sentence tries to be a dramatic showstopper, does any line actually stand out?",
          "Recall how the guide advises placing one razor-sharp device so it echoes in the room.",
        ],
        explanation:
          "Framing one razor-sharp antithesis or tricolon at a pivotal turn or climax allows its rhythm to stand out starkly against calmer analytical sentences. Crowding every paragraph with showstoppers creates rhetorical fatigue and erodes Ethos.",
      },
      {
        id: "discursive-writing-public-speaking-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "aristotelian-rhetoric",
        question:
          'Read this persuasive closing from an education speech:\n\n*"Does racing through twenty textbook chapters build lasting wisdom? Never — genuine understanding grows from patient curiosity, honest mistakes, and unhurried dialogue."*\n\nWhich exact pairing of rhetorical micro-devices operates across these two sentences?',
        options: [
          "Anaphora opening into passive evasion",
          "Hypophora resolving into a closing tricolon",
          "Straw-man fallacy closing with a cyclical call-back",
          "Simile paired with a formal bibliography reference",
        ],
        answerIndex: 1,
        hints: [
          "Inspect the transition from the question ('Does racing…?') directly into the speaker's immediate answer ('Never — …').",
          "Now count the three parallel adjective-noun phrases closing the sentence.",
        ],
        explanation:
          "Posing a pointed question and answering it immediately ('Never') executes hypophora, which unfolds cleanly into a rhythmic three-part tricolon ('patient curiosity, honest mistakes, and unhurried dialogue'). Students often spot only the question or mislabel a three-part series as anaphora even when no opening phrase repeats.",
      },
    ],
  },

  // =========================================================================
  // PAPER M5: Live Stagecraft, Timing, Q&A & Audience Connection
  // =========================================================================
  {
    id: "discursive-writing-public-speaking-m5",
    title: "MCQ Paper 5 — Live Stagecraft, Timing, Q&A & Audience Connection",
    questions: [
      {
        id: "discursive-writing-public-speaking-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "public-speaking-competition",
        question:
          "A Year 9 finalist delivers a **405-word** speech in exactly **3 minutes**, including deliberate pauses. What is her average speaking pace, and how does it compare with the Tanglin competition sweet spot?",
        options: [
          "95 words per minute — far too slow for listeners to stay awake",
          "135 words per minute — right inside the poised 130–140 wpm target range",
          "205 words per minute — rushing briskly without leaving room for breaths",
          "270 words per minute — matching rapid auctioneer pacing for high energy",
        ],
        answerIndex: 1,
        hints: [
          "Divide 405 words evenly across 3 minutes, then compare the result to the ~130–140 words-per-minute guide target.",
        ],
        explanation:
          "405 ÷ 3 = 135 words per minute, sitting squarely inside the ~130–140 wpm sweet spot that leaves generous room for breathing, vocal contrast, and strategic pauses. Students often assume faster rates sound more confident, when ~135 wpm actually projects far greater command.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "public-speaking-competition",
        question:
          "Which opening line best follows **the 15-Second Hook Rule** for a Year 9 speech on **youth community volunteering**?",
        options: [
          "Good morning everyone, my name is Ethan and today I will cover three volunteering points.",
          "According to the Cambridge Dictionary, volunteering is defined as working without financial payment.",
          "Before I start, I am slightly nervous today so please bear with me during my three-minute talk.",
          "Last Saturday, seventy-eight-year-old Mr Lim taught three Year 9 students how to solder a broken radio.",
        ],
        answerIndex: 3,
        hints: [
          "Eliminate self-introductions, dictionary clichés, and apologies for nerves — look for an immediate vivid scene.",
        ],
        explanation:
          "Dropping the audience straight into a concrete, surprising human scene ('Mr Lim taught three Year 9 students how to solder a broken radio') hooks curiosity within seconds. Opening with dictionary definitions or apologies for nervousness squanders the vital opening window and weakens Ethos immediately.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "public-speaking-competition",
        question:
          "Why do public speaking judges advise finalists **never** to sweep their eyes mechanically back and forth across the hall like a garden sprinkler?",
        options: [
          "Continuous rapid sweeping never rests on real listeners long enough to build genuine connection.",
          "Moving your eyes slowly between Left, Centre, and Right zones causes vocal strain.",
          "Judges expect speakers to look exclusively at the head judge from start to finish.",
          "Glancing across different sections of the room makes listeners forget your statistics.",
        ],
        answerIndex: 0,
        hints: [
          "Compare completing one full thought to a real person in each zone versus scanning continuously without landing on anyone.",
        ],
        explanation:
          "Mechanical 'sprinkler' scanning never actually meets any individual's eyes, making delivery feel robotic and distant; holding gentle contact for one full phrase per zone (Left–Centre–Right) feels warm and personal. A common trap is confusing continuous head-sweeping with true triangulation.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "public-speaking-competition",
        question:
          "In the **3-Minute Speech Blueprint**, what is the speaker's primary goal during the **2:00–2:40 Climax & Call** stage?",
        options: [
          "Introduce yourself politely and list the three topics you plan to discuss next.",
          "Read out a comprehensive bibliography of every survey website you consulted at home.",
          "Slow your pace slightly and deploy rhythmic anaphora or tricolon to lift emotional energy.",
          "Answer unexpected follow-up questions posed by the judging panel from the front row.",
        ],
        answerIndex: 2,
        hints: [
          "Check the fourth stage of the 3-minute timeline (right after Counter & Pivot and right before Cyclical Call-Back).",
        ],
        explanation:
          "Between 2:00 and 2:40, slowing slightly and launching one sharp anaphora or tricolon builds emotional lift toward your central call before the closing call-back. Students often rush faster near the end out of time panic, flattening the exact climax meant to peak.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          'Compare two ways of making the same point about fast fashion onstage:\n- Version 1: *"Notwithstanding the considerable short-term retail affordability frequently highlighted by fast-fashion conglomerates, garment overproduction invariably precipitates severe ecological degradation alongside unsustainable municipal textile landfill accumulation."*\n- Version 2: *"Cheap shirts feel like a bargain at the till. Yet look past the price tag: every second, a truckload of unworn clothing heads straight to landfill."*\n\nWhy does **Version 2** outperform Version 1 in a live competition?',
        options: [
          "Shorter rhythmic clauses and concrete imagery suit the ear because live listeners cannot scroll back to unpack long, dense sentences.",
          "Public speaking competitions forbid referencing environmental data or economic trade-offs during the first two minutes.",
          "Version 2 removes every trace of Aristotelian Logos so the audience relies purely on emotional sympathy.",
          "Formal words like 'affordability' are grammatically incorrect whenever spoken aloud through a microphone.",
        ],
        answerIndex: 0,
        hints: [
          "Remember the golden principle of speech craft: a winning speech is *written for the ear, not the eye*.",
          "Compare breathing and instant listener comprehension across both versions.",
        ],
        explanation:
          "Dense multi-clause essay prose suffocates a live speaker and forces listeners to decode abstract nouns while words vanish; crisp spoken sentences with concrete imagery ('at the till… truckload of unworn clothing') hit immediately. Students often copy dense written essays verbatim onto cue cards, losing clarity and breath control.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "A competitor opens at 0:08 with the image of a **purple ink stamp inside a battered library novel** showing it has been borrowed 47 times since 1988. Which closing line at 2:50 achieves a **transformed cyclical call-back** rather than flat repetition?",
        options: [
          "So remember that battered novel from 1988 with 47 stamps that I mentioned earlier; thank you for listening.",
          "Forty-seven strangers have already shared one dog-eared spine across four decades — let us fund neighbourhood libraries so a teenager can add stamp forty-eight tomorrow.",
          "In summary, libraries hold thousands of books, and reading printed novels improves adolescent vocabulary scores significantly.",
          "Now let us pause for a moment to think about digital tablets, which can store far more novels than a wooden bookshelf.",
        ],
        answerIndex: 1,
        hints: [
          "A great cyclical call-back returns to the exact opening object AND deepens or twists its meaning in light of the whole speech.",
          "Contrast merely saying 'remember the book I mentioned' against transforming the 47 stamps into a shared call to action ('stamp forty-eight').",
        ],
        explanation:
          "Turning the 47 stamps into a living symbol of community continuity and inviting the audience to protect 'stamp forty-eight' transforms the opening image with fresh resonance. Merely reminding listeners 'remember what I said earlier' feels mechanical and misses the artistic payoff.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "According to the guide's delivery mechanics, which **three exact stage moments** gain the greatest impact from a deliberate **1.5–2 second strategic pause**?",
        options: [
          "Midway through every compound noun, right after 'the', and while flipping cue cards.",
          "During the opening greeting, right after citing each author's surname, and while walking offstage.",
          "Before every single comma, after every single adjective, and throughout the entire Q&A answer.",
          "Before your opening word, after a rhetorical question, and right before your punchline.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the guide's line: 'Silence is your loudest microphone.'",
          "Think about the three moments where letting silence build anticipation or reflection multiplies impact.",
        ],
        explanation:
          "Pausing 1.5–2 seconds before your first word commands presence, pausing after a rhetorical question forces listeners to think, and pausing right before a punchline creates magnetic suspense. Random pauses mid-phrase or while fidgeting break fluency instead of commanding the hall.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "A Year 9 competitor delivers her entire 3-minute speech loudly, swiftly, and at the exact same high pitch from second one to minute three. How does this vocal pattern affect the hall?",
        options: [
          "Sustained high volume keeps every judge alert so no strategic pauses are ever required.",
          "Speaking loudly at one constant pitch builds calm Ethos and highlights every subtle counter-argument.",
          "Relentless shouting strips away vocal contrast, causing listener fatigue so pivotal moments blur together.",
          "Maintaining uniform speed guarantees the speech ends with a powerful cyclical call-back.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the guide's advice on vocal variation (Pace, Pitch, Volume): 'Do not shout everything!'",
          "Think about what happens to emphasis when EVERY sentence is delivered at maximum loudness.",
        ],
        explanation:
          "When every line is shouted at identical pace and pitch, contrast disappears and listeners tune out — whereas dropping quieter and slower at a serious turning point pulls the entire hall forward. Many students mistakenly equate passion with constant maximum volume.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "After a speech proposing later secondary start times, a judge asks for the **exact national percentage** of teenagers sleeping under seven hours. You do not know the national figure, though you surveyed 80 peers in your own year group. Which **Bridge & Pivot** response best protects your **Ethos**?",
        options: [
          "State confidently that national records show 78% so the panel assumes you memorised every statistic.",
          "Acknowledge honestly that you lack the exact national percentage, then bridge calmly to your verified 80-student school survey.",
          "Tell the judge that national figures are irrelevant and repeat your closing call-back word for word.",
          "Pause awkwardly, apologise repeatedly for poor research, and ask to skip to a different question.",
        ],
        answerIndex: 1,
        hints: [
          "Recall Step 3 of Handling Competition Q&A: never invent fake statistics, and never collapse in panic!",
          "Look for candid honesty paired with a smooth bridge to real evidence you DO hold.",
        ],
        explanation:
          "Admitting honestly what you do not know ('I don't have the exact national percentage to hand, though what our year-group survey of 80 students shows is…') preserves complete credibility while still answering constructively. Guessing a fake figure destroys Ethos instantly if questioned.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "During Q&A, a judge asks how a student-run repair café would ensure tool safety. The speaker talks for 85 seconds about fixing her childhood scooter in Year 5 without ever mentioning safety supervision or wrapping up cleanly. Which **PREP** flaw hurt her response most?",
        options: [
          "She failed to open with a direct Point, drifted off-topic without a relevant safety Reason/Example, and missed a crisp closing Point.",
          "She answered far too briefly because competition Q&A responses should always last at least two minutes.",
          "She forgot to invent a convincing national safety statistic before sharing her personal story.",
          "She used active voice instead of passive voice when describing how the scooter broke.",
        ],
        answerIndex: 0,
        hints: [
          "Recall PREP: Point → Reason → Example → Point inside roughly 30 focused seconds.",
          "Check whether her long scooter story actually answered the judge's safety question.",
        ],
        explanation:
          "PREP keeps live answers crisp (~30 seconds) by opening with a direct answer, explaining why, offering ONE relevant example (such as supervised tool stations), and landing a clean wrap-up Point. Rambling anecdotes that dodge the judge's actual concern weaken Q&A scores rapidly.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          "Which spoken transition best launches the **Counter & Pivot (1:15–2:00)** stage of a live speech advocating school bike-sharing stations?",
        options: [
          "Anyway, moving swiftly along to my next cue card, let us now switch over to discussing campus bicycle pumps and helmets.",
          "Anybody who questions campus bike stations clearly enjoys sitting inside sweaty afternoon traffic jams all week long.",
          "You might fairly wonder whether rainy afternoons leave bikes unused — yet two tropical campuses solved that with covered racks.",
          "In conclusion, campus cycling schemes have both advantages and disadvantages depending heavily on daily weather forecasts.",
        ],
        answerIndex: 2,
        hints: [
          "Look for spoken steel-manning ('You might fairly wonder…') followed by a crisp pivot into real proof.",
          "Rule out clunky card-flipping transitions, straw-man mockery, and premature conclusions.",
        ],
        explanation:
          "Using conversational yet poised signposting ('You might fairly wonder…') steel-mans the rain objection fairly before pivoting straight into concrete evidence ('covered racks'). Clunky meta-comments like 'moving to my next cue card' break immersion and diminish polish.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "During home rehearsal with a stopwatch, a student delivers her **395-word** competition speech in **2 minutes 10 seconds**, racing straight through every paragraph with zero silent beats. What is the **smartest** adjustment?",
        options: [
          "Write 180 extra words of new statistics so she keeps speaking at the same brisk speed until 3:00.",
          "Keep the 2:10 sprint because finishing fifty seconds early impresses timekeepers.",
          "Delete the Counter & Pivot section and read her opening hook twice at double volume.",
          "Slow toward ~135 wpm and weave in deliberate 1.5–2 second pauses at hooks, questions, and pivots.",
        ],
        answerIndex: 3,
        hints: [
          "Check her word count first: 395 words is ALREADY right inside the 380–430 word ideal range!",
          "Calculate her current speed: 395 words in 2.17 minutes is over 180 wpm — way too rushed.",
        ],
        explanation:
          "Because 395 words already sits squarely inside the 380–430 word sweet spot, her problem is rushing (~182 wpm), not a short script; slowing to ~135 wpm and letting strategic pauses breathe brings her effortlessly to ~2:55 with commanding presence. Adding 180 more words would lock in a frantic sprint.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "A Year 9 speaker hurries up to the lectern, starts speaking while still adjusting the microphone height, and stares down at her cue cards throughout her first sentence. Which single habit will transform her opening **Ethos** immediately?",
        options: [
          "Start speaking even earlier while walking up the stairs so no seconds are wasted.",
          "Plant both feet, take a calm breath, meet eyes across the hall for two silent seconds, and deliver the opening hook memorised.",
          "Hold all six cue cards high in front of her face so nobody notices nervous blinking.",
          "Begin by apologising briefly to the judges for needing a moment to adjust the stand.",
        ],
        answerIndex: 1,
        hints: [
          "Remember the 0:00–0:20 stage discipline: step up, settle, breathe, eye contact, pause, then speak.",
          "Memorising just your first 15 seconds frees you from glancing down right at the start.",
        ],
        explanation:
          "Settling calmly, breathing, holding two seconds of silence with steady eye contact, and speaking the hook memorised immediately signals poised authority. Starting mid-stride or apologising signals panic and squanders the audience's peak opening focus.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "aristotelian-rhetoric",
        question:
          "Why do public speaking judges frequently reward a finalist who candidly admits not knowing an obscure statistic (and bridges calmly) **more** than a finalist who invents a plausible-sounding figure on the spot?",
        options: [
          "Judges rarely listen closely to statistics once the three-minute timer finishes.",
          "Admitting a gap proves the speaker memorised a longer script than other competitors.",
          "Intellectual honesty protects Ethos and earns trust, whereas guessing fake numbers shatters credibility if detected.",
          "Bridging smoothly lets the speaker avoid using the PREP structure altogether.",
        ],
        answerIndex: 2,
        hints: [
          "Recall which Aristotelian pillar governs trustworthiness, honesty, and moral character.",
          "Think about how quickly a panel of teachers or judges spots a suspiciously made-up percentage.",
        ],
        explanation:
          "Ethos rests on trustworthy character: owning a factual limit calmly while offering genuine related evidence proves integrity under pressure, whereas fabricating data destroys credibility completely. Students often wrongly fear that saying 'I don't have that exact figure' looks weak.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "public-speaking-competition",
        question:
          "Look at four options for preparing **Card 2 (Pillar 1)** of your competition notes. Which layout best supports eye contact, vocal rhythm, and calm stage recovery?",
        options: [
          "A numbered palm-sized card showing five bold 3–4 word bullet anchors with `//` pause marks.",
          "A full A4 sheet printed in 9-point font containing every single word of Pillar 1 verbatim.",
          "An unnumbered stack of fifteen tiny sticky notes written in faint pencil script.",
          "No notes at all on stage, paired with a dense wall of slides projected behind you.",
        ],
        answerIndex: 0,
        hints: [
          "Remember: 'Cue Cards, Not Scripts' — 5–6 bold bullet anchors per palm-sized card.",
          "Think about which format lets you glance down for half a second and return straight to eye contact.",
        ],
        explanation:
          "A numbered palm-sized card with five bold keyword anchors and `//` pause cues gives effortless instant navigation without tempting you to read aloud. Dense A4 printouts rustle noisily beside microphones and trap your eyes downward.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "public-speaking-competition",
        question:
          "Why does the guide describe spoken signposting (*'First… Yet consider the flip side…'*), shorter clauses, and cyclical call-backs as **acoustic landmarks**?",
        options: [
          "They help microphones reduce background echo inside large school auditoriums.",
          "They let speakers stretch a 250-word draft out to fill a five-minute assembly.",
          "They replace the need for Logos proof or counter-arguments inside spoken speeches.",
          "Because spoken words vanish immediately, audible cues orient listeners' memory so complex arguments remain effortless to track.",
        ],
        answerIndex: 3,
        hints: [
          "Compare how a reader processes a printed essay (can re-read paragraph 2 anytime) versus how a live audience hears a speech.",
          "Think of landmarks along a hiking trail — what job do they do for the listener's brain?",
        ],
        explanation:
          "Because live listeners cannot scroll back up a page, audible signposts, concise clauses, deliberate pauses, and call-backs function as cognitive landmarks keeping every turn crystal clear. A common trap is confusing 'acoustic landmarks' with literal sound equipment or volume tricks.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "public-speaking-competition",
        question:
          'A student tries to lift this dense essay sentence directly into her competition speech:\n*"Notwithstanding the substantial upfront municipal expenditure entailed, pedestrianising school-gate avenues demonstrably mitigates ambient exhaust particulate levels."*\n\nWhich spoken adaptation best preserves the serious **Logos** point while writing **for the ear**?',
        options: [
          "Traffic fumes outside schools are super gross and totally ruin our lungs every single day!!",
          "Notwithstanding costly street investments, vehicular restrictions substantially ameliorate roadside air parameters.",
          "Yes, redesigning streets costs money upfront — yet the payoff is immediate: cleaner air outside every school gate.",
          "Some councils spend money on pavements while some parents prefer driving right up to the playground.",
        ],
        answerIndex: 2,
        hints: [
          "Keep BOTH ideas from the original sentence (upfront cost + cleaner roadside air) while translating stiff essay jargon into natural spoken rhythm.",
          "Eliminate both slangy melodrama and jargon that merely swaps one clunky Latinate phrase for another.",
        ],
        explanation:
          "Pairing a crisp spoken concession ('Yes, redesigning streets costs money upfront') with a dramatic dash/colon reveal ('cleaner air outside every school gate') keeps full intellectual authority while landing effortlessly on the ear. Students often over-correct into informal slang ('super gross') or keep unpronounceable bureaucratic phrasing.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "public-speaking-competition",
        question:
          "In the Q&A round, a judge asks a tough **two-part** question challenging both the **financial cost** and the **teacher workload** of your proposal. What is the most poised opening move?",
        options: [
          "Answer only the cost half loudly and hope the judge forgets they asked about teacher workload.",
          "Take one calm breath, validate the challenge, signpost both halves clearly ('Let me address cost first, then teacher time'), and answer crisply.",
          "Interrupt the judge halfway through the second question so you can start answering the first part immediately.",
          "Tell the panel that two-part questions are unfair for a thirty-second Q&A slot and wait silently.",
        ],
        answerIndex: 1,
        hints: [
          "Combine the guide's Pause & Validate habit with crisp spoken signposting so both parts stay organised and concise.",
          "Think about how signposting two short parts reassures judges you heard every word.",
        ],
        explanation:
          "Pausing calmly, validating the question, and signposting both halves ('cost first, then teacher time') demonstrates rare executive poise and keeps a compact PREP answer crystal clear. Dodging half the question or interrupting the judge damages Ethos immediately.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "aristotelian-rhetoric",
        question:
          "At minute **2:20**, a finalist wants to lift emotional momentum and unite the whole auditorium right before delivering her quiet closing call-back. Which combined craft and delivery choice fits this exact stage moment best?",
        options: [
          "Reading a dense footnote of technical regulations rapidly while staring at her cue cards.",
          "Inserting a brand-new unrelated counter-argument and apologising for running close to three minutes.",
          "Stopping all gestures, dropping into passive voice, and summarising both pros and cons neutrally.",
          "Slowing slightly to land a three-part anaphora or tricolon with purposeful gestures and triangulated eye contact.",
        ],
        answerIndex: 3,
        hints: [
          "Check the 2:00–2:40 Climax & Call row of the 3-Minute Speech Blueprint.",
          "Match rhetorical rhythm (anaphora/tricolon) with poised vocal pacing and audience connection.",
        ],
        explanation:
          "Slowing deliberately into a rising anaphora or tricolon paired with open gestures and Left–Centre–Right eye contact delivers the blueprint's Climax & Call cleanly before transitioning into the closing call-back. Introducing brand-new objections or rushing at 2:20 breaks the speech's emotional arc.",
      },
      {
        id: "discursive-writing-public-speaking-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "public-speaking-competition",
        question:
          "A Year 9 competitor opens vividly at 0:06 with a **chipped ceramic mug mended with golden lacquer** to explore learning from mistakes, argues persuasively for two and a half minutes, and finishes at 2:55 with: *'So that is why mistakes help us grow. Thank you for listening.'* What key finalist opportunity did she miss?",
        options: [
          "Returning to the gold-mended mug in a cyclical call-back with transformed meaning, followed by a poised silent beat.",
          "Adding a formal Works Cited slide listing the exact cost of ceramic glue in local hardware shops.",
          "Speaking twenty percent faster in the last twenty seconds to squeeze in a fourth unrelated statistic.",
          "Explaining in sentence one that she intended to talk about ceramic mugs for three minutes.",
        ],
        answerIndex: 0,
        hints: [
          "Notice the vivid opening object she planted at second 6 — and never mentioned again!",
          "Recall how finalists close the 2:40–3:00 window to make their message echo after applause.",
        ],
        explanation:
          "Ending with a generic sign-off ('So that is why… Thank you') abandons the gold-mended mug motif; revisiting it at 2:45 ('Every crack filled with patience becomes the strongest seam we carry') plus one silent beat of eye contact delivers unforgettable artistic closure.",
      },
    ],
  },

  // =========================================================================
  // PAPER M6: Syntax Editing, Punctuation Nuance & Cross-Skill Mastery
  // =========================================================================
  {
    id: "discursive-writing-public-speaking-m6",
    title: "MCQ Paper 6 — Syntax Editing, Punctuation Nuance & Cross-Skill Mastery",
    questions: [
      {
        id: "discursive-writing-public-speaking-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spag-syntax-precision",
        question:
          "How does **the Full-Stop Test** help a Year 9 writer detect a **comma splice** reliably during proofreading?",
        options: [
          "Count how many adjectives appear before each comma; more than two creates a comma splice.",
          "Replace every semicolon in the paragraph with a comma to see if the rhythm speeds up.",
          "Check whether the sentence ends with an exclamation mark instead of a normal full stop.",
          "Check whether both sides of a comma could stand alone as complete sentences; if so, a bare comma is a comma splice.",
        ],
        answerIndex: 3,
        hints: [
          "Ask what happens when you temporarily swap a suspicious comma for a full stop (`.`) and read both halves aloud.",
        ],
        explanation:
          "If both halves on either side of a bare comma work grammatically as independent full-stop sentences, gluing them with only a comma creates a comma splice (needing `.`, `;`, or `, FANBOYS`). Students often mistakenly think any long sentence with several commas is a comma splice.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spag-syntax-precision",
        question:
          "Apply **the 'by zombies' test** to identify which sentence uses the **passive voice**.",
        options: [
          "The student committee organised three evening revision workshops before mocks.",
          "The proposed coastal bike lane was shelved during last month's budget review.",
          "Year 9 finalists rehearsed their closing pauses beside the auditorium lectern.",
          "Local botanists planted forty native ferns along the shaded courtyard path.",
        ],
        answerIndex: 1,
        hints: [
          "Insert 'by zombies' right after the main verb in each sentence — only a passive construction makes grammatical sense!",
        ],
        explanation:
          "'The proposed coastal bike lane was shelved [by zombies]' passes the passive test cleanly (`was + past participle`, hiding the actor), whereas the other three sentences all place clear active actors directly before direct verbs.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spag-syntax-precision",
        question:
          'Compare the two possessive phrases *"the debater\'s cue cards"* and *"the debaters\' cue cards"*. Which explanation captures the exact grammatical difference?',
        options: [
          "Both phrases mean multiple debaters, though placing the apostrophe after the `s` is more formal.",
          "`debater's` is a contraction of 'debater is', whereas `debaters'` is a simple plural with no possession.",
          "`debater's` shows cards belonging to one single debater; `debaters'` shows cards belonging to more than one debater.",
          "`debater's` refers to many debaters sharing one card; `debaters'` refers to one debater holding many cards.",
        ],
        answerIndex: 2,
        hints: [
          "Look at the base noun sitting immediately BEFORE the apostrophe: `debater` (singular) versus `debaters` (plural).",
        ],
        explanation:
          "Everything to the left of the apostrophe identifies the owner: `debater's` = belonging to ONE debater, whereas `debaters'` = belonging to MULTIPLE debaters. A very common trap is thinking the apostrophe position depends on how many cards exist rather than how many owners exist.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spag-syntax-precision",
        question:
          'In the sentence *"Every persuasive speech needs a clear thesis before ___ first minute ends"*, why must the blank take **`its`** with **no** apostrophe?',
        options: [
          "Substituting 'it is' or 'it has' makes no sense, confirming the possessive pronoun `its` takes no apostrophe.",
          "Formal Year 9 essays never allow apostrophes inside the second half of any sentence.",
          "Because 'minute' is singular, possessive pronouns only take apostrophes before plural nouns.",
          "The word `it's` is an outdated spelling that modern British English replaced with `its`.",
        ],
        answerIndex: 0,
        hints: [
          "Apply the 'It Is' Substitution Test: read 'before it is first minute ends' aloud.",
        ],
        explanation:
          "Because 'before it is/it has first minute ends' fails grammatically, the blank expresses possession ('belonging to the speech') — and possessive `its`, just like `his`, `hers`, and `ours`, never uses an apostrophe. Students frequently add an apostrophe by analogy with `student's`.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          'Read this comma splice:\n*"The library stayed open until eight, few Year 9 pupils attended."*\n\nWhich set lists **three completely valid** repairs?',
        options: [
          "Replace `,` with `, however,` | Replace `,` with `; yet` | Replace `,` with `: although`",
          "Replace `,` with `.` | Replace `,` with `;` | Replace `,` with `, yet`",
          "Replace `,` with `, therefore,` | Replace `,` with `; and` | Replace `,` with `— because`",
          "Replace `,` with `, nevertheless,` | Replace `,` with `:` after 'until' | Remove the comma completely",
        ],
        answerIndex: 1,
        hints: [
          "Recall the Punctuation Power Scale: full stop (`.`), semicolon (`;`), or comma + FANBOYS (`, yet`).",
          "Watch out for false fixes: `, however,`, `, therefore,`, and `, nevertheless,` are ALL still comma splices, and removing the comma makes a fused run-on!",
        ],
        explanation:
          "Joining two full clauses legally requires a full stop (`.`), a semicolon (`;`), or a comma paired with a FANBOYS coordinating conjunction (`, yet`). Students frequently attempt to 'fix' a comma splice by dropping `, however,` or `; and` between clauses — both remain faulty.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          'Why is the sentence *"The canteen halved plastic cutlery; although some takeaway trays remain"* punctuated **incorrectly**?',
        options: [
          "The word 'canteen' must always be followed by a colon before describing cutlery.",
          "The second half is written in active voice, which cannot follow a semicolon.",
          "The sentence is too short to justify using any punctuation stronger than a space.",
          "'although some takeaway trays remain' is a dependent clause, whereas a semicolon must join two independent clauses.",
        ],
        answerIndex: 3,
        hints: [
          "Read the second half completely by itself: 'Although some takeaway trays remain.' Is that a complete standalone sentence?",
          "Remember what BOTH sides of a clause-linking semicolon must be.",
        ],
        explanation:
          "Adding the subordinating conjunction 'although' turns the second half into a dependent clause that cannot stand alone, so a comma — never a semicolon — belongs before 'although'. Confusing subordinating conjunctions ('although', 'because') with conjunctive adverbs ('however') causes frequent semicolon mistakes.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence uses a **colon (`:`)** with strict grammatical accuracy to introduce a short quotation inside an academic essay?",
        options: [
          "Aristotle emphasised that: 'We believe good people more fully and more readily.'",
          "Aristotle wrote in his famous treatise about trust: because 'We believe good people more fully.'",
          "Aristotle captured the essence of Ethos in one line: 'We believe good people more fully and more readily.'",
          "Although Aristotle defined Ethos clearly: 'We believe good people more fully and more readily.'",
        ],
        answerIndex: 2,
        hints: [
          "Check the words BEFORE the colon in every choice: they must form a complete, self-contained independent clause.",
          "Eliminate colons dropped directly after 'that:', 'Although…:', or followed by a stray 'because'.",
        ],
        explanation:
          "'Aristotle captured the essence of Ethos in one line' is a complete independent clause that sets up the quotation cleanly before the colon. Placing a colon directly after 'that:' or an incomplete 'Although' clause breaks sentence grammar.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence punctuates **paired em-dashes (`— … —`)** symmetrically and grammatically?",
        options: [
          "The school's quiet reading hour — initially greeted with scepticism — quickly lifted library borrowing.",
          "The school's quiet reading hour — initially greeted with scepticism, quickly lifted library borrowing.",
          "The school's quiet reading hour — quickly lifted — library borrowing despite initial scepticism.",
          "Although the school's quiet reading hour — initially greeted with scepticism — lifted borrowing.",
        ],
        answerIndex: 0,
        hints: [
          "Apply two fast checks: (1) both ends of the interruption must use matching dashes (not dash + comma), and (2) deleting the dash-framed phrase must leave a complete, grammatical sentence.",
          "Watch out for an 'Although' opener with no finishing main clause!",
        ],
        explanation:
          "Paired dashes must match symmetrically and leave a complete core sentence when lifted out ('The school's quiet reading hour quickly lifted library borrowing'). Students commonly mismatch an opening dash with a closing comma or bracket the main verb by mistake.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence uses a **single em-dash (`—`)** with exact grammatical control to land a sharp rhetorical pivot?",
        options: [
          "The debating captain — walked calmly toward the front lectern.",
          "Although the panel asked tough questions — she held steady eye contact.",
          "The hall expected a long technical report — because three binders sat onstage.",
          "The hall expected a complicated policy blueprint — instead, she simply unplugged the projector.",
        ],
        answerIndex: 3,
        hints: [
          "Check that the clause BEFORE a single dramatic dash stands complete on its own, and that the dash spotlights a sudden twist or punchline.",
          "Eliminate dashes splitting a subject straight from its verb or replacing a normal comma after 'Although'.",
        ],
        explanation:
          "Following a complete clause ('The hall expected a complicated policy blueprint') with a single dash before a surprising turn ('instead, she simply unplugged the projector') delivers crisp dramatic timing. Splitting subject from verb ('captain — walked') or replacing a subordinate comma after 'Although' misuses the dash.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence punctuates **both irregular plural possessives** (`people` and `children`) with 100% accuracy?",
        options: [
          "Rebuilding public trust depends on honouring peoples' daily concerns and protecting childrens' wellbeing.",
          "Rebuilding public trust depends on honouring people's daily concerns and protecting children's wellbeing.",
          "Rebuilding public trust depends on honouring peoples's daily concerns and protecting children's' wellbeing.",
          "Rebuilding public trust depends on honouring peoples daily concerns and protecting childrens wellbeing.",
        ],
        answerIndex: 1,
        hints: [
          "Ask whether the plural nouns `people` and `children` already end in the letter `-s`.",
          "Recall the guide's exact rule: irregular plurals NOT ending in `-s` always take `'s`.",
        ],
        explanation:
          "Because `people` and `children` are already plural without an `-s`, their possessives take `'s` (`people's`, `children's`). Students frequently over-apply the regular `s'` rule and write incorrect forms like `childrens'` or `peoples'`.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          "Which sentence punctuates a **complex list containing internal commas** with total grammatical clarity?",
        options: [
          "The panel interviewed Dr Lim, an urban planner; Priya Nair, a Year 9 captain; and Mr Davies, a bus supervisor.",
          "The panel interviewed Dr Lim, an urban planner, Priya Nair, a Year 9 captain, and Mr Davies, a bus supervisor.",
          "The panel interviewed Dr Lim; an urban planner, Priya Nair; a Year 9 captain, and Mr Davies; a bus supervisor.",
          "The panel interviewed: Dr Lim, an urban planner; Priya Nair, a Year 9 captain; and Mr Davies, a bus supervisor.",
        ],
        answerIndex: 0,
        hints: [
          "Notice there are THREE people, each followed by a comma + job title.",
          "Place semicolons ONLY between the three major list items, and check there is no illegal colon right after the verb 'interviewed:'.",
        ],
        explanation:
          "Semicolons separate the three major entries while commas stay inside each person-and-role pair, preventing the list from reading like six separate people. Watch out for the sneak trap of putting a colon immediately after the verb 'interviewed:'.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          'Read this flawed Year 9 draft sentence:\n*"Practising in front of a mirror for two weeks, the microphone suddenly felt far less intimidating."*\n\nWhy does this sentence contain a **dangling participle modifier**, and which revision repairs it accurately?',
        options: [
          "It needs a semicolon after 'weeks' because 'Practising in front of a mirror for two weeks' is a complete clause.",
          "The word 'Practising' is passive voice, so changing it to 'Was practising' fixes the grammar completely.",
          "The microphone was not practising; placing 'she' right after the comma ('…, she found the microphone far less intimidating') fixes it.",
          "Participle phrases may only appear at the end of a sentence and are grammatically forbidden as clause openers.",
        ],
        answerIndex: 2,
        hints: [
          "Ask literally WHO was 'Practising in front of a mirror for two weeks', then look at the very first noun after the comma!",
          "To fix a dangling modifier, place the real human doer right after the opening comma.",
        ],
        explanation:
          "Putting 'the microphone' immediately after 'Practising in front of a mirror' humorously implies the microphone was rehearsing; naming the human speaker ('she') right after the comma resolves the dangling modifier cleanly. Swapping the comma for a semicolon would make the error worse.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          'Which revision converts the clunky double-passive sentence *"It is widely believed by educators that strict curfews should be imposed by parents on bedroom devices"* into crisp, accountable **active voice**?',
        options: [
          "Many educators urge parents to set clear curfews on bedroom devices.",
          "Strict curfews on bedroom devices are widely believed by educators to be needed.",
          "It has been decided by educators that bedroom devices must be restricted nightly.",
          "Bedroom devices are frequently seen as harmful when curfews are not enforced.",
        ],
        answerIndex: 0,
        hints: [
          "Identify the real actors buried after 'by' ('educators' and 'parents') and move them straight into active subject positions.",
          "Run the 'by zombies' check on each candidate to eliminate surviving passives.",
        ],
        explanation:
          "Placing 'Many educators' directly before the active verb 'urge' strips away bureaucratic fog ('It is widely believed by… should be imposed by…') and halves sentence clutter. All three distractors retain passive constructions (`are believed`, `has been decided`, `are seen`).",
      },
      {
        id: "discursive-writing-public-speaking-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spag-syntax-precision",
        question:
          'Trying to fix a comma splice, a student writes: *"The floor debate ran over time; and several Year 9 speakers still raised their hands."* What subtle punctuation error has crept in?',
        options: [
          "The word 'and' is a conjunctive adverb like 'however', so it requires a full stop before it.",
          "Two independent clauses may never be joined using any conjunction starting with a vowel.",
          "The phrase 'over time' must be framed inside paired dashes before a semicolon.",
          "Pairing a semicolon directly with a FANBOYS conjunction (`; and`) is redundant for simple clauses; use either `, and` or `;` alone.",
        ],
        answerIndex: 3,
        hints: [
          "Look right at `; and` — recall that a semicolon joins two independent clauses WITHOUT a coordinating conjunction.",
          "Check the guide's Precision Punctuation Toolkit definition of a semicolon.",
        ],
        explanation:
          "A semicolon replaces a coordinating conjunction between two independent clauses rather than doubling up with one; write either `…over time, and several…` or `…over time; several…`. Many students over-correct comma splices by changing `, and` into `; and` unnecessarily.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-essay-structure",
        question:
          'A Year 9 discursive paragraph opens four sentences identically: *"Schools must fund music. Schools must protect art rooms. Schools must train choir leaders. Schools must value creativity."* Which edit best upgrades **clause variety** while keeping formal discursive fluency?',
        options: [
          "Replace every full stop with commas so all four clauses flow inside one single breathless sentence.",
          "Blend a subordinate opener ('Although budgets remain tight,…'), a crisp active clause, and a balanced semicolon or tricolon.",
          "Convert every sentence into passive voice ('Music must be funded by schools') to hide the repeated subject.",
          "Add informal slang fillers like 'Basically' and 'Honestly' before each repeated subject.",
        ],
        answerIndex: 1,
        hints: [
          "Remember how the guide elevates academic fluency: vary clause openings using subordinate clauses, participle phrases, or prepositional phrases while keeping active voice.",
          "Note that swapping full stops for commas creates catastrophic comma splices!",
        ],
        explanation:
          "Combining a subordinate opener ('Although budgets remain tight,…') with crisp active syntax and a cohesive tricolon eliminates monotonous subject-first openings without sacrificing precision. Replacing full stops with commas causes comma splices, while shifting to passive voice makes prose clunky.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "spag-syntax-precision",
        question:
          'Read this concise aphorism from the guide:\n\n*"Speeches persuade the ear; essays persuade the eye."*\n\nWhy does the **semicolon** sharpen this antithesis more powerfully than splitting it with a full stop?',
        options: [
          "Splitting the sentence with a full stop would turn 'essays persuade the eye' into a grammatical fragment.",
          "Antithesis is only recognised by examiners when a semicolon appears in the middle of the sentence.",
          "The semicolon holds both complete mirror-image clauses inside one tight breath, signalling their direct parallel contrast visually and rhythmically.",
          "The semicolon announces that the second clause defines a list of items hidden inside the first clause.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the guide's 'Why it works' note on punctuation as road signage for thought.",
          "Compare the psychological signal of a semicolon ('hold these two complete ideas in parallel balance') against a full stop or a colon.",
        ],
        explanation:
          "Both clauses could legally stand as separate full-stop sentences, yet the semicolon holds 'Speeches persuade the ear' and 'essays persuade the eye' in tight parallel tension inside one cognitive breath. A common confusion is mistaking the semicolon's parallel-balance job for a colon's list/reveal job.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "spag-syntax-precision",
        question:
          "A Year 9 magazine editor is proofreading four drafts of a sentence about **campus podcasts**. Which draft achieves **total SPaG accuracy** across decade plurals, conjunctive adverbs, possessives, and colons?",
        options: [
          "Since the 2000's, campus podcasts have expanded rapidly, consequently, student's (plural) voices reach wider audiences.",
          "Since the 2000s, campus podcasts have expanded rapidly; consequently, the school strengthened it's media club.",
          "Since the 2000s, campus podcasts have fostered three skills, including: clear pacing, active listening, and poise.",
          "Since the 2000s, campus podcasts have expanded rapidly; consequently, students' voices now reach wider audiences.",
        ],
        answerIndex: 3,
        hints: [
          "Run a four-point SPaG audit across every option: (1) decade plural `2000s` (no apostrophe), (2) `; consequently,` (no comma splice), (3) `its` vs `it's` and plural possessive `students'`, (4) no colon right after `including:`.",
          "Eliminate each candidate the instant you catch one single flaw.",
        ],
        explanation:
          "Only `Since the 2000s, campus podcasts have expanded rapidly; consequently, students' voices now reach wider audiences` passes every check: apostrophe-free decade `2000s`, semicolon before `consequently,`, and plural possessive `students'`. The distractors hide classic traps: `2000's` + `, consequently,`, possessive `it's`, and `including:`.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "spag-syntax-precision",
        question:
          'After cancelling peak-hour trains, a transit spokesperson issues this statement:\n*"Regrettably, service intervals were widened during rush hour, and platform updates were delayed."*\n\nHow should a perceptive Year 9 analyst evaluate this grammatical choice?',
        options: [
          "The spokesperson uses agentless passive voice to erase the decision-makers from the sentence and deflect accountability.",
          "The spokesperson chooses active voice to take immediate personal responsibility for both service failures.",
          "The spokesperson deploys a semicolon splice to disguise the fact that trains ran ahead of schedule.",
          "The spokesperson relies on restrained Pathos imagery to evoke sympathy for passengers waiting on platforms.",
        ],
        answerIndex: 0,
        hints: [
          "Ask: WHO widened service intervals and WHO delayed platform updates? Notice both actors vanished completely!",
          "Connect this directly to the guide's note on analysing passive voice in public apologies.",
        ],
        explanation:
          "Agentless passive constructions ('were widened… were delayed') spotlight the outcome while erasing the transit executives responsible, cushioning public blame. Students often misidentify polite adverbs like 'Regrettably' as accountability when the underlying grammar actually hides responsibility.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "discursive-essay-structure",
        question:
          'Read this high-band sentence inside a CAR counter-argument paragraph:\n*"Admittedly, longer school days create space for extra clubs; nevertheless, adolescent exhaustion erodes afternoon focus: overtired brains rarely consolidate complex ideas."*\n\nHow does the writer\'s **SPaG control** actively reinforce the **discursive structure** here?',
        options: [
          "The semicolon creates a deliberate comma splice to speed up the concession, while the colon introduces a personal story.",
          "The semicolon cleanly links concession and `nevertheless` pivot without a comma splice, while the colon launches the concise Logos proof.",
          "Both punctuation marks convert the sentence into passive voice so the writer avoids committing to any judgement.",
          "The colon separates two unrelated ideas while `Admittedly` signals the essay's final fence-sitting verdict.",
        ],
        answerIndex: 1,
        hints: [
          "Trace each punctuation mark's exact grammatical and rhetorical job: `; nevertheless,` connects C to A/R, and `:` introduces the explanation.",
          "Check how SPaG functions as 'road signage for thought' across the CAR pivot.",
        ],
        explanation:
          "Placing `; nevertheless,` binds the steel-man concession smoothly to the rebuttal pivot without a comma splice, and the colon acts as a crisp arrow launching the logical explanation ('overtired brains rarely consolidate complex ideas'). Punctuation is not decoration — it maps the exact architecture of reasoning.",
      },
      {
        id: "discursive-writing-public-speaking-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "aristotelian-rhetoric",
        question:
          'A classmate submits this rough sentence for a discursive article:\n*"Everyone know\'s phone\'s ruin teen\'s brains, however, adults refuse to admit it!!"* \n\nWhich complete set of edits upgrades BOTH **SPaG precision** and **Aristotelian Ethos**?',
        options: [
          "Keep 'Everyone knows' and both exclamation marks for passion, while swapping `, however,` for `, therefore,`.",
          "Change the sentence to passive voice ('Brains are ruined by phones') and add three more metaphors to boost Pathos.",
          "Strip the stray apostrophes and exclamation marks, repair the `however` comma splice with a semicolon, and replace the sweeping absolute with measured evidence-based hedging.",
          "Leave the apostrophes untouched because 'phones' and 'teens' are plural, and remove 'however' so a bare comma links both clauses.",
        ],
        answerIndex: 2,
        hints: [
          "List every single bug in the draft: stray verb/plural apostrophes (`know's`, `phone's`, `teen's` — plural should be `teens'`), `, however,` comma splice, `!!` melodrama, and exaggerated absolute (`Everyone knows… ruin`).",
          "Look for the edit plan that fixes BOTH technical accuracy AND calm academic credibility (Ethos).",
        ],
        explanation:
          "Eliminating the faulty apostrophes (`knows`, `phones`, plural possessive `teens'`) and shouting `!!`, fixing the `however` comma splice with a semicolon (`; however,`), and replacing sweeping hyperbole ('Everyone knows… ruin') with measured hedging restores both SPaG accuracy and Ethos. Fixing only punctuation while keeping shrill exaggerations still undermines credibility.",
      },
    ],
  },
];
