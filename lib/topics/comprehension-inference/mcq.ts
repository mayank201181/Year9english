import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER M1: Explicit Retrieval, Deep Inference & Tone Precision
  // =========================================================================
  {
    id: "comprehension-inference-m1",
    title: "MCQ Paper 1 — Retrieval, Inference & Tone Precision",
    questions: [
      {
        id: "comprehension-inference-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"The ferry leaves harbour at 06:15 sharp, yet by 06:10 the ticket kiosk was already shuttered and two deckhands were untying the bow rope."*\n\nWhich statement is an **explicit fact** stated directly in the passage?',
        options: [
          "The ferry is scheduled to depart at 06:15.",
          "The ferry crew wanted to leave late passengers behind.",
          "The ticket seller had overslept that morning.",
          "The crossing was expected to be unusually rough.",
        ],
        answerIndex: 0,
        hints: [
          "Check which option you can point to word-for-word on the page without guessing.",
        ],
        explanation:
          "The passage explicitly states that the ferry leaves at 06:15. Claiming the crew wanted to abandon passengers or that the seller overslept goes beyond what is stated directly.",
      },
      {
        id: "comprehension-inference-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"When the regional inspector asked whether the new lab computers worked reliably, Ms Lim smiled tightly and suggested they inspect the library’s history display instead."*\n\nWhat can a reader best **infer** from Ms Lim’s response?',
        options: [
          "She prefers teaching history rather than computing.",
          "She is deflecting because the computers are unreliable.",
          "She did not hear the inspector’s original question.",
          "She plans to move all computers into the library.",
        ],
        answerIndex: 1,
        hints: [
          "Look at both her body language ('smiled tightly') and her sudden change of subject.",
        ],
        explanation:
          "A forced smile combined with immediately redirecting the inspector away from the lab implies discomfort and deliberate avoidance, suggesting the computers are not working reliably.",
      },
      {
        id: "comprehension-inference-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"Every evening at seven, Grandfather polished the brass barometer on the hallway wall even though the glass needle had rusted in place a decade ago."*\n\nWhich inference is **best supported** by the textual clues?',
        options: [
          "Grandfather is unaware that the glass needle no longer moves.",
          "Grandfather intends to sell the barometer to an antique shop.",
          "The barometer holds deep sentimental or ritual comfort for him.",
          "The hallway is too humid to keep any household instruments.",
        ],
        answerIndex: 2,
        hints: [
          "Notice the phrase 'even though' — it highlights a contrast between practical usefulness and daily care.",
          "Ask why someone still polishes an object every evening long after it stops functioning.",
        ],
        explanation:
          "Polishing a broken instrument every single evening at the same hour suggests attachment, habit, and sentimental value rather than practical weather forecasting or plans to sell it.",
      },
      {
        id: "comprehension-inference-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"The brochure promised ‘panoramic ocean serenity’; our balcony faced a concrete air-conditioning unit whose rhythmic clatter drowned out the surf below."*\n\nWhy is *"The family demanded a full refund from the travel agent"* a **weak inference**?',
        options: [
          "It relies on formal vocabulary rather than simple words.",
          "It focuses too heavily on the balcony instead of the ocean.",
          "It ignores the sound made by the nearby waves.",
          "It invents an unmentioned event instead of reading subtext.",
        ],
        answerIndex: 3,
        hints: [
          "Check whether the extract gives any clue about what the family did afterwards.",
          "Distinguish between inferring *disappointment* and inventing a future plot action.",
        ],
        explanation:
          "While we can validly infer disappointment or irony from the clash between the brochure and reality, claiming they demanded a refund invents an unsupported action not hinted at in the text.",
      },
      {
        id: "comprehension-inference-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"Beneath the soaring limestone arches, nobody dares check a phone; even the guide speaks in hushed syllables as light spills across the silent pool."*\n\nWhich tone word best captures the writer’s attitude here?',
        options: [
          "Sceptical and questioning",
          "Reverent and awestruck",
          "Sardonic and mocking",
          "Impatient and urgent",
        ],
        answerIndex: 1,
        hints: [
          "Examine words such as 'soaring', 'nobody dares', 'hushed syllables', and 'silent pool'.",
        ],
        explanation:
          "Elevated architectural imagery ('soaring limestone arches') paired with quiet restraint ('hushed syllables') conveys deep respect and awe — the exact definition of a reverent tone.",
      },
      {
        id: "comprehension-inference-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"In a triumphant display of municipal efficiency, the town spent two million dollars repainting a bus lane that no bus has used since 2019."*\n\nWhich word most accurately describes the writer’s tone?',
        options: [
          "Sardonic",
          "Nostalgic",
          "Reverent",
          "Detached",
        ],
        answerIndex: 0,
        hints: [
          "Compare the grand opening phrase ('triumphant display of municipal efficiency') with the absurd ending.",
          "What tone uses biting irony to mock wasted effort?",
        ],
        explanation:
          "Calling an absurd waste of money a 'triumphant display of municipal efficiency' is biting irony — a classic sardonic tone rather than sincere praise or neutral detachment.",
      },
      {
        id: "comprehension-inference-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"The app’s founders claim their algorithm can ‘double teen concentration in ten days’, yet their entire trial lasted one afternoon and surveyed twenty-two relatives."*\n\nWhat is the writer’s primary attitude toward the founders’ claim?',
        options: [
          "Nostalgic for traditional study methods",
          "Reverent toward scientific innovation",
          "Urgent about banning smartphone apps",
          "Sceptical of the flimsy supporting evidence",
        ],
        answerIndex: 3,
        hints: [
          "Look at the pivot word 'yet' and the details exposed afterwards ('one afternoon', 'twenty-two relatives').",
          "Is the writer calling for a ban, or questioning whether the proof holds up?",
        ],
        explanation:
          "By highlighting the tiny, biased trial ('twenty-two relatives' over 'one afternoon') alongside the verb 'claim', the writer adopts a sceptical stance that exposes weak evidence.",
      },
      {
        id: "comprehension-inference-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"Every summer before the bypass opened, we bicycled down Sungei Lane with paper bags of warm peanuts, counting kingfishers on the telegraph wires."*\n\nWhich tone word best fits this passage?',
        options: [
          "Urgent",
          "Sardonic",
          "Nostalgic",
          "Objective",
        ],
        answerIndex: 2,
        hints: [
          "Notice the warm sensory memories ('warm peanuts', 'counting kingfishers') tied to a time 'before the bypass opened'.",
          "Which tone means wistful affection for the past?",
        ],
        explanation:
          "Fond sensory details anchored to a vanished era ('before the bypass opened') create a wistful, nostalgic tone looking back warmly on childhood summers.",
      },
      {
        id: "comprehension-inference-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Compare two newspaper lines reporting the same protest:\n- Line 1: *"Residents gathered outside Town Hall to question the park sale."*\n- Line 2: *"A vocal mob descended on Town Hall to derail the park redevelopment."*\n\nWhich technique primarily creates bias in Line 2?',
        options: [
          "Loaded diction replacing neutral nouns and verbs",
          "Excessive reliance on official council statistics",
          "A nostalgic contrast with earlier town meetings",
          "Direct address pulling the reader into the crowd",
        ],
        answerIndex: 0,
        hints: [
          "Compare 'residents / gathered / question' against 'mob / descended / derail'.",
          "Notice how changing individual words alters sympathy without changing the basic event.",
        ],
        explanation:
          "Replacing neutral words ('residents', 'gathered', 'question') with aggressive, negatively charged equivalents ('mob', 'descended', 'derail') is loaded diction that biases the reader against the protesters.",
      },
      {
        id: "comprehension-inference-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the opening of a feature article:\n\n*"At 04:45 every morning, seventy-year-old Mei Ling unlocks her noodle stall before the first streetlamp flickers off. Across the city, however, nearly 40% of heritage hawker stalls now have no younger successor."*\n\nWhy does the writer move from Mei Ling to the 40% statistic?',
        options: [
          "To prove that Mei Ling works longer hours than younger cooks",
          "To contrast rural cooking traditions with modern supermarkets",
          "To build human empathy before proving the issue’s wider scale",
          "To confuse readers by mixing personal stories with maths",
        ],
        answerIndex: 2,
        hints: [
          "Track the structural zoom: one individual person first, then 'Across the city'.",
          "Think about how anecdote and statistic reinforce each other.",
        ],
        explanation:
          "Zooming in on Mei Ling creates warm personal attachment first, so when the writer zooms out to the 40% figure, the statistical decline feels emotionally real rather than abstract.",
      },
      {
        id: "comprehension-inference-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the closing lines of a speech on coastal wetlands:\n\n*"We have drained half the marshes in forty years. We have concreted the shoreline. If we wait for another committee report, there will be nothing left to protect. Act this term."*\n\nWhat is the primary effect of the final three-word imperative *"Act this term."*?',
        options: [
          "It introduces a humorous pun to relax a tense audience.",
          "It pauses the speech to acknowledge opposing developers.",
          "It shifts the register into nostalgic reflection on history.",
          "It creates abrupt urgency that demands immediate action.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the rhythm of the longer conditional sentence before it with the sharp three-word command.",
          "Imperatives ('Act') issue a direct call to the audience.",
        ],
        explanation:
          "Ending with a clipped three-word imperative after longer warning sentences strips away delay and hits the listener with stark urgency.",
      },
      {
        id: "comprehension-inference-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'Read this short passage about rooftop farms:\n- Passage: *"Urban rooftop farms cool overheated buildings by up to 3°C, supply salad greens within kilometres of diners, and absorb heavy monsoon runoff before drains overflow."*\n\nWhich one-sentence summary best uses **own words** while capturing all three points?',
        options: [
          "Rooftop farms are lovely green spaces that make city roofs attractive.",
          "Growing crops on roofs lowers building heat, shortens food miles, and eases flood pressure.",
          "Urban rooftop farms cool buildings by 3°C, supply salad greens, and absorb monsoon runoff.",
          "Monsoon drains often overflow when cities build tall offices without salad farms.",
        ],
        answerIndex: 1,
        hints: [
          "Count all three distinct benefits in the original: temperature, local food supply, and flood absorption.",
          "Reject the option that copies the passage’s phrasing almost word for word.",
        ],
        explanation:
          "Paraphrasing all three effects accurately ('lowers building heat', 'shortens food miles', 'eases flood pressure') demonstrates full comprehension without lifting verbatim chunks.",
      },
      {
        id: "comprehension-inference-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'Read the paired viewpoints on museum admission fees:\n- **Text A:** *"Free entry ensures a teenager with empty pockets can stand beside a priceless canvas just like any millionaire."*\n- **Text B:** *"Modest ticket charges fund climate-controlled vaults and late-night conservation labs that free budgets cannot sustain."*\n\nWhich synthesis sentence integrates both texts most effectively?',
        options: [
          "Text A likes free museums and Text B thinks tickets are better for climate vaults.",
          "Both passages agree that teenagers visit museums less often at night than wealthy adults.",
          "Whereas Text A champions free access as social equality, Text B defends fees as vital for preservation.",
          "Text A talks about canvases while Text B ignores art completely to focus on electricity costs.",
        ],
        answerIndex: 2,
        hints: [
          "Look for an option that weaves both texts together around a clear conceptual contrast in precise academic vocabulary.",
          "Eliminate options that misread either passage or use overly vague wording.",
        ],
        explanation:
          "Using 'Whereas' to pair social equality from Text A directly against conservation funding in Text B produces a crisp, conceptual synthesis in the writer’s own words.",
      },
      {
        id: "comprehension-inference-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"Our local library once smelled of cedar shelves and rain-damp coats, a quiet sanctuary where teenagers lingered after dusk. Now, thanks to a ‘streamlined digital hub’ remodel, two humming vending machines guard six rows of bolted plastic stools."*\n\nHow does the writer’s tone shift across this extract?',
        options: [
          "From warm nostalgia to sardonic disapproval of the sterile redesign",
          "From urgent alarm to objective approval of modern technology",
          "From detached neutrality to reverent admiration of digital spaces",
          "From bitter mockery to fond relief that seats are easier to clean",
        ],
        answerIndex: 0,
        hints: [
          "Look at the sensory words before 'Now' ('cedar shelves', 'quiet sanctuary') versus after it ('humming vending machines', 'bolted plastic stools').",
          "Notice the scare quotes around 'streamlined digital hub' — they signal dry mockery.",
        ],
        explanation:
          "The opening evokes affectionate nostalgia ('cedar shelves', 'sanctuary'), then pivots at 'Now' into sardonic critique using scare quotes ('streamlined digital hub') and sterile, prison-like diction ('guard', 'bolted plastic stools').",
      },
      {
        id: "comprehension-inference-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"The director thanked the departing editor for ‘seventeen memorable years of lively debate’ and wished him well in ‘pursuing fresh horizons outside journalism’."*\n\nWhat subtle subtext can a perceptive reader infer from this formal farewell?',
        options: [
          "The editor won a major international prize for his debates.",
          "The director hopes the editor will return next autumn.",
          "The newspaper is shutting down its entire print division.",
          "The departure likely followed clashes rather than warm consensus.",
        ],
        answerIndex: 3,
        hints: [
          "Read the polite corporate euphemisms carefully: 'lively debate' and 'fresh horizons outside journalism'.",
          "Why would a newspaper director subtly steer a veteran editor *outside journalism*?",
        ],
        explanation:
          "In formal corporate prose, 'lively debate' often masks sharp conflict, and wishing a lifelong editor 'fresh horizons outside journalism' hints at a strained or forced exit dressed in polite language.",
      },
      {
        id: "comprehension-inference-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"Every lamp in the watchmaker’s attic burned past midnight, yet by morning the brass pocket watch still lay dismantled in twelve neat trays on the felt mat."*\n\nWhy does the claim *"The watchmaker fell asleep before he could begin the repair"* fail the **Contradiction Test**?',
        options: [
          "It uses tentative phrasing instead of proving a definite fact.",
          "It clashes directly with explicit clues showing hours of careful work.",
          "It pays too much attention to the brass watch rather than the attic.",
          "It forgets to quote the exact colour of the felt mat on the workbench.",
        ],
        answerIndex: 1,
        hints: [
          "Check the explicit details: lamps 'burned past midnight' and the watch lies 'dismantled in twelve neat trays'.",
          "Apply the Contradiction Test: does the claim fit those clues, or directly clash with them?",
        ],
        explanation:
          "The explicit clues show the watchmaker worked past midnight and neatly dismantled the watch into twelve trays, so claiming he fell asleep before starting contradicts the text. A common student trap is accepting any plausible-sounding guess without testing it against every stated detail.",
      },
      {
        id: "comprehension-inference-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'A retired marine biologist writes a calm magazine report weighing both fishing crews’ incomes and coral-nursery recovery, using neutral verbs (*noted, reported*) and citing both sides equally.\n\nWhich description accurately separates her **perspective** from her **tone**?',
        options: [
          "Her perspective is sardonic, and her tone is that of an outsider.",
          "Her perspective is biased, and her tone is urgently alarmist.",
          "Her perspective is nostalgic, and her tone is warmly anecdotal.",
          "Her perspective is an informed insider, and her tone is objective.",
        ],
        answerIndex: 3,
        hints: [
          "Remember the guide’s distinction: perspective is *where* the writer stands, while tone is the *voice* they adopt.",
          "Check whether her professional background stops her voice from remaining balanced and matter-of-fact.",
        ],
        explanation:
          "Perspective identifies where the writer stands (a retired marine scientist with insider expertise), whereas tone describes the voice adopted (calm, detached, and objective). Students often blur the two concepts or assume insider knowledge automatically creates an emotional, biased tone.",
      },
      {
        id: "comprehension-inference-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this line from a local charity appeal:\n\n*"Each winter, three hundred elderly residents in our borough eat dinner beside an unheated radiator."*\n\nWhich analytical comment avoids generic filler and explains the sentence’s effect precisely?',
        options: [
          "Pairing the local count with an everyday meal beside an unheated radiator evokes quiet civic guilt and empathy.",
          "Using an exact number and mentioning winter grabs the reader’s attention and makes them want to read on.",
          "Listing elderly residents and radiators informs the audience clearly that winter weather can feel rather cold.",
          "Writing a single sentence about local dinners creates a light, cheerful rhythm that entertains donors.",
        ],
        answerIndex: 0,
        hints: [
          "Reject empty phrases like 'grabs the reader’s attention' or plain literal restatement.",
          "Notice how 'in our borough' and 'eat dinner beside an unheated radiator' make poverty concrete and local.",
        ],
        explanation:
          "Pinpointing how the grounded local figure ('three hundred... in our borough') combines with the bleak domestic detail ('unheated radiator') to trigger civic empathy delivers sharp Year 9 analysis. Relying on empty filler such as 'grabs the reader’s attention' is a classic mark-capping trap.",
      },
      {
        id: "comprehension-inference-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'Read two viewpoints on boarding schools:\n- **Text A:** *"Living away from home accelerates independence, teaching fourteen-year-olds to manage deadlines and friendships without parental rescue."*\n- **Text B:** *"Residential schooling forces premature self-reliance too soon, depriving teenagers of nightly family reassurance during fragile years."*\n\nWhat subtle **shared premise** underpins both passages before they diverge?',
        options: [
          "Both writers claim boarding pupils achieve higher exam grades than day pupils.",
          "Both writers agree that teenagers should never leave home before university.",
          "Both writers recognise that boarding accelerates teenage self-reliance.",
          "Both writers argue that parents interfere excessively with school deadlines.",
        ],
        answerIndex: 2,
        hints: [
          "Look beneath the opposing value judgements ('teaching' vs 'forces... too soon') to see what core effect both writers acknowledge.",
          "Notice 'accelerates independence' in Text A alongside 'forces premature self-reliance' in Text B.",
        ],
        explanation:
          "Both passages agree on the underlying premise that residential schooling hastens teenage self-reliance, before diverging sharply over whether that speed is empowering growth or emotional loss. Students often miss shared premises when two writers adopt opposing tones on the surface.",
      },
      {
        id: "comprehension-inference-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"When the principal announced that Year 9 drama would merge into a single showcase, Leo quietly closed his script binder and slipped it to the bottom of his rucksack without joining the chatter."*\n\nWhich response best applies the **ICE** inference method?',
        options: [
          "Leo is clearly going to drop drama next week and complain to his parents about the principal’s unfair decision.",
          "Sliding his script to the 'bottom of his rucksack' in silence suggests deflated enthusiasm and quiet disappointment.",
          "The passage explicitly tells us Leo closed his script binder and put it into his rucksack without speaking.",
          "The phrase 'single showcase' grabs the reader’s interest and proves 100% that Leo hated working with others.",
        ],
        answerIndex: 1,
        hints: [
          "Check all three parts of ICE: tentative verb (Imply), embedded 1–4 word micro-quote (Clue), and unpacked emotional subtext (Explain).",
          "Eliminate literal paraphrase, wild plot invention, and absolute overclaiming ('proves 100%').",
        ],
        explanation:
          "Embedding the short clue 'bottom of his rucksack' with the tentative verb 'suggests' directly unpacks Leo’s unspoken deflation without straying beyond the text. Students frequently lose marks either by inventing future plot actions ('going to drop drama') or by merely repeating literal actions without explaining subtext.",
      },
    ],
  },

  // =========================================================================
  // PAPER M2: Non-Fiction Language, Structure & Bias Detection
  // =========================================================================
  {
    id: "comprehension-inference-m2",
    title: "MCQ Paper 2 — Non-Fiction Craft, Structure & Bias",
    questions: [
      {
        id: "comprehension-inference-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the extract from an environmental column:\n\n*"Look inside your own school locker before blaming distant factories for plastic waste."*\n\nWhich pair of language techniques is used in this single sentence?',
        options: [
          "Simile and historical statistic",
          "Imperative verb and direct address",
          "Anecdote and cyclical structure",
          "Expert quotation and passive voice",
        ],
        answerIndex: 1,
        hints: [
          "Notice the command word opening the sentence ('Look') and the pronoun pointing at the reader ('your').",
        ],
        explanation:
          "'Look' is an imperative verb commanding action, and 'your' is direct address pulling the reader into personal accountability.",
      },
      {
        id: "comprehension-inference-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the extract from a travel article:\n\n*"In the luxury resort lobby, chilled jasmine water sparkled in crystal dispensers while air-conditioners purred like contented cats. Ten metres past the perimeter gate, residents queued beside a dry standpipe with battered blue jerrycans."*\n\nWhat structural device drives the impact of these two sentences?',
        options: [
          "Chronological flashback across two centuries",
          "A cyclical echo returning to the opening lobby",
          "A series of rhetorical questions challenging tourists",
          "Sharp juxtaposition contrasting abundance with scarcity",
        ],
        answerIndex: 3,
        hints: [
          "Look at what is placed side by side across a distance of just 'ten metres'.",
          "Compare 'crystal dispensers' with 'a dry standpipe'.",
        ],
        explanation:
          "Placing luxurious water abundance ('chilled jasmine water', 'crystal dispensers') immediately beside water shortage ('dry standpipe', 'battered blue jerrycans') creates stark juxtaposition that exposes inequality.",
      },
      {
        id: "comprehension-inference-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'An article opposing a new cycling lane quotes three angry shopkeepers and one delivery driver, but never mentions safety data, cyclists’ views, or footfall figures from other streets with bike lanes.\n\nWhich form of bias is most evident here?',
        options: [
          "Selective omission of counter-evidence and rival voices",
          "Overuse of reverent imagery praising local cyclists",
          "Excessive scientific jargon obscuring simple facts",
          "Nostalgic idealisation of nineteenth-century transport",
        ],
        answerIndex: 0,
        hints: [
          "Ask: *who* gets to speak in this article, and whose evidence is left out completely?",
          "Leaving out one side of the story is a classic bias strategy.",
        ],
        explanation:
          "Interviewing only opponents while omitting safety data and cyclist perspectives is selective omission, skewing the reader’s impression by hiding counter-evidence.",
      },
      {
        id: "comprehension-inference-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the extract from a broadsheet essay:\n\n*"Granted, extending library hours costs money in lighting and evening staffing. Yet every dollar spent keeping quiet reading rooms open repays a neighbourhood tenfold in calmer streets and stronger exam results."*\n\nWhy does the writer begin with *"Granted, extending library hours costs money…"*?',
        options: [
          "To prove that the writer has changed sides midway through",
          "To fill extra space before reaching the main conclusion",
          "To concede a rival point so the rebuttal feels fair and reasoned",
          "To distract readers from the true cost of library lighting",
        ],
        answerIndex: 2,
        hints: [
          "Look at the two-step move: 'Granted…' followed immediately by 'Yet…'.",
          "How does acknowledging an obvious objection affect a writer’s credibility?",
        ],
        explanation:
          "Conceding the obvious financial objection before rebutting it with 'Yet' boosts the writer’s authority, showing they have weighed costs honestly rather than ignoring reality.",
      },
      {
        id: "comprehension-inference-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this paragraph break from a disaster report:\n\n*"For three hours engineers checked valves, reviewed pressure charts, recalibrated gauges, and reassured reporters that the coastal levee had weathered far heavier gales over the previous forty winters.\n\nAt 02:14, the levee failed."*\n\nHow does the single-sentence paragraph *"At 02:14, the levee failed."* affect the reader?',
        options: [
          "It maintains the calm, unhurried rhythm of the first paragraph.",
          "It reassures the audience that engineers stayed alert all night.",
          "It adds decorative background detail about winter weather.",
          "It abruptly shatters misplaced confidence with stark finality.",
        ],
        answerIndex: 3,
        hints: [
          "Contrast the long, busy list of reassuring actions with the blunt five-word paragraph below it.",
          "Notice the exact timestamp ('At 02:14') stripping away all reassurance.",
        ],
        explanation:
          "Isolating a blunt, five-word sentence after a sprawling list of technical reassurances creates a dramatic structural jolt that underscores how abruptly confidence collapsed.",
      },
      {
        id: "comprehension-inference-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"The company insists its new packaging is ‘planet-friendly’, a comforting label printed in leafy green ink over three layers of non-recyclable foil."*\n\nHow do the quotation marks around *‘planet-friendly’* function here?',
        options: [
          "They show the writer enthusiastically endorses the company’s design.",
          "They signal ironic disbelief by distancing the writer from the claim.",
          "They indicate that the phrase is a technical scientific measurement.",
          "They remind the reader that green ink is expensive to manufacture.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the quoted label with what follows: 'three layers of non-recyclable foil'.",
          "When a writer wraps a slogan in inverted commas and exposes hypocrisy, what attitude is signalled?",
        ],
        explanation:
          "Scare quotes distance the writer from the corporate slogan 'planet-friendly', exposing the ironic gap between leafy green branding and non-recyclable foil.",
      },
      {
        id: "comprehension-inference-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the headline:\n\n**"SILENT STREETS, EMPTY TILLS: HOW NIGHTLY CLOSURES ARE DRAINING THE HIGH STREET"**\n\nWhich analytical comment avoids generic filler and explains the headline’s language precisely?',
        options: [
          "The metaphor 'draining' portrays closures as sapping vitality, while the paired images link quiet streets to financial loss.",
          "The headline uses capital letters and a colon, which grabs the reader’s attention and makes them want to read on.",
          "The headline mentions streets and tills so the reader knows the article will talk about local shops at night.",
          "The word 'how' creates a rhetorical question that forces shoppers to buy more goods immediately.",
        ],
        answerIndex: 0,
        hints: [
          "Eliminate vague filler like 'grabs the reader’s attention' or simple literal restatement.",
          "Look for precise analysis of both the metaphor ('draining') and the paired structure ('Silent streets, empty tills').",
        ],
        explanation:
          "Zooming into the verb metaphor 'draining' (suggesting lifeblood or vitality leaking away) and the parallel pairing of 'silent streets' with 'empty tills' delivers specific, high-band analysis.",
      },
      {
        id: "comprehension-inference-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"Although the observatory opens to tourists until midnight, Dr Nair stays on until 03:30 with a thermos of black tea, smiling only when the final shuttle bus disappears down the ridge."*\n\nWhat can a reader infer about Dr Nair’s relationship with her work environment?',
        options: [
          "She dislikes drinking coffee and prefers morning tea.",
          "She wants the observatory closed to the public permanently.",
          "She treasures solitude and finds crowds intrusive to her work.",
          "She has difficulty waking up before dawn for her shifts.",
        ],
        answerIndex: 2,
        hints: [
          "Look closely at when she finally smiles: 'only when the final shuttle bus disappears'.",
          "Combine her stay until 03:30 with her relief at the tourists leaving.",
        ],
        explanation:
          "Staying on until 03:30 and smiling 'only' once the last tourist shuttle leaves implies that she deeply values quiet solitude and feels constrained by the evening crowds.",
      },
      {
        id: "comprehension-inference-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'An investigative article about disappearing night skies begins with a boy in 1962 naming six constellations from his back garden, traces decades of urban floodlighting, and ends with his granddaughter staring up from the same garden at an orange glare with only two stars visible.\n\nWhat is the effect of this **cyclical structure**?',
        options: [
          "It proves that telescopes were more affordable in 1962.",
          "It measures generational loss by mirroring the same place transformed.",
          "It shows that the granddaughter has less interest in astronomy.",
          "It creates light-hearted comedy by repeating a family story.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the opening scene and closing scene: same garden, different sky.",
          "How does returning to the exact location heighten the emotional impact of environmental change?",
        ],
        explanation:
          "Returning to the identical back garden two generations later turns light pollution from an abstract statistic into a poignant, measurable loss between grandfather and granddaughter.",
      },
      {
        id: "comprehension-inference-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read this science-news paragraph:\n\n*"Researchers tracked 1,400 secondary pupils over eighteen months. Students who kept phones outside bedrooms averaged thirty-seven extra minutes of sleep per night; however, researchers noted that household routines also influenced results."*\n\nWhich term best describes the register and tone of this passage?',
        options: [
          "Sardonic and colloquial",
          "Urgent and alarmist",
          "Nostalgic and lyrical",
          "Objective and measured",
        ],
        answerIndex: 3,
        hints: [
          "Look for neutral reporting verbs ('tracked', 'averaged', 'noted') and the balanced caveat after 'however'.",
          "Does the passage push loaded emotion or report findings impartially?",
        ],
        explanation:
          "Neutral verbs, concrete sample sizes, and openly noting a confounding variable ('household routines also influenced results') mark an objective, measured tone.",
      },
      {
        id: "comprehension-inference-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the extract from a speech:\n\n*"Can we truly call ourselves a coastal nation if our children recognise forty brand logos before they can name a single mangrove species?"*\n\nWhat is the rhetorical purpose of this question?',
        options: [
          "To challenge complacency by exposing an embarrassing cultural contrast",
          "To gather survey statistics from parents sitting in the audience",
          "To test whether students have revised their biology flashcards",
          "To praise advertising agencies for creating memorable designs",
        ],
        answerIndex: 0,
        hints: [
          "Notice that the speaker does not expect listeners to shout out 'yes' or 'no'.",
          "Look at the contrast packed inside the question: 'forty brand logos' vs 'a single mangrove species'.",
        ],
        explanation:
          "This rhetorical question forces the audience to confront the uncomfortable contrast between commercial saturation and ecological ignorance, questioning national identity.",
      },
      {
        id: "comprehension-inference-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'Read two descriptions of mountain climbing:\n- **Text A:** *"Every gasp at 4,000 metres strips away petty worries until only breath, stone, and sky remain."*\n- **Text B:** *"High altitude dulls judgement rapidly; headaches, nausea, and sluggish reflexes turn minor slips into emergencies."*\n\nWhich axis best frames a cross-text synthesis comparing both passages?',
        options: [
          "Differences in climbing boots and alpine jacket prices",
          "Disagreements over the exact height of the world’s tallest peaks",
          "Spiritual clarity versus physical hazard at high altitude",
          "Historical debates about who first mapped mountain passes",
        ],
        answerIndex: 2,
        hints: [
          "Look at what Text A celebrates ('strips away petty worries') versus what Text B warns about ('dulls judgement', 'emergencies').",
          "Choose the abstract theme that connects BOTH passages cleanly.",
        ],
        explanation:
          "Both passages focus on the human effect of high altitude, diverging sharply between Text A’s mental/spiritual clarity and Text B’s clinical focus on physical danger.",
      },
      {
        id: "comprehension-inference-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"Naturally, rather than repairing the leaking roof before monsoon season, the committee commissioned a glossy sixty-page ‘resilience roadmap’ — printed, fittingly enough, on waterproof paper."*\n\nWhich pair of features creates the writer’s biting irony?',
        options: [
          "Reverent vocabulary paired with earnest statistics",
          "Conversational adverbs ('Naturally', 'fittingly') paired with an absurd punchline",
          "Nostalgic sensory details paired with a warm personal anecdote",
          "Objective reporting verbs paired with balanced counter-arguments",
        ],
        answerIndex: 1,
        hints: [
          "Notice the dry commentary markers 'Naturally' and 'fittingly enough'.",
          "Why is printing a leak-prevention report on 'waterproof paper' an ironic punchline?",
        ],
        explanation:
          "Dry conversational adverbs ('Naturally', 'fittingly enough') frame bureaucratic inaction as predictably absurd, culminating in the ironic detail of waterproof paper for a still-leaking roof.",
      },
      {
        id: "comprehension-inference-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the extract from an opinion piece on AI-generated essays:\n\n*"First it drafts your opening hook. Next it polishes your transitions. Soon you no longer remember what it feels like to wrestle an untidy thought into clarity — and without that struggle, the muscle of judgement quietly withers."*\n\nHow does the progression of time markers (*First… Next… Soon…*) combine with the final metaphor?',
        options: [
          "It traces a gradual, deceptive slide into intellectual atrophy.",
          "It offers a cheerful three-step tutorial for faster essay writing.",
          "It contrasts ancient Greek education with twenty-first-century exams.",
          "It reassures readers that writing skills return effortlessly later.",
        ],
        answerIndex: 0,
        hints: [
          "Follow the pace from seemingly harmless help ('drafts your opening hook') to the final verb ('withers').",
          "What does comparing judgement to a 'muscle' suggest happens when it stops being exercised?",
        ],
        explanation:
          "The chronological sequence ('First… Next… Soon…') mirrors a creeping dependency, while the anatomical metaphor ('muscle of judgement quietly withers') warns that outsourcing struggle erodes critical thinking.",
      },
      {
        id: "comprehension-inference-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "synthesis-summary",
        question:
          'A question asks: *"Synthesise what both writers reveal about the **hidden pressures** on young athletes."* Text A describes strict 5 a.m. swim schedules, sparkling medal cabinets, and silent fear of disappointing parents. Text B describes sponsorship contracts, cheerful Instagram reels, and lonely recovery after knee injuries.\n\nWhich details should you **omit** to keep your synthesis tightly focused?',
        options: [
          "The fear of disappointing parents and lonely injury recovery",
          "The 5 a.m. training routines and sponsorship contract demands",
          "The gleaming medal cabinets and cheerful social-media highlights",
          "Both writers’ observations about unspoken emotional stress",
        ],
        answerIndex: 2,
        hints: [
          "Re-read the exact question focus: **hidden pressures**.",
          "Which details represent the glamorous *public surface* rather than hidden pressures (unless used briefly as contrast)?",
        ],
        explanation:
          "Glamorous trophies and polished social-media reels are the visible public facade, not the hidden pressures themselves; cutting decorative surface detail keeps a summary razor-focused on the prompt.",
      },
      {
        id: "comprehension-inference-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract from a commuter column:\n\n*"The regional infrastructure framework pledged multi-modal commuter synergy by spring; basically, they bolted two extra benches onto a windswept bus stop."*\n\nHow does the sudden **register shift** after the semicolon influence the reader?',
        options: [
          "It reassures travellers that the new benches match official engineering targets.",
          "It shows the columnist forgot the formal transport vocabulary midway through.",
          "It creates warm nostalgia for older wooden bus shelters from previous decades.",
          "It deflates inflated bureaucratic jargon by exposing a comically meagre result.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the grand phrase 'multi-modal commuter synergy' with the abrupt colloquial turn 'basically, they bolted two extra benches'.",
          "Think about how dropping suddenly from pompous formal prose into blunt everyday speech affects credibility.",
        ],
        explanation:
          "Plunging from grandiose corporate jargon ('multi-modal commuter synergy') into blunt colloquialism ('basically, they bolted...') punctures official self-importance with sardonic irony. A common trap is mistaking a deliberate colloquial register shift for careless or informal writing.",
      },
      {
        id: "comprehension-inference-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the extract from an opinion column on social-media algorithms:\n\n*"Feed the platform one anxious midnight search and it immediately lays a banquet of outrage, refilling your plate before you have even swallowed the first mouthful."*\n\nHow does this **extended metaphor** strengthen the writer’s argument?',
        options: [
          "It casts algorithmic feeds as coercive force-feeding rather than free consumer choice.",
          "It suggests that late-night readers prefer cooking tutorials over political news stories.",
          "It offers an objective medical explanation of how midnight snacking disturbs sleep.",
          "It praises technology firms for serving generous variety to curious young readers.",
        ],
        answerIndex: 0,
        hints: [
          "Track the linked food words: 'Feed', 'lays a banquet', 'refilling your plate', 'swallowed the first mouthful'.",
          "Who controls the serving here — the user, or the platform?",
        ],
        explanation:
          "Sustaining the dining metaphor ('banquet of outrage', 'refilling your plate') makes the platform appear actively manipulative, stuffing users with anger faster than they can digest it. Students often misread vivid metaphors literally or treat 'banquet' as generous praise without checking the dark word 'outrage'.",
      },
      {
        id: "comprehension-inference-m2-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"Opened in 1884 to carry tin ore to the docks, the iron viaduct carried freight until 1957, stood closed for twenty-eight years, and reopened as a public footbridge in 1985 after a community petition."*\n\nAccording to the passage, what explicitly prompted the viaduct’s reopening in 1985?',
        options: [
          "A surge in coastal tin-ore shipments requiring extra rail tracks",
          "A community petition calling for it to become a public footbridge",
          "An anniversary festival celebrating a century of iron bridge design",
          "A council decision to close older wooden crossings along the river",
        ],
        answerIndex: 1,
        hints: [
          "This is an explicit retrieval question — scan directly for the year '1985' and read the exact reason stated beside it.",
        ],
        explanation:
          "The final clause directly states that it reopened in 1985 'after a community petition'. A frequent retrieval trap is grabbing an earlier fact from the same sentence (such as carrying tin ore in 1884) instead of verifying the exact clause linked to 1985.",
      },
      {
        id: "comprehension-inference-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'An exam prompt asks: *"Summarise only the **financial obstacles** preventing independent cinemas from reopening."* The passage mentions 1938 velvet curtains, steep digital-projector leases, rising commercial rent, volunteers repainting foyers, and soaring electricity bills.\n\nApplying the **SIFT** method, which details should you retain?',
        options: [
          "The historic velvet curtains, volunteer decorators, and rising commercial rent",
          "All five details listed so the examiner sees you read the entire article",
          "Only the volunteer foyer painting and the age of the 1938 velvet curtains",
          "The digital-projector leases, rising commercial rent, and soaring electricity bills",
        ],
        answerIndex: 3,
        hints: [
          "Apply step 1 of SIFT (Spot the focus): underline the exact filter words — **financial obstacles**.",
          "Discard nostalgic heritage details and positive volunteer support that are not money barriers.",
        ],
        explanation:
          "SIFT requires filtering strictly for the prompt’s scope — here, purely monetary barriers (projector leases, commercial rent, electricity bills). Including nostalgic scenery or volunteer kindness simply to 'show you read everything' violates summary focus and costs concision marks.",
      },
      {
        id: "comprehension-inference-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "attitude-tone-bias",
        question:
          'Two articles oppose expanding a regional airport:\n- **Article X** cites independent noise surveys, acknowledges predicted aviation jobs, and proposes faster rail links instead.\n- **Article Y** labels supporters *"greedy tarmac fanatics"* and omits all regional employment data.\n\nWhat distinguishes Article X from Article Y?',
        options: [
          "Article X lacks a clear opinion, whereas Article Y shows stronger academic evidence.",
          "Article X avoids persuasion completely, whereas Article Y uses objective reporting.",
          "Article X builds a reasoned argument, whereas Article Y uses manipulative bias.",
          "Article X relies on personal anecdotes, whereas Article Y balances rival witnesses.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the guide’s Think Deeper distinction between holding a firm opinion and pushing unfair bias.",
          "Spot the two bias fingerprints in Article Y: loaded name-calling ('greedy tarmac fanatics') and selective omission.",
        ],
        explanation:
          "A writer can hold a strong thesis fairly — as Article X does by citing independent data and engaging counter-points — whereas Article Y slips into manipulative bias through loaded slurs and selective omission. Students often fall into the trap of equating *any* clear opinion with unfair bias.",
      },
    ],
  },

  // =========================================================================
  // PAPER M3: Synthesis, Subtle Irony & Year 9 Exam Mastery
  // =========================================================================
  {
    id: "comprehension-inference-m3",
    title: "MCQ Paper 3 — Cross-Text Synthesis & Subtle Subtext",
    questions: [
      {
        id: "comprehension-inference-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "synthesis-summary",
        question:
          'Which connective best links two texts that present **directly opposing** conclusions on the same issue?',
        options: [
          "Furthermore",
          "Similarly",
          "Conversely",
          "Consequently",
        ],
        answerIndex: 2,
        hints: [
          "Eliminate connectives that signal addition, similarity, or cause-and-effect.",
        ],
        explanation:
          "'Conversely' signals an opposite or contrasting perspective, whereas 'similarly' shows agreement, 'furthermore' adds a point, and 'consequently' shows result.",
      },
      {
        id: "comprehension-inference-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"Everyone on the expedition cheered when the helicopter lifted off; only Nadia stayed by the supply crates, tracing the mud-caked edge of a folded survey map with her thumb."*\n\nWhich embedded quotation + inference earns the highest Year 9 mark?',
        options: [
          "Nadia’s lingering alone, 'tracing the mud-caked edge', implies reluctant attachment to a mission she is not ready to leave behind.",
          "The passage says 'Everyone on the expedition cheered when the helicopter lifted off', which shows the helicopter was loud.",
          "Nadia hates helicopters and is planning to hike back into the jungle alone because she dropped her phone.",
          "The word 'mud-caked' is an adjective that grabs the reader’s attention and makes the ending descriptive.",
        ],
        answerIndex: 0,
        hints: [
          "Apply the ICE check: brief embedded quote + tentative verb ('implies') + grounded emotional subtext.",
          "Reject wild plot invention, literal paraphrase, and generic filler.",
        ],
        explanation:
          "Embedding a short 4-word phrase ('tracing the mud-caked edge') and linking it to quiet reluctance directly explains Nadia’s contrasting solitude without inventing plot.",
      },
      {
        id: "comprehension-inference-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"Unless coastal towns restore seagrass meadows within this decade, storm surges will erase low-lying roads faster than insurers can price them. Waiting for cheaper technology is no longer caution; it is surrender."*\n\nWhich tone word best captures the writer’s voice?',
        options: [
          "Nostalgic",
          "Detached",
          "Reverent",
          "Urgent",
        ],
        answerIndex: 3,
        hints: [
          "Look at the time deadline ('within this decade'), the warning verb ('erase'), and the stark climax ('it is surrender').",
          "What attitude demands swift, immediate action?",
        ],
        explanation:
          "A tight countdown ('within this decade'), high-stakes consequences ('erase'), and redefining delay as 'surrender' create an unmistakably urgent tone.",
      },
      {
        id: "comprehension-inference-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the extract from a travel memoir:\n\n*"Our guide did not point at the temple ruins first; he knelt beside a weathered stone drainage channel carved eight hundred years ago to carry monsoon rain away from the foundations."*\n\nWhy does the writer begin the description with the drainage channel rather than the grand temple?',
        options: [
          "To prove that ancient architects disliked decorating large temples",
          "To shift focus from tourist spectacle to quiet engineering genius",
          "To complain that heavy rain ruined the writer’s holiday photographs",
          "To imply that the guide forgot where the main entrance stood",
        ],
        answerIndex: 1,
        hints: [
          "Notice the opening contrast: 'did not point at the temple ruins first'.",
          "What quality is revealed by noticing a working 800-year-old drainage system instead of a postcard façade?",
        ],
        explanation:
          "Subverting expectations by spotlighting a functional 800-year-old drainage channel invites the reader to admire hidden practical ingenuity rather than superficial spectacle.",
      },
      {
        id: "comprehension-inference-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'Read two views on school uniforms:\n- **Text A:** *"A shared blazer softens visible wealth gaps in the corridor, though rigid rules on sock length provoke needless daily friction."*\n- **Text B:** *"Uniforms simplify busy mornings for working parents, yet forbidding minor personal choices can stifle older pupils’ sense of identity."*\n\nWhat do **both** writers have in common?',
        options: [
          "Both adopt a nuanced view weighing practical benefits against real drawbacks.",
          "Both argue passionately that uniforms should be abolished immediately.",
          "Both focus exclusively on the financial burden of buying blazers.",
          "Both dismiss student objections as immature and trivial complaints.",
        ],
        answerIndex: 0,
        hints: [
          "Look at the structural pivot inside BOTH sentences: 'though' in Text A and 'yet' in Text B.",
          "Do either of the writers take a purely one-sided stance?",
        ],
        explanation:
          "Both writers balance a clear advantage (reducing wealth display / easing mornings) against a thoughtful drawback ('though', 'yet'), demonstrating measured, nuanced perspectives.",
      },
      {
        id: "comprehension-inference-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'A technology magazine publishes a glowing 900-word review of a new smartwatch, praising its *"unmatched elegance"* and *"effortless genius"*, without mentioning battery life, repair costs, or the fact that the manufacturer sponsored the magazine’s launch party.\n\nWhich **two** bias indicators should a critical reader flag?',
        options: [
          "Objective hedging and chronological structure",
          "Sceptical questioning and expert counter-evidence",
          "Hyperbolic praise and selective omission of drawbacks",
          "Nostalgic tone and inclusive first-person pronouns",
        ],
        answerIndex: 2,
        hints: [
          "Look at phrases like 'unmatched elegance' and 'effortless genius' — are they balanced?",
          "Look at what is missing: battery life, repair costs, and conflict of interest.",
        ],
        explanation:
          "Gushing superlatives ('unmatched', 'effortless genius') represent hyperbolic loaded diction, while hiding battery flaws, repair costs, and sponsorship is classic selective omission.",
      },
      {
        id: "comprehension-inference-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the extract from an educational essay:\n\n*"We celebrate the violinist who practises scales for a thousand hours and the sprinter who logs dawn laps in rain. Why, then, do we treat slow, messy drafting in English as a sign of weakness?"*\n\nHow does the analogy with musicians and athletes strengthen the argument?',
        options: [
          "It shows that English lessons should include music and running.",
          "It exposes an unfair double standard about effort and mastery.",
          "It proves that sprinters write better essays than other pupils.",
          "It criticises violinists for spending too long on simple scales.",
        ],
        answerIndex: 1,
        hints: [
          "Compare how society treats visible practice in music/sport versus messy drafting in writing.",
          "Look at the rhetorical pivot: 'Why, then, do we treat…'",
        ],
        explanation:
          "By comparing writing to admired disciplines where repetition is respected, the analogy exposes the illogical double standard of expecting polished writing without messy practice.",
      },
      {
        id: "comprehension-inference-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'Read the passage:\n\n*"Community repair cafés reduce landfill waste by fixing toasters, bikes, and lamps that manufacturers design to be discarded. Equally important, retired electricians and mechanics pass practical troubleshooting skills to teenagers who have rarely held a soldering iron, while neighbours share tea across workbenches rather than rushing past one another in supermarkets."*\n\nWhich summary captures **all three** distinct benefits concisely in own words?',
        options: [
          "Repair cafés fix old toasters and lamps while serving free tea to busy supermarket shoppers.",
          "Teenagers learn to use soldering irons because retired mechanics have plenty of spare time.",
          "Repair cafés are fun weekend clubs that teach electronics and sell secondhand bicycles.",
          "Repair cafés cut electronic waste, transfer hands-on skills across generations, and strengthen neighbourly bonds.",
        ],
        answerIndex: 3,
        hints: [
          "Identify the three strands: environmental (landfill), educational (skills to teenagers), and social (neighbours sharing tea).",
          "Check which option covers all three accurately without copying phrasing or inventing facts.",
        ],
        explanation:
          "Covering waste reduction, intergenerational skill-sharing, and social cohesion in tight, original phrasing captures every core idea without lifting chunks or inventing claims.",
      },
      {
        id: "comprehension-inference-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"The orchestra conductor did not raise his voice once during the chaotic rehearsal. Instead, he laid his baton gently across the music stand, folded his hands, and waited until the brass section noticed the silence."*\n\nWhat can we infer about the conductor’s leadership style?',
        options: [
          "He feels intimidated by the volume of the brass players.",
          "He has lost his voice after rehearsing too many concerts.",
          "He exercises calm, quiet authority rather than loud aggression.",
          "He is indifferent to whether the orchestra plays accurately.",
        ],
        answerIndex: 2,
        hints: [
          "Look at the deliberate actions: 'laid his baton gently', 'folded his hands', 'waited'.",
          "Does silence here suggest weakness, or controlled command?",
        ],
        explanation:
          "Refusing to shout and letting deliberate stillness compel attention implies poised, self-assured authority that commands respect without raising his voice.",
      },
      {
        id: "comprehension-inference-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"Critics call the historic viaduct an ‘eyesore’. Perhaps it is — if one defines beauty solely as beige glass towers interchangeable from Dubai to Dublin."*\n\nWhat rhetorical strategy creates the writer’s sharp attitude here?',
        options: [
          "Sincere agreement followed by neutral architectural history",
          "Mock concession that pivots into a sardonic jab at bland modernism",
          "Urgent panic demanding the immediate demolition of glass towers",
          "Objective balance giving equal space to urban planners’ views",
        ],
        answerIndex: 1,
        hints: [
          "Look at the playful opening 'Perhaps it is —' followed immediately by the cutting condition 'if one defines beauty solely as…'.",
          "Notice the alliterative sting in 'beige glass towers interchangeable from Dubai to Dublin'.",
        ],
        explanation:
          "Pretending to agree ('Perhaps it is') before attaching a stinging condition mocks generic globalised architecture ('beige', 'interchangeable'), defending the viaduct with sardonic wit.",
      },
      {
        id: "comprehension-inference-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this paired shift in an article on deep-sea mining:\n- Paragraph 1 describes the ocean floor as *"a pitch-black cathedral of slow-growing corals untouched for millennia"*.\n- Paragraph 4 describes mining proposals using words like *"extraction quotas, metallic nodules, and dredge corridors"*.\n\nWhy does the writer deliberately shift semantic fields between Paragraph 1 and Paragraph 4?',
        options: [
          "To prove that deep-sea scientists struggle to use simple English",
          "To show that the writer initially misunderstood what lay underwater",
          "To demonstrate that mining engineers admire coral reef biodiversity",
          "To pit sacred natural wonder against cold industrial reductionism",
        ],
        answerIndex: 3,
        hints: [
          "Compare the vocabulary of awe ('cathedral', 'millennia') with clinical commercial jargon ('extraction quotas', 'dredge corridors').",
          "How does that lexical clash steer the reader’s moral judgement?",
        ],
        explanation:
          "Shifting from reverent, sacred imagery ('cathedral') to sterile corporate jargon ('extraction quotas', 'nodules') highlights how industry strips a living ecosystem down to raw commodities.",
      },
      {
        id: "comprehension-inference-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "synthesis-summary",
        question:
          'Compare two short extracts on solo travel:\n- **Text A (1934 letter):** *"Travelling unaccompanied forces a woman to meet strangers on equal terms; every railway platform becomes a classroom in self-reliance."*\n- **Text B (2024 blog):** *"Solo travel sounds liberating on podcasts, yet eating dinner alone beneath couples’ glances can feel less like freedom and more like an endurance test."*\n\nWhich analytical synthesis statement is **most perceptive**?',
        options: [
          "Although both link solo travel with independence, Text A celebrates it as empowering education whereas Text B exposes its quiet social awkwardness.",
          "Text A was written on a train in 1934 and Text B listens to modern podcasts while dining in busy restaurants.",
          "Both writers strongly advise readers never to eat dinner alone when visiting foreign railway stations.",
          "Text A focuses on self-reliance because women in 1934 did not have smartphones or podcasts to listen to.",
        ],
        answerIndex: 0,
        hints: [
          "Look for an option that captures BOTH the subtle shared premise (independence/liberation) AND the sharp divergence in lived experience.",
          "Eliminate superficial literal summaries or historical guesswork.",
        ],
        explanation:
          "Identifying the shared concept of independence before contrasting empowering 'self-reliance' in Text A against self-conscious vulnerability ('endurance test') in Text B achieves top-band conceptual synthesis.",
      },
      {
        id: "comprehension-inference-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"The minister’s speech ran forty minutes and cited fourteen growth projections, yet in the entire transcript the words ‘flood’, ‘insurance’, and ‘relocation’ never once appeared."*\n\nWhat is the writer inviting the reader to infer?',
        options: [
          "The minister ran out of time before reaching the final pages.",
          "Flooding was no longer a problem in the minister’s region.",
          "The speech transcript contained several accidental printing errors.",
          "The minister deliberately evaded uncomfortable climate realities.",
        ],
        answerIndex: 3,
        hints: [
          "Contrast the precision of what WAS included ('forty minutes', 'fourteen growth projections') with what was conspicuously absent.",
          "In political commentary, pointing out missing keywords exposes evasion.",
        ],
        explanation:
          "Contrasting lengthy economic optimism with the total absence of vital risk words ('flood', 'insurance', 'relocation') invites the reader to infer calculated evasion of awkward realities.",
      },
      {
        id: "comprehension-inference-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the extract from a speech on youth literacy:\n\n*"A book does not ping. A book does not autoplay a stranger’s outrage at midnight. A book asks only one unfashionable thing of you: your undivided mind."*\n\nHow do the negative parallel openings prepare the impact of the colon at the end?',
        options: [
          "They list technical flaws of printed books before praising phone apps.",
          "They strip away digital distractions to elevate quiet focus as rare and demanding.",
          "They create a sarcastic attack on libraries for refusing to use screens.",
          "They give objective technical instructions on switching off notifications.",
        ],
        answerIndex: 1,
        hints: [
          "Notice what the repeated 'A book does not…' sentences reject ('ping', 'autoplay… outrage').",
          "Then look at the pause before the colon and the reveal: 'your undivided mind'.",
        ],
        explanation:
          "By defining books first through the toxic digital habits they refuse ('ping', 'autoplay… outrage'), the parallel build-up makes the colon’s reveal ('your undivided mind') feel noble and urgent.",
      },
      {
        id: "comprehension-inference-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "synthesis-summary",
        question:
          'A Year 9 exam asks: *"Compare how the writers of Text A and Text B convey different attitudes toward modern skyscrapers."* A student plans four paragraphs: Paragraph 1 summarises Text A; Paragraph 2 summarises Text B; Paragraph 3 lists two techniques in Text A; Paragraph 4 lists two techniques in Text B.\n\nWhat is the biggest structural flaw in this plan?',
        options: [
          "It includes too many comparative connectives in the introduction.",
          "It focuses excessively on writer’s attitude rather than facts.",
          "It separates the texts into blocks instead of integrating them by theme.",
          "It fails to copy long quotations from both passages verbatim.",
        ],
        answerIndex: 2,
        hints: [
          "Look at how the student organised the four paragraphs: A, then B, then A, then B — never side by side.",
          "What is the golden rule of cross-text synthesis?",
        ],
        explanation:
          "Splitting Text A and Text B into isolated blocks forces the examiner to do the comparing for you. Top-band synthesis integrates both texts inside every paragraph around shared thematic axes.",
      },
      {
        id: "comprehension-inference-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"Asked whether the newly restored mural matched the original sketches, the curator paused, folded her spectacles, and replied, ‘The colours are certainly very energetic.’"*\n\nWhat unspoken subtext can a perceptive reader infer?',
        options: [
          "She privately dislikes the garish restoration but avoids blunt public criticism.",
          "She admires the painter’s vibrant brushwork and plans to commission another.",
          "She cannot see the mural clearly because she removed her reading spectacles.",
          "She never inspected the original archival sketches before giving her interview.",
        ],
        answerIndex: 0,
        hints: [
          "Notice the hesitation ('paused, folded her spectacles') and the evasive phrasing ('certainly very energetic') rather than answering 'yes'.",
          "Ask why a curator would dodge a direct question about historical accuracy by commenting only on 'energetic' colours.",
        ],
        explanation:
          "The deliberate pause and tactfully evasive adjective 'energetic' — dodging whether the mural matched the sketches — imply polite disapproval of an over-bright or unfaithful repainting. Taking 'energetic' at face value as glowing praise misses the diplomatic subtext.",
      },
      {
        id: "comprehension-inference-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this broadsheet headline:\n\n**"CONCRETE CANYONS: WHY VANISHING COURTYARDS ARE COOKING OUR SUBURBS"**\n\nWhich analytical comment evaluates the headline’s language craft most sharply?',
        options: [
          "The capital letters and colon make the headline stand out neatly on the newspaper page.",
          "The word 'suburbs' shows the journalist is writing about houses rather than city offices.",
          "The headline uses a rhetorical question to encourage builders to construct more courtyards.",
          "Harsh alliteration ('concrete canyons') and the metaphor 'cooking' frame urban heat as suffocating.",
        ],
        answerIndex: 3,
        hints: [
          "Zoom into two crafted choices: the hard 'c' alliteration in 'concrete canyons' and the verb metaphor 'cooking'.",
          "Eliminate empty layout remarks, literal restatements, and mislabelled techniques (note there is no question mark!).",
        ],
        explanation:
          "Analysing how hard alliterative phrasing ('concrete canyons') depicts streets as airless gorges while 'cooking' turns urban heat into a visceral domestic threat links method directly to effect. Calling 'Why...' a rhetorical question is a common technical trap when no question is actually asked.",
      },
      {
        id: "comprehension-inference-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read this sentence from an editorial:\n\n*"The heritage trust clings to century-old streetlamp designs despite cheaper LED proposals."*\n\nWhat does applying the **Synonym Swap Test** — replacing *"clings to"* with *"upholds"* — expose?',
        options: [
          "That 'upholds' is more emotional and hostile than the original verb phrase.",
          "That 'clings to' portrays preservation as stubborn desperation rather than principle.",
          "That both phrases carry identical neutrality and convey zero writer slant.",
          "That the writer enthusiastically supports keeping historic streetlamps in place.",
        ],
        answerIndex: 1,
        hints: [
          "Picture the physical image behind 'clings to' (desperately refusing to let go) compared with 'upholds' (dignified stewardship).",
          "Recall how the Synonym Swap Test reveals loaded diction.",
        ],
        explanation:
          "Swapping 'clings to' for 'upholds' immediately exposes the original verb’s biased connotation of irrational stubbornness rather than principled preservation. Students often overlook biased verbs because they expect bias to appear only in dramatic adjectives.",
      },
      {
        id: "comprehension-inference-m3-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'Read this passage about community seed libraries:\n\n*"Community seed libraries lend heirloom vegetable packets free to balcony gardeners, ask borrowers to return dried seeds after harvest to preserve rare varieties, and host monthly soil clinics led by retired agronomists."*\n\nWhich single **own-words** summary captures all three points accurately?',
        options: [
          "These projects offer free rare seeds, sustain biodiversity through borrower returns, and provide expert gardening advice.",
          "Community seed libraries lend heirloom packets free to balcony gardeners and host monthly soil clinics.",
          "Retired agronomists donate balconies so neighbours can grow expensive rare vegetables without buying compost.",
          "Local libraries lend out garden tools and sell dried seeds every autumn to raise funds for botany classes.",
        ],
        answerIndex: 0,
        hints: [
          "Check all three pillars: (1) free seed access, (2) returning seeds to protect rare varieties, (3) expert monthly workshops.",
          "Reject verbatim copying and any option that invents details like selling seeds or lending garden tools.",
        ],
        explanation:
          "Paraphrasing all three functions crisply ('free rare seeds', 'sustain biodiversity through borrower returns', 'expert gardening advice') achieves full coverage in own words. The tempting verbatim option misses the middle point and copies the passage’s phrasing directly.",
      },
      {
        id: "comprehension-inference-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "nonfiction-language-structure",
        question:
          'A travel essay opens with the narrator mocking gaudy souvenir stalls lining a mountain trail, shifts in the middle upon meeting an elderly carver paying his granddaughter’s tuition from those sales, and ends with the narrator buying a painted keyring without irony.\n\nWhat does this **structural arc** achieve?',
        options: [
          "It confuses the reader by contradicting the narrator’s opening complaint accidentally.",
          "It proves that mountain souvenirs are far higher quality than urban gifts.",
          "It traces a move from smug cynicism to humbled empathy, questioning hasty snobbery.",
          "It uses chronological listing purely to explain how wooden keyrings are painted.",
        ],
        answerIndex: 2,
        hints: [
          "Track the Opening → Middle shift → Closing line: mocking tourist stalls → meeting the carver → buying a keyring sincerely.",
          "Notice how the narrator’s own attitude transforms through encounter.",
        ],
        explanation:
          "Architecting a shift from cynical mockery to an unironic purchase uses structural progression to expose the narrator’s earlier snobbery and invite readers to view local livelihoods with humility. Treating a deliberate tonal reversal as 'accidental contradiction' misses how writers craft self-reflective arcs.",
      },
    ],
  },

  // =========================================================================
  // PAPER M4: Subtext, Bias Fingerprints & Rhetorical Architecture
  // =========================================================================
  {
    id: "comprehension-inference-m4",
    title: "MCQ Paper 4 — Subtext, Bias Fingerprints & Rhetorical Architecture",
    questions: [
      {
        id: "comprehension-inference-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "retrieval-vs-inference",
        question:
          'An exam prompt reads: *"According to paragraph 3, state two reasons the timber bridge closed in 1974."*\n\nWhich reading gear and strategy does this signal verb demand?',
        options: [
          "Deep inference using tentative verbs to speculate about unstated motives",
          "Cross-text synthesis combining outside history knowledge with personal views",
          "Explicit retrieval locating the stated reasons directly inside paragraph 3",
          "Structural evaluation tracking shifts in sentence length across the ending",
        ],
        answerIndex: 2,
        hints: [
          "Focus on the signal phrasing: 'According to paragraph 3, state two reasons...'.",
        ],
        explanation:
          "Signal words like 'according to paragraph 3' and 'state' call for explicit retrieval — verifying facts stated directly on the page. A common student trap is over-thinking a retrieval question by guessing from outside knowledge or reading between the lines unnecessarily.",
      },
      {
        id: "comprehension-inference-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"At first light, the botanist knelt beside the rare mountain orchid as though entering a chapel, barely daring to breathe as dew gathered on its pale petals."*\n\nWhich tone best captures the writer’s attitude?',
        options: [
          "Reverent",
          "Sceptical",
          "Sardonic",
          "Urgent",
        ],
        answerIndex: 0,
        hints: [
          "Notice the sacred simile ('entering a chapel') and physical stillness ('knelt', 'barely daring to breathe').",
        ],
        explanation:
          "Comparing the sighting of a flower to 'entering a chapel' alongside hushed physical restraint ('barely daring to breathe') expresses deep awe and respect — a reverent tone. Confusing quiet stillness with detached neutrality misses the emotional veneration in the religious simile.",
      },
      {
        id: "comprehension-inference-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this extract from a water-conservation leaflet:\n\n*"Every time you leave a tap running while brushing your teeth, we drain reservoirs our whole island relies on."*\n\nHow do the pronouns *you* and *we / our* work together here?',
        options: [
          "They distance the leaflet from readers using formal impersonal reporting.",
          "They create a sarcastic attack mocking island reservoir engineers.",
          "They introduce a humorous anecdote about daily bathroom routines.",
          "They link individual accountability to shared civic responsibility.",
        ],
        answerIndex: 3,
        hints: [
          "Notice how the sentence starts by pointing directly at one reader ('you') before widening to the entire community ('we', 'our').",
        ],
        explanation:
          "Direct address ('you') makes the individual reader personally answerable for wasted water, while inclusive pronouns ('we', 'our') unite everyone in the shared consequence. Treating pronouns as neutral grammar filler overlooks how purposefully persuasive writers shift from individual to collective ownership.",
      },
      {
        id: "comprehension-inference-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "synthesis-summary",
        question:
          'Read two short extracts on disaster drones:\n- **Text A:** *"Aerial drones map hurricane damage in minutes, guiding rescue boats straight to stranded rooftops."*\n- **Text B:** *"While survey drones speed up post-storm mapping, unchecked thermal cameras raise sharp questions about neighbourhood privacy."*\n\nWhich opening sentence best captures this **nuanced overlap**?',
        options: [
          "Text A loves modern technology completely, while Text B thinks drones never help rescuers.",
          "Although both writers recognise drones’ speed in disaster mapping, they diverge over privacy risks.",
          "Both passages agree that rescue boats work faster when thermal cameras are switched off.",
          "Text A talks about hurricanes on rooftops, and Text B talks about neighbourhoods afterwards.",
        ],
        answerIndex: 1,
        hints: [
          "Look for the high-band synthesis connective frame: 'Although both recognise..., they diverge over...'.",
        ],
        explanation:
          "Using 'Although both...' accurately mirrors the nuanced overlap — both texts acknowledge fast storm mapping before diverging on surveillance ethics. Flattening Text B into pure hostility ('thinks drones never help') is a classic synthesis error when a passage uses a concessive opening ('While...').",
      },
      {
        id: "comprehension-inference-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Under the **ICE** inference method, why do examiners reward tentative analytical verbs (*implies, suggests, hints*) rather than absolute claims (*proves 100%, definitely shows*)?',
        options: [
          "Because inferences are reasoned deductions from subtext rather than stated facts.",
          "Because tentative verbs sound longer and automatically boost vocabulary scores.",
          "Because readers can never trust any clue written inside a non-fiction passage.",
          "Because explicit facts in a text are usually inaccurate and need softer phrasing.",
        ],
        answerIndex: 0,
        hints: [
          "Contrast what sits above the waterline (explicit fact) with what sits below it (inferred subtext).",
          "Ask whether subtext can be mathematically 'proven 100%' or logically argued from clues.",
        ],
        explanation:
          "Because inference reconstructs unstated feelings or motives from clues rather than quoting a direct statement, tentative verbs ('implies', 'suggests') show disciplined critical judgement. Writing 'this proves 100%' overstates the evidence and blurs the line between explicit fact and subtext.",
      },
      {
        id: "comprehension-inference-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"When Tariq lifted the regional debate trophy, his elder brother clapped twice from the back row, slipped out before the photographs, and left a crisp ‘Well done’ note on the hall table."*\n\nWhat can a reader best **infer** about the elder brother’s feelings?',
        options: [
          "He was racing to catch a bus because the debate ran past its closing time.",
          "He felt deeply proud and stayed near the back solely to take better photos.",
          "He feels strained warmth or quiet rivalry masked beneath polite formality.",
          "He mistakenly thought Tariq had lost the final round of the tournament.",
        ],
        answerIndex: 2,
        hints: [
          "Combine all four behavioural clues: sitting in the 'back row', clapping only 'twice', slipping out before photographs, and leaving a 'crisp' note.",
          "Notice the gap between minimal polite duty ('Well done') and genuine celebratory warmth.",
        ],
        explanation:
          "Minimal applause ('clapped twice'), physical distance ('back row'), avoiding shared photos, and a coolly formal 'crisp' note point to quiet rivalry or strained affection masked by duty. Inventing a bus timetable fabricates unsupported backstory, while assuming joyful pride contradicts every distant gesture.",
      },
      {
        id: "comprehension-inference-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Compare two headlines about the same coastal project:\n- Headline 1: *"City Unveils Flood-Barrier Plan."*\n- Headline 2: *"City Pushes Costly Flood-Barrier Scheme."*\n\nWhat effect does swapping *plan* for *scheme* (alongside *pushes*) create?',
        options: [
          "It introduces objective technical language favoured by flood engineers.",
          "It adds suspicious, underhand connotations that slant readers against it.",
          "It softens reader anxiety by making the project sound quick and modest.",
          "It shifts the headline into a nostalgic reflection on historic coastal walls.",
        ],
        answerIndex: 1,
        hints: [
          "Apply the Synonym Swap Test: compare the connotations of 'unveils / plan' against 'pushes / scheme'.",
          "Ask whether 'scheme' sounds neutral or faintly secretive and manipulative.",
        ],
        explanation:
          "In loaded diction, replacing neutral 'plan' with 'scheme' — reinforced by 'pushes' and 'costly' — carries conspiratorial, forceful undertones that prejudice readers against the proposal. A common student error is treating near-synonyms like 'plan' and 'scheme' as interchangeable in tone.",
      },
      {
        id: "comprehension-inference-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"The drinks brand supposedly blends ‘ancient alpine roots’ to sharpen exam recall, yet no independent laboratory has been permitted to inspect a single bottle."*\n\nWhich nuanced tone word best fits this extract?',
        options: [
          "Reverent",
          "Nostalgic",
          "Detached",
          "Sceptical",
        ],
        answerIndex: 3,
        hints: [
          "Spot the hedging adverb 'supposedly', the scare quotes, and the missing scientific inspection exposed after 'yet'.",
          "Which attitude actively doubts unverified claims by pointing to gaps in proof?",
        ],
        explanation:
          "Using the hedging adverb 'supposedly', distancing scare quotes, and spotlighting the refusal of independent testing creates a sharp sceptical tone questioning flimsy proof. Calling the tone 'detached' misses how deliberately the writer undercuts the brand’s credibility.",
      },
      {
        id: "comprehension-inference-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'A feature on city noise opens with nine-year-old Daniel pressing cushions over his ears beneath a motorway flyover to finish spelling homework, then immediately quotes an audiologist warning that chronic 70-decibel traffic impairs memory.\n\nWhy does the writer pair these two methods in this exact sequence?',
        options: [
          "To prove that cushions are cheaper than acoustic double-glazed windows",
          "To distract readers from the audiologist’s difficult technical measurements",
          "To stir immediate human empathy before backing it with expert authority",
          "To contrast Daniel’s spelling scores with those of rural primary schools",
        ],
        answerIndex: 2,
        hints: [
          "Recall how an opening anecdote and following expert testimony function as a double act.",
          "Think about how feeling for Daniel first changes how you read the 70-decibel scientific warning.",
        ],
        explanation:
          "Opening with a human anecdote builds emotional closeness first, so when expert testimony and the 70-decibel figure arrive immediately afterwards, the scientific weight reinforces lived human harm. Students who list 'anecdote and expert quote' separately often miss how the sequence amplifies persuasion.",
      },
      {
        id: "comprehension-inference-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this extract from a civic opinion piece:\n\n*"Critics argue that pedestrianising Market Street will inconvenience delivery vans before dawn. Even so, commercial footfall rose 24% in every neighbouring town that restricted daytime cars."*\n\nWhy does the writer include the opening counter-argument?',
        options: [
          "To appear fair-minded and pre-empt objections before dismantling them with data.",
          "To signal uncertainty about whether pedestrianising the street is worthwhile.",
          "To pad out the middle paragraph before introducing a nostalgic personal story.",
          "To persuade delivery drivers to stop supplying shops on Market Street altogether.",
        ],
        answerIndex: 0,
        hints: [
          "Track the two-step structural move: 'Critics argue...' followed swiftly by the pivot 'Even so, commercial footfall rose 24%...'.",
          "Ask how addressing a rival worry affects the audience’s trust in the writer.",
        ],
        explanation:
          "Acknowledging a sensible rival concern ('inconvenience delivery vans') before turning with 'Even so' and a concrete 24% statistic builds credibility and weakens opponents in advance. A frequent trap is assuming a concession means the writer feels unsure about their own thesis.",
      },
      {
        id: "comprehension-inference-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'Read this passage carefully:\n\n*"Neighbourhood composting hubs divert kitchen peelings away from incinerators, turn organic scraps into nutrient-rich soil for school vegetable plots, and cut municipal rubbish-collection runs by a fifth."*\n\nWhich single **own-words** sentence accurately summarises all three points?',
        options: [
          "Composting hubs divert kitchen peelings from incinerators and make soil for school plots.",
          "Local volunteers enjoy growing fresh school vegetables using kitchen leftovers every weekend.",
          "Municipal rubbish trucks now visit neighbourhoods far more frequently to collect peelings.",
          "Local composting centres curb waste burning, produce fertiliser for schools, and trim collection trips.",
        ],
        answerIndex: 3,
        hints: [
          "Verify all three distinct outcomes: (1) less incineration, (2) enriched soil for school gardens, (3) 20% fewer collection runs.",
          "Reject the option that lifts phrases verbatim and drops the third point.",
        ],
        explanation:
          "Compressing all three outcomes cleanly into fresh wording ('curb waste burning', 'produce fertiliser for schools', 'trim collection trips') fulfills own-words summary criteria completely. Students often lose a mark by copying the opening clauses verbatim and omitting the final point.",
      },
      {
        id: "comprehension-inference-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'Read two views on audio media:\n- **Text A:** *"Live community radio lets night-shift nurses and retired shopkeepers phone in and hear familiar local voices during lonely hours."*\n- **Text B:** *"On-demand podcasts deliver crisp studio editing and global experts, yet listening alone through earbuds rarely sparks spontaneous local fellowship."*\n\nWhich shared theme axis best organises a cross-text synthesis?',
        options: [
          "The average battery life of modern earbuds versus kitchen radios",
          "Communal local intimacy versus polished solitary listening",
          "Whether night-shift nurses prefer podcasts over television drama",
          "The advertising fees charged by global studio broadcasters",
        ],
        answerIndex: 1,
        hints: [
          "Look past surface objects ('phone in', 'earbuds') to the abstract contrast linking both passages.",
          "Compare 'familiar local voices during lonely hours' with 'listening alone... rarely sparks spontaneous local fellowship'.",
        ],
        explanation:
          "Pairing communal local belonging in Text A against polished but solitary consumption in Text B creates a conceptual theme axis uniting both extracts. Focusing on literal hardware ('earbuds vs kitchen radios') traps answers at surface-level comparison.",
      },
      {
        id: "comprehension-inference-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"Mrs Okafor checked the departures board for the fourth time in six minutes, her knuckles pale around the handle of her battered satchel."*\n\nWhich analytical sentence best obeys the **micro-quotation** rule for inference?',
        options: [
          "Checking the board a 'fourth time' with 'knuckles pale' suggests mounting anxiety over her departure.",
          "The quote 'Mrs Okafor checked the departures board for the fourth time in six minutes, her knuckles pale around the handle' shows stress.",
          "Mrs Okafor clearly missed an earlier train and is furious with the station announcer for cancelling it.",
          "Because her satchel is described as 'battered', the passage explicitly states she has very little money.",
        ],
        answerIndex: 0,
        hints: [
          "Check which answer weaves crisp 1–4 word quotes seamlessly into its own grammar while explaining the implied emotion.",
          "Reject whole-sentence block quotes and unsupported guesses.",
        ],
        explanation:
          "Weaving two ultra-short clues ('fourth time', 'knuckles pale') smoothly into an analytical clause with 'suggests' targets the exact subtext of tension. Dropping a full-sentence block quote wastes time without zooming into specific word connotations, while inventing a cancelled train drifts into speculation.",
      },
      {
        id: "comprehension-inference-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'A college brochure trumpets that *"96% of Year 11 entrants achieved distinction in Outdoor Leadership"* and quotes three expedition captains, without disclosing that only 25 students chose that optional track or mentioning core exam pass rates.\n\nWhich bias fingerprint is most prominent?',
        options: [
          "Sardonic understatement belittling student leadership awards",
          "Register shift dropping from formal prose into casual slang",
          "Selective omission hiding narrow sample size and wider results",
          "Balanced objective reporting showing both academic and outdoor data",
        ],
        answerIndex: 2,
        hints: [
          "Ask the bias audit question: what crucial context and counter-figures are missing from this glowing percentage?",
          "Look at the gap between '96%' and the hidden fact that only 25 pupils entered.",
        ],
        explanation:
          "Spotlighting a flattering 96% figure while concealing the tiny sample size (25 pupils) and omitting overall academic results is classic selective omission. A common trap is trusting any impressive percentage automatically without asking whose data has been left out.",
      },
      {
        id: "comprehension-inference-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this turning point in a mountaineering memoir:\n\n*"For two hours we traded jokes over tin mugs of sweet tea, admired the sunlit ice ridges curving toward the pass, and settled into the rhythmic crunch of crampons across firm crust.\n\nThen the snow bridge gave way."*\n\nWhat is the precise structural effect of isolating the final sentence as its own paragraph?',
        options: [
          "It keeps the steady rhythmic pace flowing smoothly into the next climb.",
          "It provides extra geographical detail explaining how snow bridges form.",
          "It reassures the reader that the team was fully prepared for crevasses.",
          "It violently snaps the relaxed cadence, jolting readers into abrupt peril.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the expansive, warm opening sentence with the blunt six-word standalone paragraph below it.",
          "Think about how the sudden white space mirrors the ground vanishing underfoot.",
        ],
        explanation:
          "Isolating a crisp six-word sentence directly beneath a long, lulling sentence ruptures the calm pace, making the reader experience the sudden plunge into danger. Describing the paragraph break vaguely as 'keeping the pace smooth' misses the deliberate structural jolt.",
      },
      {
        id: "comprehension-inference-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract from a coastal essay:\n\n*"I remember wooden trawlers gliding past granite piers at dawn. Nowadays, rows of ‘authentic heritage’ burger chains flash neon over the quay. Unless residents speak up before next month’s auction, the last working boatyard will vanish forever."*\n\nHow does the writer’s **tone shift** across these three sentences?',
        options: [
          "From objective neutrality, to reverent praise, to calm historical summary",
          "From wistful nostalgia, to sardonic scorn, to an urgent preservation plea",
          "From bitter urgency, to playful amusement, to detached economic analysis",
          "From sceptical questioning, to nostalgic relief, to enthusiastic approval",
        ],
        answerIndex: 1,
        hints: [
          "Track each sentence’s exact verbal clue: 'I remember... dawn' → 'Nowadays... ‘authentic heritage’ neon' → 'Unless... next month’s auction... vanish forever'.",
          "Notice the three distinct tone gears moving in sequence.",
        ],
        explanation:
          "The extract pivots twice: opening in nostalgic memory ('wooden trawlers... dawn'), turning sardonic via scare quotes ('authentic heritage' burger chains), and closing urgently with a countdown warning ('next month’s auction... vanish forever'). Reading only the opening sentence and calling the entire extract 'nostalgic' is a frequent exam mistake.",
      },
      {
        id: "comprehension-inference-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "nonfiction-language-structure",
        question:
          'An investigative article on delivery couriers opens at 06:00 with one cyclist shivering beneath rain clouds waiting for a two-dollar app alert, unpacks algorithmic pay cuts over eight paragraphs, and ends at 23:00 with another cyclist waiting under the same traffic light for the next alert.\n\nWhat effect does this **cyclical structure** convey?',
        options: [
          "It creates comforting narrative closure showing that conditions steadily improved.",
          "It proves the journalist ran out of fresh interview locations by the evening.",
          "It stresses a bleak, self-repeating cycle of precarious labour with no escape.",
          "It adds light-hearted symmetry celebrating how punctual city couriers remain.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the two possible effects of a cyclical ending in the guide: polished closure OR a stubbornly repeating cycle.",
          "Notice that although the individual cyclist changes, the traffic light and the waiting remain identical at 23:00.",
        ],
        explanation:
          "Echoing the opening scene seventeen hours later with a different rider under the same traffic light uses cyclical structure to evoke an endless, dehumanising grind rather than comforting closure. Students often assume every cyclical ending brings neat resolution, missing when it signals entrapment.",
      },
      {
        id: "comprehension-inference-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "retrieval-vs-inference",
        question:
          'Read this closing line of a restaurant review:\n\n*"The linen tablecloths were pressed to crisp perfection, water glasses were topped up with military punctuality, and the waiters smiled heroically throughout all three courses."*\n\nWhat subtle **inference** does the writer invite about the food?',
        options: [
          "The dishes were deeply underwhelming, hinted by praising everything except the meal.",
          "The food was so extraordinary that the critic felt too stunned to describe its flavours.",
          "The critic arrived after the kitchen closed and only drank tap water at the table.",
          "The waiters spilled soup on the tablecloths and had to iron new linen mid-meal.",
        ],
        answerIndex: 0,
        hints: [
          "Notice what is praised lavishly (tablecloths, water, 'heroically' smiling waiters) and what is glaringly missing in a *restaurant review*.",
          "Why would waiters need to smile 'heroically' while serving three courses?",
        ],
        explanation:
          "Lavishing praise on linen, water, and 'heroically' smiling staff while omitting a single compliment for the food uses strategic silence and dry irony to imply the cooking was dismal. Taking the glowing adjectives at face value as a positive dining review completely misses the unspoken subtext.",
      },
      {
        id: "comprehension-inference-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "synthesis-summary",
        question:
          'Compare two views on electric streetcars:\n- **Text A (1905 newspaper):** *"The electric tramway conquers mud and distance alike, announcing our town’s proud entry into the modern century."*\n- **Text B (2024 urbanist essay):** *"Restoring quiet streetcars is less about futuristic spectacle than repairing neighbourhoods severed by six-lane highways."*\n\nWhich analytical synthesis sentence compares **attitude and framing** most perceptively?',
        options: [
          "Text A talks about muddy streets in 1905, while Text B prefers six-lane highways over modern trams.",
          "Whereas Text A hails trams in triumphalist terms as emblems of progress, Text B frames them reflectively as civic repair.",
          "Both writers believe electric streetcars are outdated relics that fail to compete with private cars.",
          "Text A uses old-fashioned language because it is from 1905, whereas Text B uses simpler modern sentences.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the underlying framing: Text A = conquest and proud futuristic triumph; Text B = quiet healing of damaged neighbourhoods.",
          "Look for an integrated sentence analysing *how* each writer frames the tram, not just surface facts or dates.",
        ],
        explanation:
          "Contrasting Text A’s triumphalist progress framing ('conquers', 'proud entry') against Text B’s reflective language of healing ('repairing neighbourhoods') captures both attitude and historical perspective cleanly. Commenting superficially on 'old-fashioned 1905 words' ignores how each writer values the transport.",
      },
      {
        id: "comprehension-inference-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "synthesis-summary",
        question:
          'Asked for an objective own-words summary of why alpine glaciers are shrinking, a student writes:\n\n*"I personally think tourists are selfish for flying so much; besides, the passage says rising summer highs melt protective snowpacks faster than winter snowfall can replenish them."*\n\nWhich **two** summary rules did the student violate?',
        options: [
          "Using too many comparative connectives and omitting personal anecdotes",
          "Paraphrasing too concisely and leaving out decorative metaphors",
          "Writing in third person and referring to both winter and summer seasons",
          "Inserting personal opinion and lifting a long clause verbatim from the text",
        ],
        answerIndex: 3,
        hints: [
          "Audit the opening ('I personally think tourists are selfish...') against summary objectivity.",
          "Audit the second half ('rising summer highs melt protective snowpacks faster than winter snowfall can replenish them') against the Own-Words Rule.",
        ],
        explanation:
          "Summaries must remain objective and paraphrased cleanly in own words; injecting moral judgement ('I personally think tourists are selfish') and copying a 13-word string verbatim break both core rules. Students often assume quoting a long sentence guarantees accuracy, when in fact it forfeits own-words summary marks.",
      },
    ],
  },

  // =========================================================================
  // PAPER M5: Tone Shifts, Pacing & Summary Precision
  // =========================================================================
  {
    id: "comprehension-inference-m5",
    title: "MCQ Paper 5 — Tone Shifts, Pacing & Summary Precision",
    questions: [
      {
        id: "comprehension-inference-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"Every Saturday since 2011, volunteer archivists have scanned forty fragile glass-plate negatives in the basement vault of the town museum."*\n\nWhich statement is an **explicit fact** directly stated in the text?',
        options: [
          "The volunteer archivists worry that damp air will ruin the vault soon.",
          "Volunteers scan forty fragile glass-plate negatives every Saturday.",
          "The town museum lacks funds to hire paid digital conservation staff.",
          "Visitors rarely descend into the museum’s basement archive rooms.",
        ],
        answerIndex: 1,
        hints: [
          "Point to the exact statement printed on the page without adding unstated motives or financial assumptions.",
        ],
        explanation:
          "The passage directly states that volunteers scan forty fragile glass-plate negatives every Saturday. Claiming the museum lacks funds or that archivists worry about dampness steps beyond explicit retrieval into inference or speculation.",
      },
      {
        id: "comprehension-inference-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"Between 2018 and 2024, municipal bus ridership rose by 11%, while ferry patronage declined by 4%; transport planners attributed both shifts partly to revised timetables."*\n\nWhich tone best describes this extract?',
        options: [
          "Sardonic and mocking",
          "Urgent and alarmed",
          "Nostalgic and wistful",
          "Detached and objective",
        ],
        answerIndex: 3,
        hints: [
          "Look at the neutral reporting verbs ('rose', 'declined', 'attributed') and the balanced presentation of two figures.",
        ],
        explanation:
          "Balanced data, neutral verbs ('rose', 'declined', 'attributed'), and cautious phrasing ('partly') without emotive adjectives define a detached, objective tone. Students often mistake any mention of a 'decline' for an urgent or negative tone even when reported impartially.",
      },
      {
        id: "comprehension-inference-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "nonfiction-language-structure",
        question:
          'Read the opening of a magazine feature on dyslexia:\n\n*"At age ten, Owen could recite entire audiobooks from memory yet froze whenever a teacher asked him to read two lines aloud in assembly."*\n\nWhat technique opens this article and what is its main purpose?',
        options: [
          "A personal anecdote used to humanise the topic and build empathy.",
          "A statistical survey used to prove how many pupils own audiobooks.",
          "A cyclical ending used to wrap up a long historical case study.",
          "A sarcastic joke used to mock traditional school assemblies.",
        ],
        answerIndex: 0,
        hints: [
          "Notice that the article zooms straight onto one named boy’s real-life experience before quoting wider research.",
        ],
        explanation:
          "Starting with a brief true-life story about Owen is a personal anecdote, designed to create immediate emotional closeness so readers care about dyslexia before broader facts appear. Confusing a single human story with statistical proof is a frequent analytical slip.",
      },
      {
        id: "comprehension-inference-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "synthesis-summary",
        question:
          'In the **SIFT** method for summary and synthesis, what does the opening step **S — Spot the focus** instruct you to do?',
        options: [
          "Copy out every vivid metaphor so you do not miss any stylish wording.",
          "Write a separate mini-summary of Text A before reading Text B at all.",
          "Underline the exact angle asked by the prompt and discard irrelevant facts.",
          "Add your own opinion in the opening line to make the summary lively.",
        ],
        answerIndex: 2,
        hints: [
          "Think about why underlining the exact question focus before reading saves time and protects marks.",
        ],
        explanation:
          "Spotting the focus means pinning down the exact angle requested (for example, *obstacles faced*, not *everything in the text*) so irrelevant anecdotes and filler are filtered out immediately. Summarising the whole passage indiscriminately is one of the commonest exam mistakes.",
      },
      {
        id: "comprehension-inference-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"Before signing the sponsorship contract, Maya turned straight to page nine, ran her pen silently under the small print on image rights, and slid the folder back across the desk untouched."*\n\nWhat can a reader best **infer** about Maya?',
        options: [
          "Her pen had run out of ink, forcing her to postpone signing until later.",
          "She wanted the sponsor to print the entire contract in larger handwriting.",
          "She felt intimidated by the sponsor and forgot where the signature line was.",
          "She is shrewd and cautious, spotting an unfair clause she refuses to accept.",
        ],
        answerIndex: 3,
        hints: [
          "Read the sequence of clues together: turning 'straight to page nine', pausing on 'image rights', and sliding the folder back 'untouched'.",
          "What does returning an unsigned contract right after checking fine print imply?",
        ],
        explanation:
          "Heading directly to the fine print on image rights and pushing the folder back unsigned implies sharp alertness and principled caution against an exploitative term. Claiming her pen ran out of ink invents a silly literal excuse that ignores the deliberate small-print clue.",
      },
      {
        id: "comprehension-inference-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"We must congratulate the airport authority on its innovative decision to remove half the seating near Gate 12, generously allowing stranded families to bond on the carpet."*\n\nWhy is calling the writer’s tone *"appreciative"* a serious comprehension error?',
        options: [
          "Because 'appreciative' is too formal a word for a Year 9 reading response.",
          "Because the apparent praise clashes with harsh reality, creating sardonic irony.",
          "Because airport columns are always written in a completely detached register.",
          "Because families genuinely enjoy sitting on terminal carpets during long delays.",
        ],
        answerIndex: 1,
        hints: [
          "Test the literal words ('congratulate', 'innovative', 'generously') against the miserable outcome ('stranded families... on the carpet').",
          "Recall the guide’s rule on reading ironic praise at face value.",
        ],
        explanation:
          "Pairing glowing praise ('congratulate', 'innovative', 'generously') with stranded passengers forced onto the floor creates unmistakable sardonic irony. Treating ironic praise literally as sincere approval is a classic Year 9 misconception that reverses the writer’s entire stance.",
      },
      {
        id: "comprehension-inference-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'A broadsheet feature on rural post offices opens inside Mrs Gallagher’s tiny village counter where elderly residents collect pensions and chat, then widens in Paragraph 2 to national figures showing 1,200 branches closed in ten years.\n\nWhat is the effect of this **Zoom In → Zoom Out** structure?',
        options: [
          "It makes the social lifeline personal first, so national closures feel deeply felt.",
          "It demonstrates that Mrs Gallagher’s village counter earns more than city branches.",
          "It softens the impact of the 1,200 closures by keeping readers amused throughout.",
          "It suggests that individual village anecdotes matter more than national evidence.",
        ],
        answerIndex: 0,
        hints: [
          "Think about why seeing one warm village counter first changes how you absorb '1,200 branches closed'.",
          "Recall how Zoom In → Zoom Out combines emotional empathy with wide-scale proof.",
        ],
        explanation:
          "Zooming in on Mrs Gallagher’s counter builds tangible empathy for the post office as a community lifeline before zooming out to 1,200 closures proves the crisis is systemic rather than isolated. Assuming anecdotes replace evidence misses how the two stages reinforce each other.",
      },
      {
        id: "comprehension-inference-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'A pupil comparing two articles on public gardens writes: *"Text A talks about quiet parks. Text B also talks about parks."*\n\nWhich revision best upgrades this to high-band Year 9 synthesis phrasing?',
        options: [
          "Text A likes sitting in parks, and Text B mentions parks too in paragraph two.",
          "Text A says parks are lovely places; meanwhile, Text B was written in 2024.",
          "Both writers converge on parks as restorative spaces, yet diverge over wildness versus neat lawns.",
          "In Text A there are several flowers described, while Text B includes longer sentences.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the high-band synthesis table: 'Both writers converge on...' paired with a sharp conceptual contrast.",
          "Reject vague statements that only notice both texts share a general topic or publication year.",
        ],
        explanation:
          "Using 'Both writers converge on... yet diverge over...' merges shared value (restorative space) and exact disagreement (wildness vs neat lawns) inside one tight conceptual sentence. Stating merely that both texts 'mention parks' scores minimal marks because it avoids genuine analytical comparison.",
      },
      {
        id: "comprehension-inference-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"During the end-of-season toast, Coach Patel thanked every substitute by name and lingered longest over the reserve goalkeeper who had played twelve minutes all year."*\n\nWhy does *"Coach Patel thanked the substitutes and spent the longest praising the reserve goalkeeper"* earn low marks on an **inference** question?',
        options: [
          "Because it misquotes the number of minutes the reserve goalkeeper played.",
          "Because it merely paraphrases literal actions without explaining their implied meaning.",
          "Because it uses informal slang instead of elevated analytical vocabulary.",
          "Because it invents a dramatic argument between Coach Patel and the captain.",
        ],
        answerIndex: 1,
        hints: [
          "Compare what the student wrote against the exact literal events on the page.",
          "What unspoken quality of Coach Patel’s character (empathy, fairness, valuing unseen commitment) did the student forget to deduce?",
        ],
        explanation:
          "Restating that Coach Patel thanked substitutes and praised the reserve goalkeeper stays strictly above the waterline as literal paraphrase; high-band inference must deduce his inclusive, empathetic leadership that values quiet loyalty over stardom. Repeating surface plot is one of the commonest inference traps.",
      },
      {
        id: "comprehension-inference-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"Admittedly, the sleek new flyover shaves eleven minutes off the morning commute. Yet standing beneath its concrete pillars where reedbeds once hummed with dragonflies, one wonders whether speed was worth the silence."*\n\nWhich pivot word triggers the **tone shift**, and how does the voice change?',
        options: [
          "The pivot 'Admittedly' shifts the tone from bitter anger to joyful pride.",
          "The pivot 'once' shifts the tone from scientific objectivity to sardonic humour.",
          "The pivot 'whether' shifts the tone from urgent panic to bored indifference.",
          "The pivot 'Yet' shifts the tone from measured concession to wistful regret.",
        ],
        answerIndex: 3,
        hints: [
          "Look at the two contrasting halves: 'Admittedly... shaves eleven minutes' versus 'Yet... where reedbeds once hummed'.",
          "Notice the poignant final contrast between 'speed' and the haunting loss of 'silence' (ironically, lifelessness after dragonflies hummed).",
        ],
        explanation:
          "After opening with a fair-minded concession ('Admittedly'), the pivot 'Yet' shifts into wistful, nostalgic regret, mourning vanished wildlife ('reedbeds once hummed with dragonflies') beneath cold concrete. Missing mid-paragraph pivots like 'Yet' leads readers to misclassify the whole extract as supportive.",
      },
      {
        id: "comprehension-inference-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this extract from a piece of travel writing:\n\n*"Steam curled off copper kettles, roasted cardamom drifted through timber shutters, and brass weights chimed softly against marble scales."*\n\nHow do these sensory details reveal the writer’s attitude to the spice market?',
        options: [
          "Harsh industrial noises portray the market as stressful and exhausting.",
          "Clinical measurements create a detached, scientific record of spice prices.",
          "Rich visual, olfactory, and gentle auditory imagery conveys affectionate admiration.",
          "Exaggerated comic descriptions mock tourists for visiting traditional stalls.",
        ],
        answerIndex: 2,
        hints: [
          "Examine the connotations of 'curled', 'roasted cardamom', 'chimed softly', and 'copper/brass/marble'.",
          "Notice how sight, smell, and gentle sound combine to paint the atmosphere.",
        ],
        explanation:
          "Layering warm visual ('steam curled'), olfactory ('roasted cardamom'), and musical auditory imagery ('chimed softly') immerses the reader in artisanal beauty, signalling deep warmth and admiration. Listing 'imagery' without unpacking its gentle connotations leaves the writer’s attitude unexplained.",
      },
      {
        id: "comprehension-inference-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'A question asks: *"Summarise only the **physical health risks** of ultra-processed snacks mentioned in the article."* The text notes bright neon wrappers, high sodium elevating blood pressure, eye-level supermarket shelves, added sugars disrupting sleep, and celebrity ads.\n\nWhich details should you include?',
        options: [
          "Elevated blood pressure from excess sodium and sleep disruption from added sugar",
          "Bright neon wrappers, eye-level supermarket shelves, and celebrity advertisements",
          "High sodium, bright neon wrappers, and how much supermarkets spend on displays",
          "Every detail in the article to ensure complete coverage of marketing and diet",
        ],
        answerIndex: 0,
        hints: [
          "Check the exact filter in the prompt: **physical health risks**, NOT advertising tricks.",
          "Separate bodily effects from commercial marketing tactics.",
        ],
        explanation:
          "Strict adherence to the prompt’s focus retains only bodily harms (raised blood pressure and disrupted sleep) while stripping out marketing features like neon wrappers and shelf placement. Including catchy advertising examples drifts off-scope and penalises summary precision.",
      },
      {
        id: "comprehension-inference-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'An opinion column uses *"we parents"*, probing questions (*"How many more midnight pings will we tolerate?"*), and a firm deadline (*"before next term’s handbook locks"*).\n\nUnder a **TAP-B** audit, who is the primary audience and what is the writer’s purpose?',
        options: [
          "Smartphone engineers, entertained by playful nostalgia about old landlines",
          "Parents of school-age pupils, urged to press schools for stricter phone rules",
          "Local historians, informed objectively about how school handbooks evolved",
          "Primary-school children, warned against buying expensive alarm clocks",
        ],
        answerIndex: 1,
        hints: [
          "Check the explicit audience clue ('we parents') and the urgent action clue ('before next term’s handbook locks').",
          "Apply TAP-B: Tone (urgent), Audience (who?), Purpose (inform, persuade, critique, or entertain?).",
        ],
        explanation:
          "The inclusive label 'we parents' pins down the target audience directly, while rhetorical urgency tied to 'next term’s handbook' signals a persuasive purpose demanding policy action. Calling the purpose merely 'to inform' misses the clear urgent call to mobilise.",
      },
      {
        id: "comprehension-inference-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this extract from a coastal-defence speech:\n\n*"Stand on the pier at high tide next winter and watch salt water lap the bakery doorway. How much higher must the sea climb before we admit seawalls alone cannot save us?"*\n\nHow do the opening imperative and closing rhetorical question reinforce each other?',
        options: [
          "They offer calm tourist directions followed by an exam geography question.",
          "They praise local bakers while asking listeners to donate bricks for higher walls.",
          "They shift attention away from local streets toward distant ocean science.",
          "They force listeners to picture imminent local peril, then dismantle complacency.",
        ],
        answerIndex: 3,
        hints: [
          "Look at what 'Stand... and watch salt water lap the bakery doorway' makes the audience imagine right in front of them.",
          "Then ask how the follow-up rhetorical question ('How much higher must the sea climb...') builds on that concrete image.",
        ],
        explanation:
          "The imperative commands listeners to visualise rising tidewater touching a familiar local landmark ('the bakery doorway'), preparing the rhetorical question to challenge inaction and prove seawalls alone are insufficient. Explaining only one sentence misses how the concrete visual fuels the rhetorical challenge.",
      },
      {
        id: "comprehension-inference-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"Before dress rehearsal, the theatre director crossed out three pages of solo curtain calls, widened the spotlight to include the stagehands, and wrote ‘NO ENCORE’ across the prompt book."*\n\nWhat can a reader best **infer** about the director’s artistic priorities?',
        options: [
          "She values humble ensemble teamwork and restraint over individual stardom.",
          "She believes the lead actor forgot lines and intends to cancel opening night.",
          "She is hurrying to end the performance early so the theatre saves electricity.",
          "She dislikes applause completely and hopes the audience leaves in silence.",
        ],
        answerIndex: 0,
        hints: [
          "Connect all three deliberate edits: cutting solo bows, widening the spotlight onto stagehands, and refusing manufactured encores.",
          "Ask what shared principle unites sharing the light and trimming ego-driven bows.",
        ],
        explanation:
          "Cutting solo bows while illuminating the usually invisible stagehands and forbidding encores implies deep commitment to collective humility and disciplined craft over flashy celebrity. Guessing she wants to save electricity invents an unsupported motive that ignores the spotlight on stagehands.",
      },
      {
        id: "comprehension-inference-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "attitude-tone-bias",
        question:
          'Compare two news openings covering the same enforcement campaign:\n- Lead A: *"Traffic officers fined 40 motorists for parking across cycle lanes."*\n- Lead B: *"Forty frustrated drivers were hit with steep penalties in a council crackdown."*\n\nHow does Lead B introduce **subtle bias**?',
        options: [
          "It quotes official bicycle-safety statistics to prove cycle lanes work well.",
          "It uses a nostalgic tone recalling quieter streets before modern traffic lights.",
          "It casts drivers as sympathetic passive victims using loaded diction ('hit', 'crackdown').",
          "It removes every human actor completely to preserve strict journalistic objectivity.",
        ],
        answerIndex: 2,
        hints: [
          "Notice two sneaky shifts in Lead B: first, the illegal parking across cycle lanes disappears; second, drivers become passive targets ('were hit') under a 'crackdown'.",
          "Test 'hit / steep penalties / crackdown' with the Synonym Swap Test.",
        ],
        explanation:
          "Lead B omits the reason for the fines (blocking cycle lanes), adds the sympathetic adjective 'frustrated', and pairs passive phrasing ('were hit') with aggressive loaded diction ('crackdown') to cast lawbreakers as victims. Readers often miss bias when it hides inside grammar and omitted causes rather than explicit insults.",
      },
      {
        id: "comprehension-inference-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this sentence from a cultural commentary:\n\n*"The gallery spent four million pounds constructing a gleaming glass atrium — where visitors may now purchase plastic keyrings while queuing beside galleries whose leaking roofs remain sealed off."*\n\nHow does the clause introduced by the **dash** reshape the opening statement?',
        options: [
          "It punctures the grand investment figure by exposing comically misplaced priorities.",
          "It provides helpful extra context proving the atrium attracts record art donors.",
          "It softens the sentence’s rhythm to create respectful awe toward modern glasswork.",
          "It shifts cleanly into an objective budget breakdown of museum gift-shop profits.",
        ],
        answerIndex: 0,
        hints: [
          "Compare what comes before the dash ('four million pounds... gleaming glass atrium') against what comes after ('plastic keyrings... leaking roofs remain sealed off').",
          "Think about how a dash acts as a sharp structural hinge for ironic anticlimax.",
        ],
        explanation:
          "Using the dash as a dramatic structural pivot undercuts the impressive four-million-pound vanity foyer with trivial 'plastic keyrings' and neglected 'leaking roofs', exposing misplaced institutional priorities. Reading the dash merely as 'adding extra information' misses its biting sardonic reversal.",
      },
      {
        id: "comprehension-inference-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "retrieval-vs-inference",
        question:
          'Read this extract from an Antarctic field log:\n\n*"On Day 19 the paraffin stove refused to light, the compass needle froze solid, and our last biscuit tin split across the sledge; altogether, Tuesday proved mildly inconvenient."*\n\nWhat can we infer about the writer’s voice and state of mind?',
        options: [
          "He is genuinely unbothered because rescue helicopters were parked nearby.",
          "He fails to realise that broken stoves and frozen compasses pose any danger.",
          "He feels bitter resentment toward his team and blames them for packing poorly.",
          "He uses dry understatement and stoic humour to maintain calm amid real peril.",
        ],
        answerIndex: 3,
        hints: [
          "Contrast the life-threatening tricolon (no heat, no navigation, lost food) against the comically tiny verdict 'mildly inconvenient'.",
          "Why might a polar explorer describe severe danger in coolly understated language?",
        ],
        explanation:
          "Labelling a cascade of genuine survival crises as 'mildly inconvenient' exemplifies dry understatement, implying stoic composure and dark humour used to steady morale under extreme stress. Reading 'mildly inconvenient' literally as ignorance of danger misses the deliberate comic tension.",
      },
      {
        id: "comprehension-inference-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "synthesis-summary",
        question:
          'Compare two views on space exploration:\n- **Text A (1968 editorial):** *"Reaching lunar dust proves human curiosity will never surrender to gravity or timid accountants."*\n- **Text B (2025 commentary):** *"Billionaire rocket launches incinerate fortunes in fuel while coastal towns beg for basic flood pumps."*\n\nWhich synthesis statement goes beyond surface facts to compare **tone and perspective**?',
        options: [
          "Text A discusses landing on the moon in 1968, whereas Text B mentions coastal floods in 2025.",
          "Both writers agree that space travel requires careful accounting and plenty of rocket fuel.",
          "Whereas Text A adopts a passionate, aspirational tone celebrating bold destiny, Text B uses indignant contrast to condemn misplaced wealth.",
          "Text A feels positive about spaceflight, while Text B has a negative attitude toward modern rockets.",
        ],
        answerIndex: 2,
        hints: [
          "Avoid vague labels like 'positive/negative' and surface-only date comparisons.",
          "Pinpoint the exact tone of each piece ('passionate/aspirational' vs 'indignant/critical') and the conceptual contrast in how spending is viewed.",
        ],
        explanation:
          "Pairing Text A’s aspirational, heroic register ('never surrender to gravity') against Text B’s indignant moral juxtaposition ('incinerate fortunes' vs 'beg for basic flood pumps') synthesises both attitude and perspective at Year 9 top-band level. Settling for 'positive vs negative' caps marks immediately.",
      },
      {
        id: "comprehension-inference-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "synthesis-summary",
        question:
          'A student synthesising two sea-voyage memoirs wants to embed brief evidence without breaking the **3-Word Quote Limit**.\n\nWhich sentence applies this synthesis standard most effectively?',
        options: [
          "Text A says 'the midnight ocean lay wrapped in velvet stillness beneath a canopy of motionless stars', while Text B says 'relentless hammering waves shook every rib of the creaking hull'.",
          "Whereas Text A reveres the ocean’s 'velvet stillness', Text B dreads its 'relentless hammering', contrasting meditative serenity with physical peril.",
          "Text A uses nice ocean imagery and Text B also talks about sailing across stormy water at night.",
          "Both authors sail boats in the dark, proving that night voyages are either peaceful or very dangerous.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the 3-Word Quote Limit from the guide: keep quotations in synthesis ultra-short (1–3 words) so your own analytical voice leads.",
          "Check which option integrates both texts smoothly with crisp micro-quotes and precise abstract nouns.",
        ],
        explanation:
          "Weaving two crisp two-word micro-quotes ('velvet stillness' and 'relentless hammering') inside an integrated 'Whereas' contrast lets the student’s own conceptual vocabulary lead cleanly. Pasting full-sentence quotes turns synthesis into sluggish copying and obscures the comparison.",
      },
    ],
  },

  // =========================================================================
  // PAPER M6: Comparative Synthesis, Perspective & Critical Reading
  // =========================================================================
  {
    id: "comprehension-inference-m6",
    title: "MCQ Paper 6 — Comparative Synthesis, Perspective & Critical Reading",
    questions: [
      {
        id: "comprehension-inference-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"The botanical conservatory closes at 17:30 on weekdays so horticulturalists can mist the tropical ferns without visitors slipping on wet tiles."*\n\nWhich exam question tests **explicit retrieval** rather than inference?',
        options: [
          "What does the misting routine suggest about the staff’s dedication?",
          "Why might evening visitors feel disappointed by the weekday timetable?",
          "How does the writer imply that tropical ferns require gentle care?",
          "According to the passage, why does the conservatory close at 17:30?",
        ],
        answerIndex: 3,
        hints: [
          "Look for the retrieval signal phrasing ('According to the passage...') asking for a reason directly stated on the page.",
        ],
        explanation:
          "Asking 'According to the passage, why does the conservatory close at 17:30?' targets an explicitly stated reason (misting ferns safely without visitors slipping). Questions using 'suggest', 'might feel', or 'imply' shift gears into inference below the waterline.",
      },
      {
        id: "comprehension-inference-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "attitude-tone-bias",
        question:
          'A student writes in an essay: *"The writer’s tone toward the crumbling footbridge is very negative."*\n\nWhich Year 9 revision best replaces the vague label *"very negative"*?',
        options: [
          "The writer’s tone toward the footbridge is somewhat unhappy and rather bad.",
          "The writer adopts an urgent tone warning of danger, or a sardonic tone mocking delay.",
          "The writer uses strong words throughout the article to show a negative mood.",
          "The writer dislikes the footbridge intensely and writes crossly in every line.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the Year 9 Tone Toolkit: swap generic adjectives ('negative', 'bad', 'cross') for precise analytical tone terms.",
        ],
        explanation:
          "Replacing vague labels like 'negative' with exact attitude words such as 'urgent' (alarmed, pressing for action) or 'sardonic' (grimly mocking inaction) immediately lifts tone analysis into higher bands. Simply substituting another vague word like 'unhappy' or 'bad' repeats the same trap.",
      },
      {
        id: "comprehension-inference-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "nonfiction-language-structure",
        question:
          'In the **WHAT–HOW–WHY** strategy for analysing non-fiction craft, what does the **WHY** step require you to explain?',
        options: [
          "Why the author chose to become a newspaper journalist instead of a novelist",
          "Why the passage contains several paragraphs and standard punctuation marks",
          "Why the writer’s chosen method creates a specific effect on the target reader",
          "Why the reader agrees or disagrees personally with the writer’s viewpoint",
        ],
        answerIndex: 2,
        hints: [
          "Connect the three steps: WHAT (idea/effect), HOW (language or structural method), WHY (impact on the reader’s thinking or emotion).",
        ],
        explanation:
          "The WHY stage links a specific language or structural technique directly to the emotional, cognitive, or persuasive shift it triggers in the reader. Drifting into personal agreement or biographical guesses about the author misses the analytical purpose of WHAT–HOW–WHY.",
      },
      {
        id: "comprehension-inference-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "synthesis-summary",
        question:
          'Before writing a cross-text synthesis comparing two articles, why is the **Two-Column Axis Plan** so effective?',
        options: [
          "It pairs both texts row by row under shared themes to ensure integrated comparison.",
          "It lets you copy out long quotations neatly from Text A before starting Text B.",
          "It guarantees you write two completely separate summaries without overlapping.",
          "It removes the need to paraphrase ideas into your own academic vocabulary.",
        ],
        answerIndex: 0,
        hints: [
          "Visualise a table with shared theme rows (e.g. Attitude, Cost, Safety) and Text A / Text B side by side.",
        ],
        explanation:
          "Mapping Text A and Text B side by side along shared thematic rows makes weaving both texts inside every paragraph automatic, eliminating disconnected 'Text A says... Text B says...' blocks. Planning each text in isolation encourages the exact block-summary mistake examiners penalise.",
      },
      {
        id: "comprehension-inference-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"Whenever Uncle Harish began his story about the 1978 monsoon, two cousins quietly mouthed the punchline beneath the table while Grandmother topped up his teacup and smiled encouragement."*\n\nWhat can a reader best **infer** about the family dynamics?',
        options: [
          "Grandmother cannot remember the 1978 monsoon and is hearing the tale anew.",
          "The cousins find the repeated tale mildly tiresome, while Grandmother protects his pride.",
          "Uncle Harish is angry with his cousins and refuses to share tea with them.",
          "The cousins admire Uncle Harish’s memory and are memorising his exact speech.",
        ],
        answerIndex: 1,
        hints: [
          "Contrast the cousins secretly mouthing the punchline 'beneath the table' against Grandmother refilling his cup with 'encouragement'.",
          "Notice the word 'Whenever' — this story has clearly been told many times before.",
        ],
        explanation:
          "The word 'Whenever' and the cousins silently mouthing the punchline imply affectionate weariness at a well-worn anecdote, whereas Grandmother’s steady tea-pouring and encouraging smile suggest tender patience that preserves his dignity. Assuming Grandmother has never heard the story contradicts 'Whenever'.",
      },
      {
        id: "comprehension-inference-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"The carrier advertised a ‘hassle-free digital refund portal’ that required six separate PDF uploads and timed out after ninety seconds."*\n\nWhat attitude do the **scare quotes** around *‘hassle-free digital refund portal’* signal?',
        options: [
          "Warm admiration for the carrier’s speedy and convenient online technology",
          "Neutral verification that the exact phrase appeared in a helpful user guide",
          "Nostalgic longing for older paper ticket counters from thirty years ago",
          "Ironic disbelief exposing how the smooth slogan clashes with a broken process",
        ],
        answerIndex: 3,
        hints: [
          "Juxtapose the quoted claim ('hassle-free') against the exasperating reality ('six separate PDF uploads... timed out after ninety seconds').",
          "Recall how scare quotes distance a writer from an opponent’s label.",
        ],
        explanation:
          "Wrapping 'hassle-free digital refund portal' in scare quotes signals mocking disbelief, highlighting the ironic gulf between slick corporate branding and a ninety-second timeout ordeal. Treating scare quotes merely as neutral citation ignores their sharp critical sting.",
      },
      {
        id: "comprehension-inference-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this extract from a heritage column:\n\n*"A century ago, seventy clockmakers apprenticed along Clerkenwell Lane; today, three luxury watch boutiques sell timepieces assembled two thousand miles away behind velvet ropes."*\n\nWhat does this **juxtaposition of eras** sharpen?',
        options: [
          "Pride that local clockmakers now earn higher profits exporting velvet ropes",
          "Objective agreement that imported luxury watches keep far more accurate time",
          "Loss of living local craftsmanship replaced by exclusive, detached luxury retail",
          "Humorous amazement that seventy apprentices managed to fit along one narrow lane",
        ],
        answerIndex: 2,
        hints: [
          "Contrast the two halves across the semicolon: 'seventy clockmakers apprenticed' versus 'assembled two thousand miles away behind velvet ropes'.",
          "Look at what 'velvet ropes' connotes about exclusion compared with local apprenticeships.",
        ],
        explanation:
          "Setting seventy local apprentices directly beside distant overseas assembly and exclusionary 'velvet ropes' uses sharp temporal juxtaposition to mourn how living artisan heritage has been hollowed out by elite branding. Focusing only on literal numbers misses the cultural critique.",
      },
      {
        id: "comprehension-inference-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'Compare two short extracts on childhood play:\n- **Text A:** *"Unstructured outdoor play teaches nine-year-olds to invent rules and settle squabbles without adult referees."*\n- **Text B:** *"Autonomous playground activity cultivates peer diplomacy and independent conflict resolution."*\n\nWhat relationship connects Text A and Text B?',
        options: [
          "Strong agreement expressed through everyday concrete prose versus academic register.",
          "Direct contradiction over whether adults should supervise outdoor school playgrounds.",
          "Qualified disagreement where Text B rejects Text A’s view of nine-year-olds’ rules.",
          "Unrelated topics because Text A discusses games while Text B discusses politics.",
        ],
        answerIndex: 0,
        hints: [
          "Translate Text B’s abstract vocabulary ('peer diplomacy', 'independent conflict resolution') alongside Text A’s concrete phrasing ('settle squabbles without adult referees').",
          "Do their underlying claims agree or clash?",
        ],
        explanation:
          "Despite differing in register — Text A using lively everyday imagery ('settle squabbles') and Text B using abstract academic nouns ('peer diplomacy') — both advance the exact same core claim. A frequent trap is mistaking a shift in vocabulary level for a disagreement in ideas.",
      },
      {
        id: "comprehension-inference-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"After the final buzzer sounded, Sofia shook every opponent’s hand firmly, then sat alone on the team bench staring at her untied laces long after the arena lights dimmed."*\n\nWhich claim stays disciplined on the **leash of the text** without inventing backstory?',
        options: [
          "Sofia broke her shoelace during the match and is furious with her kit supplier.",
          "Sofia is planning to retire from basketball because her teammates disappointed her.",
          "Sofia is waiting for her uncle’s car outside because her phone battery died.",
          "Lingering alone in the dimming arena suggests quiet exhaustion or private reflection.",
        ],
        answerIndex: 3,
        hints: [
          "Apply the Invention vs Inference test: reject any answer that adds unmentioned characters, broken equipment, or future retirement plans.",
          "Read the exact clues: polite sportsmanship ('shook... firmly') followed by solitary stillness ('sat alone... long after the arena lights dimmed').",
        ],
        explanation:
          "Linking Sofia’s solitary lingering after firm sportsmanship to quiet exhaustion or private reflection stays strictly anchored to textual clues. Fabricating an uncle’s car, a dead phone, or plans to retire commits the classic error of confusing plot invention with inference.",
      },
      {
        id: "comprehension-inference-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Two articles examine hospital waiting times:\n- **Text A** is written by a night-shift paramedic describing patients shivering inside queued ambulances.\n- **Text B** is written by a health economist reviewing national bed-occupancy charts.\n\nHow do their **perspectives** shape what each text foregrounds?',
        options: [
          "Text A avoids all emotional detail, whereas Text B focuses solely on individual patients.",
          "Text A’s eyewitness vantage spotlights human strain, whereas Text B’s analyst vantage maps system trends.",
          "Text A displays unfair propaganda, whereas Text B proves night-shift ambulances rarely queue.",
          "Both writers share an identical vantage point because both refer to public hospitals.",
        ],
        answerIndex: 1,
        hints: [
          "Compare *where* each writer stands: frontline insider eyewitness versus detached macro-level analyst.",
          "Ask how a writer’s vantage point naturally shapes their selection of evidence.",
        ],
        explanation:
          "Perspective — where a writer stands — directs their lens: the paramedic’s frontline eyewitness viewpoint emphasises visceral human distress, whereas the economist’s external viewpoint focuses on systemic patterns and occupancy data. Assuming an eyewitness account is automatically 'unfair propaganda' confuses lived perspective with manipulative bias.",
      },
      {
        id: "comprehension-inference-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this extract from a food-waste report:\n\n*"Every week, the city discards 450 tonnes of edible bakery surplus — enough loaves to fill twenty double-decker buses parked bumper to bumper."*\n\nWhy does the writer add the bus comparison right after *"450 tonnes"*?',
        options: [
          "It translates an abstract tonnage figure into vivid everyday scale readers can picture.",
          "It shifts the report’s main topic away from bakery waste toward public bus routes.",
          "It proves that municipal buses are currently used to deliver surplus bread loaves.",
          "It softens reader shock by turning food waste into a lighthearted transport riddle.",
        ],
        answerIndex: 0,
        hints: [
          "Ask yourself: can most readers instantly visualise what '450 tonnes' looks like compared with 'twenty double-decker buses'?",
          "Look at how the dash pivots from abstract data into concrete visual imagery.",
        ],
        explanation:
          "Large statistics like '450 tonnes' easily blur into abstract numbers; pivoting across the dash to 'twenty double-decker buses' makes the colossal waste immediately visual and shocking. Treating the image literally — as if buses carry bread — misreads a deliberate rhetorical scale comparison.",
      },
      {
        id: "comprehension-inference-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'Read this passage carefully:\n\n*"As my grandmother always joked, sleep is free medicine! In clinical trials across twelve schools, delaying opening bells by forty-five minutes reduced morning lateness, lifted maths focus, and steadied teen moods — though bus contractors initially grumbled about timetable tweaks."*\n\nWhich **own-words** summary strips decorative fluff while capturing all core findings?',
        options: [
          "Grandmothers wisely remind pupils that free sleep medicine prevents bus drivers from grumbling.",
          "Clinical trials across twelve schools delayed bells by forty-five minutes and reduced lateness.",
          "Later school starts improved punctuality, numeracy concentration, and teen emotional balance despite transport resistance.",
          "Schools that cancelled early buses saw higher maths scores because students stopped joking in class.",
        ],
        answerIndex: 2,
        hints: [
          "Strip the decorative opening remark ('As my grandmother always joked...') and isolate the three gains plus the single caveat.",
          "Check which option paraphrases every core point cleanly without copying phrasing verbatim.",
        ],
        explanation:
          "Cutting the grandmother anecdote while paraphrasing punctuality, maths concentration, mood stability, and initial transport resistance captures every essential idea concisely in own words. Including the opening joke wastes summary space on decorative fluff, while copying verbatim drops the maths, mood and transport points.",
      },
      {
        id: "comprehension-inference-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        question:
          'Read the extract:\n\n*"With groundwater aquifers dropping two metres every dry season, debating ornamental fountains next spring is reckless indulgence — towns must retrofit greywater pipes before the dry months return."*\n\nWhy is *"urgent"* a sharper tone label here than *"sceptical"*?',
        options: [
          "Because 'sceptical' can only ever be applied to humorous travel memoirs.",
          "Because the writer expresses nostalgic fondness for historic stone fountains.",
          "Because the extract reports neutral water statistics without taking a side.",
          "Because crisis depletion data and a forceful modal verb ('must retrofit') demand immediate action.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the definitions in the Tone Toolkit: sceptical = questioning weak proof; urgent = alarmed, pressing for swift action.",
          "Spot the countdown timeframe ('before the dry months return') and strong modal directive ('must retrofit').",
        ],
        explanation:
          "Rather than probing dubious evidence with hedging words (sceptical), the writer deploys crisis depletion figures, a tight seasonal deadline, and the pressing directive 'must retrofit' — textbook markers of an urgent tone. Mixing up critical tone words weakens precision even when the general stance is right.",
      },
      {
        id: "comprehension-inference-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this paragraph from a profile of a young chess champion:\n\n*"For eleven gruelling rounds she outcalculated grandmasters twice her age, sacrificed her queen on move twenty-nine, and cornered the defending champion’s king with four seconds left on her clock. Checkmate."*\n\nWhat is the structural effect of ending with the single-word minor sentence *"Checkmate."*?',
        options: [
          "It snaps the breathless momentum into crisp finality, mirroring decisive triumph.",
          "It shows the journalist forgot to complete the grammar of the final clause.",
          "It slows the story down into a dull, hesitant ending that softens excitement.",
          "It introduces a sarcastic twist implying the young champion lost on time.",
        ],
        answerIndex: 0,
        hints: [
          "Contrast the long, multi-clause build-up sentence with the sharp one-word minor sentence at the end.",
          "Think about how a sudden one-word stop echoes slamming down the winning piece on a chessboard.",
        ],
        explanation:
          "Following a sweeping, breathless sentence with the stark one-word minor sentence 'Checkmate.' halts the pace abruptly, enacting the crisp finality of victory on the board. Dismissing a deliberate minor sentence as 'incomplete grammar' misses purposeful structural pacing.",
      },
      {
        id: "comprehension-inference-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "synthesis-summary",
        question:
          'Read two perspectives on parcel deliveries:\n- **Text A (veteran postman):** *"Noticing which elderly resident’s curtains stay drawn at ten o’clock turns a postal round into a daily neighbourhood lifeline."*\n- **Text B (logistics director):** *"Automated street lockers slash doorstep drop-off minutes and eliminate costly repeat van journeys."*\n\nWhich shared thematic axis best organises a synthesis comparing both writers?',
        options: [
          "Different colours of curtains versus the steel locks on modern parcel boxes",
          "Quiet civic human care versus streamlined automated logistical efficiency",
          "Whether postal workers prefer morning shifts or late-afternoon van routes",
          "The average cost of posting a heavy parcel across rural districts today",
        ],
        answerIndex: 1,
        hints: [
          "Abstract each writer’s core value: Text A = informal human welfare check; Text B = speed and cost-cutting automation.",
          "Pick the conceptual axis connecting both extracts rather than literal objects.",
        ],
        explanation:
          "Framing the synthesis around civic human care in Text A versus automated efficiency in Text B elevates comparison from concrete props ('curtains vs lockers') to sharp thematic concepts. Comparing surface objects alone keeps synthesis trapped in lower mark bands.",
      },
      {
        id: "comprehension-inference-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"When the sealed inheritance envelope was placed before him, Julian slid it unopened across the mahogany table toward his younger sister and rose quietly to fetch his coat."*\n\nWhy could two students **both** earn top marks — one inferring generous selflessness, another inferring proud refusal to stay indebted to his family?',
        options: [
          "Because examiners accept any personal opinion in inference questions regardless of text.",
          "Because the passage explicitly declares Julian felt both selfless and resentful.",
          "Because both claims stay grounded in exact clues ('unopened', leaving) without contradicting facts.",
          "Because strong inferences should always invent two competing backstories for safety.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the guide’s Think Deeper question: what separates two *valid* competing inferences from a *wrong* one?",
          "Check whether either student contradicts an explicit detail or invents outside plot.",
        ],
        explanation:
          "Subtle textual clues ('slid it unopened', 'rose quietly') legitimately sustain more than one nuanced reading when each is anchored to micro-quotations with tentative verbs and passes the Contradiction Test. Thinking 'any guess counts' is dangerous — only evidence-bound deductions earn credit.",
      },
      {
        id: "comprehension-inference-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "attitude-tone-bias",
        question:
          'An article favouring a ban on petrol leaf-blowers interviews a concert violinist describing ruined rehearsals and a paediatrician citing exhaust toxins, then grants one closing phrase to *"a few landscaping firms grumbling about battery prices"*.\n\nWhich **two** bias mechanisms work together here?',
        options: [
          "Objective witness balance paired with reverent imagery for outdoor trades",
          "Imbalanced witness authority paired with belittling loaded diction ('grumbling')",
          "Cyclical narrative framing paired with detached statistical neutrality",
          "Nostalgic childhood memory paired with generous counter-argument space",
        ],
        answerIndex: 1,
        hints: [
          "Compare the status and space given to the two sides: specialist experts (violinist, paediatrician) vs unnamed 'a few firms'.",
          "Apply the Synonym Swap Test to the verb 'grumbling' (vs neutral 'noting' or 'raising concerns').",
        ],
        explanation:
          "Stacking respected specialist voices against a tiny dismissive phrase using the belittling verb 'grumbling' combines imbalanced witness framing with loaded diction to steer reader sympathy. Spotting the token mention of landscapers and calling the article 'balanced' falls straight into the bias trap.",
      },
      {
        id: "comprehension-inference-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "nonfiction-language-structure",
        question:
          'Read this closing passage of a civic speech:\n\n*"A public library never asks for your postcode before opening its door. It never checks your bank balance before lending you a world. Cut its hours today, and we shrink our city’s imagination tomorrow."*\n\nHow do structural **parallelism** and **antithesis** combine to sharpen the ending?',
        options: [
          "Negative parallel lines cast libraries as unconditional, making the closing contrast indict cuts as self-harm.",
          "Repetitive negative clauses suggest libraries are poorly organised and need stricter entry rules.",
          "Parallel sentences slow the rhythm into neutral reporting before ending on a lighthearted metaphor.",
          "The temporal contrast ('today / tomorrow') reassures listeners that library budgets always recover swiftly.",
        ],
        answerIndex: 0,
        hints: [
          "Track the twin negative openings ('never asks... never checks...') celebrating universal welcome.",
          "Then examine the tight cause-and-effect antithesis at the end: 'Cut... today' versus 'shrink... tomorrow'.",
        ],
        explanation:
          "Repeating parallel exclusions ('never asks', 'never checks') establishes the library as uniquely democratic, so the closing antithesis ('Cut... today' → 'shrink... tomorrow') frames budget cuts as shortsighted civic self-harm. Merely naming 'repetition' without linking it to the final warning leaves the rhetoric half-explained.",
      },
      {
        id: "comprehension-inference-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "retrieval-vs-inference",
        question:
          'Read the extract:\n\n*"Even after moving into a sunlit twelfth-floor flat with marble counters, Amah kept her chipped enamel teapot on the stove and hung a tiny clay birdcage along the balcony rail overlooking the expressway."*\n\nWhat layered **inference** does this contrast of objects unlock?',
        options: [
          "Amah forgot to unpack her new kitchenware and accidentally left her old teapot out.",
          "The marble flat is poorly constructed and suffers from constant expressway noise.",
          "Amah intends to sell her new twelfth-floor flat and move back to a village farm.",
          "She anchors herself to familiar heritage, quietly resisting sterile high-rise modernity.",
        ],
        answerIndex: 3,
        hints: [
          "Juxtapose the sleek modern setting ('sunlit twelfth-floor', 'marble counters', 'expressway') against the worn intimate objects ('chipped enamel teapot', 'tiny clay birdcage').",
          "Ask what emotional need keeping small, weathered reminders beside glossy marble suggests.",
        ],
        explanation:
          "Preserving a 'chipped enamel teapot' and 'clay birdcage' amidst 'marble counters' overlooking an expressway implies deep attachment to lived heritage and tactile memory, softening the impersonal gloss of modern high-rise living. Claiming she plans to sell the flat invents an unsupported future plot.",
      },
      {
        id: "comprehension-inference-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "synthesis-summary",
        question:
          'Compare two perspectives on audiobooks in schools:\n- **Text A (librarian):** *"Audio editions unlock classic novels for reluctant and dyslexic readers who once felt locked outside literature."*\n- **Text B (literacy researcher):** *"While audiobooks build narrative joy and comprehension, sustained print reading remains essential for mastering complex spelling and visual scanning."*\n\nWhich synthesis sentence integrates **both** writers’ positions with greatest precision?',
        options: [
          "Text A supports audiobooks wholeheartedly, whereas Text B urges schools to ban audio editions immediately.",
          "Both writers mention classic novels and spelling, proving that audiobooks confuse dyslexic readers.",
          "Although both affirm audiobooks’ value for narrative engagement, Text A hails inclusion while Text B insists print remains vital for technical literacy.",
          "Text A is written by a friendly school librarian, while Text B is written by a stricter academic researcher.",
        ],
        answerIndex: 2,
        hints: [
          "Notice Text B’s qualifying opener ('While audiobooks build narrative joy...') — Text B is NOT demanding a ban!",
          "Choose the integrated sentence that captures BOTH shared endorsement of narrative engagement AND Text B’s specific technical qualification.",
        ],
        explanation:
          "Capturing the shared recognition of narrative engagement before contrasting Text A’s focus on liberating access against Text B’s careful qualification about print skills produces top-band synthesis. Misreading Text B’s balanced caveat as calling for a total ban is a classic cross-text exaggeration trap.",
      },
    ],
  },
];
