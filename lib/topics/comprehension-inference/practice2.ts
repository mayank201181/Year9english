import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Deep Inference, Tone Shifts & Bias Interrogation
  // =========================================================================
  {
    id: "comprehension-inference-p3",
    title: "Written Paper 3 — Deep Inference, Tone Shifts & Bias Interrogation",
    questions: [
      {
        id: "comprehension-inference-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "retrieval-vs-inference",
        marks: 2,
        question:
          'Read the extract:\n\n*"Though the wooden jetty closed five winters ago, Captain Reid still walks down to the harbour wall every evening at six with binoculars slung around his neck, checking the swell before turning home."*\n\nIdentify **one explicit fact** directly stated in the extract AND make **one grounded inference** about Captain Reid’s feelings, supported by an embedded micro-quotation. [2 marks]',
        hints: [
          "For your explicit fact, select a detail stated word-for-word on the page (such as the closed jetty or his 6 p.m. walk).",
          "For your inference, apply ICE: use a tentative verb ('implies', 'suggests') tied to a 1–3 word clue like 'still walks' or 'checking the swell'.",
        ],
        markScheme: [
          {
            point: "Accurately identifies an explicit fact stated directly on the page (e.g. jetty closed five winters ago, walks at six every evening, carries binoculars, checks the swell).",
            keywords: ["explicit", "jetty", "five winters", "binoculars", "evening", "six", "directly stated"],
          },
          {
            point: "Makes a grounded inference about Captain Reid’s emotional attachment, longing, or inability to let go of seafaring, anchored to a brief clue.",
            keywords: ["implies", "suggests", "attachment", "longing", "identity", "routine", "nostalgia", "reluctant", "purpose"],
          },
        ],
        modelAnswer:
          "Explicitly, the extract states that the wooden jetty closed five winters ago and Captain Reid walks to the harbour wall every evening at six with binoculars. Beneath the surface, the detail that he 'still walks' down to check the swell implies enduring attachment to his seafaring identity, suggesting quiet longing and comfort in a familiar maritime routine he cannot let go.",
        commonError:
          "Writing two literal surface facts instead of moving below the waterline to infer Captain Reid’s emotional attachment or nostalgia.",
      },
      {
        id: "comprehension-inference-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "attitude-tone-bias",
        marks: 2,
        question:
          'Read this opening sentence from a local blog:\n\n*"City officials quietly sneaked through a ruthless bike-rack removal scheme before commuters noticed."*\n\nUsing the **Synonym Swap Test**, identify **two** examples of loaded diction and explain how they bias the reader’s judgement. [2 marks]',
        hints: [
          "Test loaded words such as 'sneaked through', 'ruthless', and 'scheme' by swapping each for a neutral equivalent ('approved', 'strict', 'plan').",
          "Explain the exact emotional or suspicious connotations those slanted choices trigger.",
        ],
        markScheme: [
          {
            point: "Identifies one loaded choice (e.g. 'sneaked through' vs 'passed/approved', or 'scheme' vs 'plan') and unpacks its secretive/underhand connotation.",
            keywords: ["sneaked", "secretive", "underhand", "scheme", "suspicious", "deceptive", "dishonest", "conspiratorial"],
          },
          {
            point: "Identifies a second loaded choice (e.g. 'ruthless' vs 'firm/major', or 'scheme' if not used above) and explains how it frames officials as cruel or hostile to steer bias.",
            keywords: ["ruthless", "cruel", "hostile", "aggressive", "loaded", "slanted", "neutral", "sympathy", "bias"],
          },
        ],
        modelAnswer:
          "Swapping 'sneaked through' for a neutral verb like 'approved' exposes secretive, underhand connotations that frame officials as deceptive. Similarly, replacing 'ruthless' and 'scheme' with neutral terms like 'extensive' and 'plan' shows how loaded diction casts a routine municipal policy as cruel and conspiratorial to turn readers firmly against the council.",
        commonError:
          "Simply quoting words from the sentence and calling them 'negative' without contrasting them against neutral synonyms or unpacking their specific connotations.",
      },
      {
        id: "comprehension-inference-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        marks: 3,
        question:
          'Read the extract:\n\n*"When the adjudicator called her rival’s name for first prize, Clara applauded briskly, folded her sheet music along creases already worn white, and waited until the hall emptied before stepping into the corridor."*\n\nUsing the **ICE** framework, infer Clara’s unspoken feelings after losing the prize, and explain why claiming *"Clara will quit piano lessons tomorrow"* would weaken an exam answer. [3 marks]',
        hints: [
          "Look at two contrasting clues: her polite public composure ('applauded briskly') versus her private hurt ('worn white' creases showing intense practice, waiting 'until the hall emptied').",
          "Anchor each inferred feeling to a 1–3 word micro-quotation with tentative analytical verbs.",
          "Remember the Year 9 rule separating grounded inference from unsupported plot invention.",
        ],
        markScheme: [
          {
            point: "Infers polite outward composure masking private disappointment or humiliation ('applauded briskly', waiting 'until the hall emptied').",
            keywords: ["disappointment", "hurt", "composed", "dignity", "private", "mask", "humiliat", "restrained", "emptied"],
          },
          {
            point: "Unpacks the micro-quotation 'worn white' (creases) as evidence of long dedication and how deeply the loss stings.",
            keywords: ["worn white", "dedication", "effort", "practice", "invested", "hours", "stakes", "hard work"],
          },
          {
            point: "Explains clearly that claiming she will quit tomorrow invents an unsupported future plot event beyond the text.",
            keywords: ["invents", "speculat", "unsupported", "backstory", "no evidence", "beyond the text", "plot", "contradicts"],
          },
        ],
        modelAnswer:
          "Clara’s brisk applause paired with waiting until the hall empties suggests dignified restraint masking sharp private hurt: she maintains polite sportsmanship publicly but needs solitude to process defeat. Furthermore, her sheet music folded along creases 'worn white' hints at relentless prior effort, making the loss cut far deeper. Claiming she will quit piano tomorrow fails because it invents an unsupported future plot event with zero textual evidence, crossing from grounded inference into wild speculation.",
        commonError:
          "Treating 'applauded briskly' at face value as genuine delight, or inventing dramatic future actions not anchored to any clue in the passage.",
      },
      {
        id: "comprehension-inference-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        marks: 3,
        question:
          'Read this extract from a theme-park review:\n\n*"For the bargain price of ninety pounds, guests enjoy the unforgettable privilege of queuing forty-five minutes beside a blinking plastic volcano before buying a lukewarm hotdog labelled ‘artisanal street cuisine’."*\n\nName the writer’s precise **tone** and analyse **two language methods** that construct this voice. [3 marks]',
        hints: [
          "Avoid vague labels like 'negative' or 'annoyed' — pick the sharpest Year 9 tone adjective for dry, biting mockery.",
          "Examine ironic praise ('bargain price', 'unforgettable privilege') alongside the distancing scare quotes around 'artisanal street cuisine'.",
        ],
        markScheme: [
          {
            point: "Identifies a precise tone word (sardonic, bitingly ironic, mocking, or satirical).",
            keywords: ["sardonic", "ironic", "mocking", "satirical", "scornful", "cynical", "derisive"],
          },
          {
            point: "Analyses the ironic praise / understatement ('bargain price', 'unforgettable privilege') clashing with steep cost, long queue, and tacky plastic scenery.",
            keywords: ["ironic praise", "irony", "bargain", "privilege", "clash", "contrast", "overpriced", "tacky", "anticlimax"],
          },
          {
            point: "Analyses the scare quotes around 'artisanal street cuisine' exposing inflated marketing over a 'lukewarm hotdog'.",
            keywords: ["scare quotes", "quotation marks", "inverted commas", "lukewarm", "marketing", "pretentious", "distances", "spin"],
          },
        ],
        modelAnswer:
          "The writer adopts a sharply sardonic tone to ridicule the overpriced attraction. First, ironic praise such as 'bargain price' and 'unforgettable privilege' clashes starkly with ninety pounds and a forty-five-minute wait beside a cheap 'plastic volcano', mocking poor value through biting inversion. Second, wrapping 'artisanal street cuisine' in scare quotes distances the reviewer from pretentious marketing, exposing the absurd gap between grandiose branding and a 'lukewarm hotdog'.",
        commonError:
          "Labelling the tone merely 'negative' or taking phrases like 'bargain price' and 'unforgettable privilege' literally instead of unpacking the irony.",
      },
      {
        id: "comprehension-inference-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        marks: 3,
        question:
          'Read this opening of an educational editorial:\n\n*"Meet Tessa: fourteen, chess captain, blinking over cold porridge at 06:10. Across the region, nearly seven in ten secondary pupils enter classrooms before their biological clocks have woken. How long will we scold teenagers for laziness when the timetable itself is broken?"*\n\nAnalyse how the writer combines **three** distinct persuasive techniques in this extract. [3 marks]',
        hints: [
          "Track the progression across the three sentences: (1) human anecdote / Zoom In, (2) regional statistic / Zoom Out, (3) closing rhetorical question with inclusive pronoun 'we'.",
          "Explain the specific reader effect of each technique rather than just listing device names.",
        ],
        markScheme: [
          {
            point: "Analyses the opening anecdote / Zoom In on Tessa (humanising sleep loss and challenging lazy stereotypes via 'chess captain').",
            keywords: ["anecdote", "zoom in", "humanis", "empathy", "relatable", "stereotype", "chess captain", "conscientious"],
          },
          {
            point: "Analyses the shift to the statistic ('seven in ten') / Zoom Out proving the problem is widespread and scientifically grounded.",
            keywords: ["statistic", "zoom out", "widespread", "scale", "authority", "systemic", "biological", "proof", "evidence"],
          },
          {
            point: "Analyses the closing rhetorical question and inclusive pronoun ('we') indicting adult complacency and redirecting blame to the timetable.",
            keywords: ["rhetorical question", "inclusive", "complacency", "implicates", "guilt", "blame", "collective", "challenges"],
          },
        ],
        modelAnswer:
          "The writer opens with a brisk anecdote zooming in on Tessa — deliberately noting she is 'chess captain' to evoke empathy and dismantle stereotypes that tired pupils are lazy. Next, zooming out to the 'seven in ten' statistic backed by biology elevates one girl’s fatigue into authoritative proof of a systemic crisis. Finally, the closing rhetorical question uses the inclusive pronoun 'we' to implicate adult readers directly, challenging collective complacency and shifting blame onto an outdated timetable.",
        commonError:
          "Feature-spotting ('uses an anecdote, a statistic, and a rhetorical question') without explaining how zooming from Tessa to national data strengthens persuasion.",
      },
      {
        id: "comprehension-inference-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        marks: 3,
        question:
          'A commercial developer’s glossy newsletter celebrates its planned riverside mall, quoting two retail investors and praising *"three hundred shimmering glass boutiques"*, while omitting flood-plain warnings from hydrologists and interviews with displaced local boatbuilders.\n\nExplain how the writer’s **perspective** and **two bias methods** work together to slant the reader’s impression. [3 marks]',
        hints: [
          "First identify the writer’s self-interested commercial perspective (who owns the newsletter and profits from the mall?).",
          "Next analyse two specific bias fingerprints: loaded glowing diction ('shimmering glass boutiques') and selective omission of rival witnesses and flood data.",
        ],
        markScheme: [
          {
            point: "Identifies the developer’s commercial, self-interested insider perspective motivating persuasive promotion rather than impartial reporting.",
            keywords: ["commercial", "profit", "self-interest", "vested", "promotional", "insider", "developer", "perspective"],
          },
          {
            point: "Analyses selective omission — quoting only supportive investors while hiding flood warnings and displaced boatbuilders to silence counter-evidence.",
            keywords: ["selective omission", "omission", "one-sided", "counter-evidence", "hides", "silences", "missing", "unbalanced"],
          },
          {
            point: "Analyses loaded positive diction ('shimmering', 'boutiques') manufacturing glamour to dazzle readers and mask environmental or social harm.",
            keywords: ["loaded", "glamour", "shimmering", "connotation", "flattering", "dazzle", "mask", "glossy", "biased"],
          },
        ],
        modelAnswer:
          "Because the piece comes from a commercial developer with a direct profit motive, its promotional perspective prioritises investor approval over impartial truth. First, selective omission creates heavy slant by quoting solely supportive investors while hiding hydrologists’ flood warnings and displaced boatbuilders, erasing awkward counter-evidence. Second, flattering loaded diction like 'shimmering' and 'boutiques' casts the mall in glamorous connotations that dazzle readers and disguise ecological and community cost.",
        commonError:
          "Only noting that the newsletter leaves facts out while overlooking how commercial perspective and positive loaded diction ('shimmering') also manufacture bias.",
      },
      {
        id: "comprehension-inference-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "synthesis-summary",
        marks: 3,
        question:
          'Read this passage carefully:\n\n*"Rooftop beehives pollinate neighbourhood fruit trees and window boxes across a three-kilometre radius, yield hyper-local honey free from rural crop pesticides, and offer city schoolchildren close-up lessons in ecology; yet packing too many managed hives into one district can outcompete vulnerable wild solitary bees for scarce nectar."*\n\nWrite a **concise summary** in your own words covering **two advantages** and **one ecological risk** of urban rooftop beekeeping. [3 marks]',
        hints: [
          "Apply SIFT: identify two distinct benefits (pollination, clean honey, or hands-on education) plus the clear wild-bee risk.",
          "Translate ideas cleanly into fresh phrasing without copying strings like 'three-kilometre radius' or 'vulnerable wild solitary bees'.",
        ],
        markScheme: [
          {
            point: "Paraphrases one clear benefit in own words (e.g. boosting urban plant pollination, producing cleaner chemical-free honey, or educating young pupils).",
            keywords: ["pollinat", "plants", "crops", "chemical-free", "uncontaminated", "clean", "education", "learning"],
          },
          {
            point: "Paraphrases a second distinct benefit in own words without verbatim lifting.",
            keywords: ["honey", "pesticide", "hands-on", "students", "pupils", "nature", "gardens", "flora", "trees"],
          },
          {
            point: "Paraphrases the ecological risk in own words (overcrowded hives starving or displacing native wild bee species for food).",
            keywords: ["wild", "native", "competi", "food", "shortage", "displac", "overcrowd", "starv", "threaten"],
          },
        ],
        modelAnswer:
          "Keeping bees on city roofs boosts pollination across local gardens and yields cleaner, uncontaminated honey (while giving pupils practical nature education). Nevertheless, crowding excessive hives into one neighbourhood threatens native wild bee species by intensifying competition for limited floral food.",
        commonError:
          "Lifting long stretches directly from the passage or listing all three benefits while omitting the ecological drawback.",
      },
      {
        id: "comprehension-inference-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "attitude-tone-bias",
        marks: 4,
        question:
          'Read this extract from a regional column:\n\n*"In my grandfather’s faded postcards, the little valley branch train winds through apple orchards white with blossom. Naturally, our regional board solved its modest repair bill by replacing the line with a ‘scenic’ four-lane bypass. Unless townsfolk petition before Tuesday’s hearing, the last orchard corridor will vanish beneath asphalt forever."*\n\nTrack how the writer’s **tone shifts** across the extract and analyse how specific language methods reinforce each stage. [4 marks]',
        hints: [
          "Divide the extract into its three sentences and name the exact nuanced tone of each stage.",
          "Examine warm sensory detail in sentence 1, conversational adverb ('Naturally') + scare quotes ('scenic') in sentence 2, and the tight countdown ('Tuesday’s hearing') + stark verb ('vanish') in sentence 3.",
        ],
        markScheme: [
          {
            point: "Identifies the opening nostalgic/wistful tone grounded in gentle sensory memory ('faded postcards', 'apple orchards', 'blossom').",
            keywords: ["nostalgic", "wistful", "fond", "warm", "blossom", "memory", "sensory", "pastoral"],
          },
          {
            point: "Identifies the mid-extract pivot into sardonic/mocking tone triggered by the dry adverb 'Naturally'.",
            keywords: ["sardonic", "mocking", "ironic", "cynical", "naturally", "shift", "pivots", "colloquial"],
          },
          {
            point: "Analyses the scare quotes around 'scenic' (and ironic 'solved') exposing the absurdity of a concrete bypass destroying beauty.",
            keywords: ["scare quotes", "quotation marks", "inverted commas", "scenic", "absurd", "contradiction", "bypass", "irony"],
          },
          {
            point: "Identifies the closing urgent tone reinforced by the deadline ('Tuesday’s hearing') and final warning ('vanish', 'forever') rallying civic action.",
            keywords: ["urgent", "alarm", "deadline", "tuesday", "vanish", "forever", "finality", "action", "plea"],
          },
        ],
        modelAnswer:
          "The column opens in a warmly nostalgic tone, conjuring pastoral beauty through sensory memory ('faded postcards', 'blossom') to establish what is precious. At 'Naturally', the tone pivots sharply into sardonic mockery: the dry conversational adverb frames official vandalism as grimly predictable, while scare quotes around 'scenic' puncture the absurd claim that a four-lane highway preserves beauty. Finally, the closing conditional shifts into an urgent preservation plea, combining a pressing deadline ('Tuesday’s hearing') with stark finality ('vanish', 'forever') to mobilise immediate local resistance.",
        commonError:
          "Treating the entire passage as having one uniform mood (only 'nostalgic' or only 'angry') instead of tracing all three distinct tonal gears.",
      },
      {
        id: "comprehension-inference-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "retrieval-vs-inference",
        marks: 4,
        question:
          'Read this extract from a company briefing:\n\n*"At the annual staff assembly, the director praised the software rollout as ‘an instructive milestone in staff resilience’, thanked the helpline desk for ‘heroic midnight overtime’, and noted that the lead contractor would ‘not be seeking renewal’."*\n\nDecode the **unspoken subtext** beneath this formal speech, embedding at least two brief micro-quotations and explaining how euphemistic phrasing betrays what really occurred. [4 marks]',
        hints: [
          "Read each polite corporate phrase skeptically: why would a smooth software launch need 'staff resilience' and 'midnight overtime'?",
          "What does announcing a contractor will 'not be seeking renewal' quietly cover up in corporate English?",
          "Use tentative analytical verbs ('implies', 'betrays', 'hints') and keep quotes to 1–3 words.",
        ],
        markScheme: [
          {
            point: "Infers that the software launch was actually chaotic, buggy, or disastrous beneath the polished corporate spin.",
            keywords: ["chaotic", "disaster", "failed", "disastrous", "flawed", "botched", "crisis", "breakdown", "crash"],
          },
          {
            point: "Embeds and unpacks 'instructive milestone' or 'staff resilience' as euphemistic spin disguising painful mistakes and employee exhaustion.",
            keywords: ["euphemism", "euphemistic", "spin", "resilience", "instructive", "exhaustion", "mistakes", "disguis", "sanitis"],
          },
          {
            point: "Unpacks 'midnight overtime' as an unwitting clue betraying severe technical failures requiring emergency round-the-clock fixes.",
            keywords: ["midnight overtime", "emergency", "overload", "burnout", "betrays", "clues", "malfunction", "scramb"],
          },
          {
            point: "Decodes 'not seeking renewal' (or 'seeking renewal') as diplomatic face-saving for a contractor being dropped or fired.",
            keywords: ["fired", "dismissed", "dropped", "face-saving", "diplomatic", "sacked", "terminated", "polite", "quietly"],
          },
        ],
        modelAnswer:
          "Beneath its glossy polish, the announcement betrays a botched, chaotic software launch. Calling the rollout an 'instructive milestone' requiring 'staff resilience' uses sanitised corporate euphemism to disguise painful mistakes and widespread frustration as character-building lessons. Moreover, praising 'midnight overtime' inadvertently leaks how severely systems crashed, forcing exhausted helpline staff into emergency repairs. Finally, stating the contractor will not pursue renewal acts as diplomatic face-saving, strongly implying the firm was quietly dismissed rather than parting on triumphant terms.",
        commonError:
          "Reading the director’s formal compliments at face value as proof of a triumphant launch instead of decoding corporate euphemism and contradiction.",
      },
      {
        id: "comprehension-inference-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "synthesis-summary",
        marks: 4,
        question:
          'Compare how both writers present **handwriting versus typing** in schools:\n- **Text A:** *"Shaping letters in ink slows thought just enough for memory to take root; a handwritten notebook holds human cadence no glowing screen can imitate."*\n- **Text B:** *"Keyboard fluency equips pupils for modern careers and frees dysgraphic learners from hand pain, though effortless copy-pasting can tempt teenagers away from deeper reflection."*\n\n**Synthesise** the viewpoints of Text A and Text B in your own words, weaving both texts together by shared themes and accounting for Text B’s qualification. [4 marks]',
        hints: [
          "Plan two shared axes before writing: (1) cognitive depth / reflection, and (2) accessibility / practical purpose.",
          "Use integrated comparative connectives ('whereas', 'conversely', 'yet both converge on...') and avoid dumping Text A in paragraph 1 and Text B separately in paragraph 2.",
          "Notice the crucial subtle overlap at the end of Text B: both writers worry that speed on screens can weaken deep thought!",
        ],
        markScheme: [
          {
            point: "Uses integrated comparative connectives weaving both texts together within points rather than separate disconnected summaries.",
            keywords: ["whereas", "conversely", "although", "however", "while", "both", "diverge", "converge"],
          },
          {
            point: "Paraphrases Text A’s view valuing handwriting for memory retention, deliberate pace, and personal authenticity.",
            keywords: ["memory", "retention", "personal", "authentic", "deliberate", "individual", "character", "slower"],
          },
          {
            point: "Paraphrases Text B’s pragmatic endorsement of typing for workplace readiness and physical inclusion/accessibility.",
            keywords: ["workplace", "career", "pragmatic", "practical", "inclusive", "accessibility", "comfort", "physical", "efficient"],
          },
          {
            point: "Perceptively highlights the subtle shared concern / qualification in Text B: both warn that digital ease can undermine deep thinking.",
            keywords: ["qualification", "nuance", "deep", "reflection", "thinking", "shared", "overlap", "caution", "caveat"],
          },
        ],
        modelAnswer:
          "The two writers approach classroom writing from contrasting priorities yet converge subtly on the value of thoughtful pace. Whereas Text A champions pen and paper warmly for anchoring memory and preserving personal authenticity, Text B evaluates typing pragmatically, praising workplace preparedness and physical accessibility for students who struggle with hand strain. Crucially, however, Text B qualifies its endorsement with a caveat that echoes Text A: both writers recognise that frictionless digital speed can erode deep cognitive reflection if pupils skim instead of thinking carefully.",
        commonError:
          "Writing two separate paragraphs without connectives, or painting Text B as blindly pro-typing while ignoring its nuanced closing qualification.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Non-Fiction Craft, Concise Summary & Cross-Text Synthesis
  // =========================================================================
  {
    id: "comprehension-inference-p4",
    title: "Written Paper 4 — Non-Fiction Craft, Concise Summary & Cross-Text Synthesis",
    questions: [
      {
        id: "comprehension-inference-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "nonfiction-language-structure",
        marks: 2,
        question:
          'Read this broadsheet headline:\n\n**"DROWNING IN CONVENIENCE: HOW ONE-CLICK DELIVERIES ARE CHOKING HIGH-STREET NEIGHBOURS"**\n\nAnalyse **two specific language choices** in this headline and their exact effect on the reader, avoiding generic filler such as *"grabs attention"*. [2 marks]',
        hints: [
          "Zoom into the paired suffocation metaphors ('DROWNING', 'CHOKING') or the humanising noun 'NEIGHBOURS' (instead of 'businesses').",
          "Specify the exact emotional shift triggered — e.g. guilt, alarm, or sympathy for local shopkeepers.",
        ],
        markScheme: [
          {
            point: "Analyses the suffocation/submersion metaphor ('drowning' or 'choking') portraying effortless online ordering as overwhelming or lethal to local streets.",
            keywords: ["metaphor", "suffocat", "overwhelm", "lethal", "strangl", "submerg", "threat", "harm"],
          },
          {
            point: "Analyses a second crafted choice (the ironic clash with 'convenience', or emotive 'neighbours' humanising shopkeepers to evoke community guilt/empathy).",
            keywords: ["humanis", "community", "empathy", "guilt", "irony", "ironic", "implicates", "shopkeepers", "personal"],
          },
        ],
        modelAnswer:
          "First, the violent metaphors 'drowning' and 'choking' recast effortless online shopping as a suffocating menace, shocking readers into seeing comfort as destructive. Second, replacing neutral terms like 'retailers' with 'neighbours' humanises local shopkeepers, triggering personal empathy and civic guilt over the hidden community cost of fast deliveries.",
        commonError:
          "Writing vague filler like 'the capital letters grab the reader’s attention and make them want to read on' instead of unpacking specific metaphors and connotations.",
      },
      {
        id: "comprehension-inference-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "synthesis-summary",
        marks: 2,
        question:
          'Read two brief extracts on public drinking fountains:\n- **Text A:** *"Free chilled fountains on every corner rescue summer commuters from buying disposable plastic bottles."*\n- **Text B:** *"Vandalism and expensive filter servicing leave many council fountains dry within a year of installation."*\n\nWrite **one integrated synthesis sentence** in your own words using a strong comparative connective (*whereas / while / conversely*) to contrast both writers’ perspectives. [2 marks]',
        hints: [
          "Join both viewpoints inside a single fluid sentence around a clear contrast: environmental convenience vs maintenance breakdown.",
          "Paraphrase into fresh vocabulary instead of copying 'disposable plastic bottles' or 'expensive filter servicing'.",
        ],
        markScheme: [
          {
            point: "Integrates both extracts in a single comparative sentence using an accurate contrastive connective ('whereas', 'while', 'conversely').",
            keywords: ["whereas", "while", "whilst", "conversely", "contrast", "however", "unlike"],
          },
          {
            point: "Accurately paraphrases Text A’s eco/hydration benefit against Text B’s upkeep/damage obstacle in own words.",
            keywords: ["waste", "plastic", "hydration", "eco", "upkeep", "maintenance", "damage", "repair", "unusable", "broken"],
          },
        ],
        modelAnswer:
          "Whereas Text A champions free street water stations as a practical way to curb single-use packaging and keep travellers hydrated, Text B warns that high upkeep costs and public damage quickly render them unusable.",
        commonError:
          "Writing two separate sentences ('Text A says... Text B says...') or lifting long phrases verbatim from the extracts.",
      },
      {
        id: "comprehension-inference-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        marks: 3,
        question:
          'Read this extract from a travel narrative:\n\n*"All afternoon the desert coach droned past ochre dunes, rattling luggage racks, warm spiced tea in tin cups, and drowsy murmured songs drifting from the back seats. Then the engine coughed. Darkness dropped across the windscreen."*\n\nAnalyse how the writer uses **sensory imagery** and **sentence-length pacing** to shift the atmosphere. [3 marks]',
        hints: [
          "Look at the opening sentence’s expansive rhythm and soothing multi-sensory list ('droned', 'warm spiced tea', 'drowsy murmured songs').",
          "Examine how the two abrupt final sentences rupture that lulling pace.",
          "Zoom into the personified verb 'coughed' or heavy verb 'dropped' for the sudden mood drop.",
        ],
        markScheme: [
          {
            point: "Analyses the opening sensory listing / expansive sentence creating lulling warmth, rhythm, and communal drowsiness.",
            keywords: ["sensory", "listing", "lulling", "warm", "soothing", "rhythm", "drowsy", "expansive", "comfort"],
          },
          {
            point: "Explains the structural shift to abrupt short sentences ('engine coughed', 'darkness dropped') shattering calm pace into sudden alarm.",
            keywords: ["short sentence", "pacing", "abrupt", "shatter", "ruptur", "jolt", "contrast", "sudden", "shift"],
          },
          {
            point: "Zooms into a specific verb choice ('coughed' personifying failing machinery, or 'dropped' making nightfall feel sudden and oppressive) evoking unease/vulnerability.",
            keywords: ["personif", "coughed", "failing", "vulnerable", "oppressive", "unease", "suspense", "dropped", "stranded"],
          },
        ],
        modelAnswer:
          "The opening sprawling sentence weaves soothing auditory, visual, and tactile details ('ochre dunes', 'droned', 'warm spiced tea', 'murmured songs') into a lulling list that immerses the reader in drowsy, communal comfort. Structurally, this calm rhythm snaps abruptly with two clipped sentences that mirror sudden mechanical failure and jolt the reader into suspense. Personifying the motor through 'coughed' makes the vehicle sound frail and failing, while 'dropped' turns nightfall into a heavy, sudden threat that leaves passengers feeling stranded and vulnerable.",
        commonError:
          "Simply retelling that the bus broke down in the dark without linking sentence length, sensory listing, and verb choices to the atmospheric shift.",
      },
      {
        id: "comprehension-inference-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "nonfiction-language-structure",
        marks: 3,
        question:
          'Read this extract from a broadsheet opinion column:\n\n*"Admittedly, banning private cars around primary-school gates at drop-off inconveniences busy parents juggling tight morning commutes. Yet asking a handful of drivers to walk three extra minutes is a tiny price for clearing toxic exhaust from seven-year-olds’ lungs."*\n\nExplain why the writer opens with a **counter-argument**, and analyse **two language choices** in the second sentence that make the rebuttal persuasive. [3 marks]',
        hints: [
          "Ask how starting with 'Admittedly...' shapes the reader’s trust in the columnist’s fairness before the pivot 'Yet'.",
          "In sentence 2, compare minimising phrasing ('handful', 'three extra minutes', 'tiny price') against alarming emotive diction ('toxic exhaust', 'seven-year-olds’ lungs').",
        ],
        markScheme: [
          {
            point: "Explains the strategic purpose of the counter-argument ('Admittedly...'): shows fairness, pre-empts drivers' objections, and strengthens credibility.",
            keywords: ["fair", "credib", "reasonable", "pre-empt", "anticipate", "conced", "balanced", "trust", "authority"],
          },
          {
            point: "Analyses minimising diction ('handful', 'tiny price', 'three extra minutes') shrinking drivers' inconvenience into something trivial.",
            keywords: ["minimis", "trivial", "handful", "tiny price", "shrinks", "small", "minor", "modest"],
          },
          {
            point: "Analyses stark emotive diction ('toxic exhaust', 'seven-year-olds’ lungs') evoking moral urgency and protective concern for young children.",
            keywords: ["toxic", "lungs", "emotive", "children", "moral", "urgency", "protect", "health", "vulnerable", "harm"],
          },
        ],
        modelAnswer:
          "Opening with the concession 'Admittedly' makes the writer sound fair-minded and realistic, anticipating drivers’ complaints so their rebuttal carries greater authority. After the pivot 'Yet', minimising phrases like 'handful' and 'tiny price' shrink motorists’ inconvenience to something trivial. Contrasting that minor walk directly against alarming emotive phrasing ('toxic exhaust', 'seven-year-olds’ lungs') triggers protective moral urgency, making opposition appear selfish.",
        commonError:
          "Assuming the counter-argument shows the writer is undecided instead of recognising it as a deliberate rhetorical turn that strengthens the thesis.",
      },
      {
        id: "comprehension-inference-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "retrieval-vs-inference",
        marks: 3,
        question:
          'Read the extract:\n\n*"Although the museum brochure boasted record tourist numbers, the pottery wing stood cool and empty save for an elderly man sketching the cracked glaze of a Ming bowl with slow, unhurried strokes."*\n\n(a) Explain why inferring *"the museum is failing and about to close"* fails the **Contradiction Test**, and (b) build a **grounded ICE inference** about the elderly visitor’s attitude toward the bowl. [3 marks]',
        hints: [
          "Check the opening clause: what explicit clue directly contradicts the claim that the whole museum is failing?",
          "For part (b), embed a 1–3 word micro-quote such as 'cracked glaze' or 'unhurried strokes' and unpack what his careful focus implies.",
        ],
        markScheme: [
          {
            point: "Applies the Contradiction Test accurately: notes the explicit clue of 'record tourist numbers', proving the museum overall is busy even if one wing is quiet.",
            keywords: ["record", "contradict", "busy", "popular", "overall", "explicit", "only", "wing"],
          },
          {
            point: "Infers a precise, grounded attitude for the elderly visitor (e.g. deep reverence, quiet absorption, artistic devotion, or patience).",
            keywords: ["reveren", "absor", "devot", "patience", "admiration", "respect", "appreciat", "attentive", "fascinat"],
          },
          {
            point: "Embeds and unpacks a crisp micro-quote ('unhurried strokes' or 'cracked glaze') explaining how it shows devotion to subtle imperfection over tourist crowds.",
            keywords: ["unhurried", "cracked glaze", "imperfection", "detail", "careful", "solitude", "implies", "suggests"],
          },
        ],
        modelAnswer:
          "Claiming the museum is failing contradicts the explicit clue that it attracted 'record tourist numbers' — only the quieter pottery wing is empty, likely because crowds flock elsewhere. Meanwhile, the elderly man’s 'unhurried strokes' as he studies the 'cracked glaze' suggest deep reverence and patient artistic absorption: unlike hurried sightseers, he cherishes quiet solitude and honours the bowl’s delicate, aged imperfections.",
        commonError:
          "Misreading 'empty' in isolation without checking the opening clause ('record tourist numbers'), or paraphrasing 'he drew slowly' without inferring reverence or absorption.",
      },
      {
        id: "comprehension-inference-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "attitude-tone-bias",
        marks: 3,
        question:
          'Compare two reports covering the same cycling study:\n- **Passage 1:** *"A two-year university study of 900 cyclists found that protected kerbs lowered minor collisions by 31%, though researchers cautioned that winter rainfall also altered travel volumes."*\n- **Passage 2:** *"Ivory-tower boffins celebrate pricey kerb barriers while ignoring furious motorists trapped in endless gridlock!"*\n\nContrast the **tone** and **bias indicators** of Passage 1 and Passage 2 using brief evidence from both. [3 marks]',
        hints: [
          "Name the precise tone of Passage 1 (detached/objective) and link to its neutral reporting verbs and explicit caveat.",
          "Name the tone of Passage 2 (indignant/hostile/sensationalist) and pinpoint loaded diction ('boffins', 'pricey', 'trapped') plus selective omission of the 31% safety gain.",
        ],
        markScheme: [
          {
            point: "Identifies Passage 1’s detached, objective, or measured tone backed by neutral verbs ('found', 'cautioned'), concrete data, and acknowledging a caveat ('winter rainfall').",
            keywords: ["objective", "detached", "measured", "impartial", "neutral", "balanced", "caveat", "cautioned"],
          },
          {
            point: "Identifies Passage 2’s indignant, hostile, or sensationalist tone reinforced by loaded diction ('boffins', 'pricey', 'trapped', 'endless gridlock') and exclamation mark.",
            keywords: ["indignant", "hostile", "sensational", "loaded", "boffins", "trapped", "ridicul", "emotive", "exclamation"],
          },
          {
            point: "Notes selective omission in Passage 2 — stripping out the 31% collision reduction and 900-cyclist evidence to present a one-sided attack.",
            keywords: ["selective omission", "omission", "omits", "hides", "31%", "safety", "one-sided", "excludes", "ignores"],
          },
        ],
        modelAnswer:
          "Passage 1 maintains a calm, detached, and objective tone: neutral verbs ('found', 'cautioned'), concrete sample figures (900 cyclists, 31%), and an honest caveat about winter rainfall signal impartial reporting. Conversely, Passage 2 adopts a hostile, sensationalist tone punctuated by an exclamation mark, deploying sneering loaded diction ('boffins', 'pricey', 'trapped') to mock researchers and cast drivers as victims. Crucially, Passage 2 also relies on selective omission, erasing the 31% safety gain completely to manufacture outrage.",
        commonError:
          "Describing Passage 1 as 'boring' and Passage 2 as 'exciting' instead of contrasting objective impartiality against loaded diction and selective omission.",
      },
      {
        id: "comprehension-inference-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "synthesis-summary",
        marks: 3,
        question:
          'Read this passage carefully:\n\n*"Reintroduced beavers build leaky timber dams that slow winter storm runoff before floodwater hits downstream villages, carve shallow wetlands where dragonflies and kingfishers rebound within two summers, and filter agricultural silt naturally out of streams. Landowners, however, occasionally lose low-lying crop edges to waterlogging and must fence off prized riverbank apple trees."*\n\nWrite a **concise summary** in your own words capturing **two benefits** and **one drawback** of reintroducing beavers. [3 marks]',
        hints: [
          "Isolate two distinct gains (flood mitigation, wildlife habitat revival, or natural water purification) plus the farming/tree-protection downside.",
          "Express every point briskly in your own vocabulary without copying clauses verbatim.",
        ],
        markScheme: [
          {
            point: "Summarises one environmental or community benefit in own words (e.g. lowering flood risk for downstream communities, reviving wetland biodiversity, or naturally cleaning polluted stream water).",
            keywords: ["flood", "downstream", "mitigat", "slow", "biodiversity", "wildlife", "habitat", "purif", "clean"],
          },
          {
            point: "Summarises a second distinct benefit in own words.",
            keywords: ["wetland", "species", "ecosystem", "water quality", "clean", "filter", "pollution", "villages", "communities"],
          },
          {
            point: "Summarises the practical drawback for landowners in own words (flooded field margins or extra expense/effort fencing riverside orchards).",
            keywords: ["farmers", "landowners", "crops", "waterlog", "soaked", "orchard", "fenc", "protect", "drawback", "cost"],
          },
        ],
        modelAnswer:
          "Returning beavers to waterways lowers flood danger for downstream communities and restores rich wetland habitats that boost local wildlife (while naturally improving water quality). On the downside, farmers can suffer soaked field margins and face extra effort protecting riverside fruit trees.",
        commonError:
          "Copying phrases like 'leaky timber dams' and 'prized riverbank apple trees' verbatim or forgetting to include the landowner drawback.",
      },
      {
        id: "comprehension-inference-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "nonfiction-language-structure",
        marks: 4,
        question:
          'An environmental essay about buried city rivers opens with a commuter hearing faint rushing water beneath a Victorian iron storm grate outside the station, sustains an extended metaphor of *"caging a living artery under stone"*, urges readers directly (*"pause beside the station drain tomorrow and listen"*), and concludes by returning to the same iron grate — now removed after a river-restoration project turns the stream back into a sunlit willow path.\n\nAnalyse how the **cyclical structure**, **extended metaphor**, and **direct address with imperatives** work together to shape the reader’s response. [4 marks]',
        hints: [
          "Examine how returning to the exact station grate transforms a symbol of hidden loss into hopeful renewal (cyclical closure).",
          "Unpack the bodily connotations of 'caging a living artery' — what does comparing a river to an artery imply about city health?",
          "Explain how the imperative + direct address ('pause... and listen') pulls readers from passive observation into active personal awareness.",
        ],
        markScheme: [
          {
            point: "Analyses the cyclical structure returning to the opening iron grate — transforming hidden confinement into hopeful restoration/closure.",
            keywords: ["cyclical", "circular", "opening", "closure", "renewal", "restoration", "transformation", "hope", "echo"],
          },
          {
            point: "Analyses the extended metaphor ('living artery', 'caging') framing the river as vital lifeblood cruelly imprisoned by urban concrete.",
            keywords: ["extended metaphor", "artery", "lifeblood", "vital", "imprison", "caging", "cruel", "alive", "organic"],
          },
          {
            point: "Analyses direct address and imperatives ('pause', 'listen') implicating the reader personally and inviting physical sensory engagement.",
            keywords: ["imperative", "direct address", "implicat", "personal", "active", "command", "sensory", "engage", "awareness"],
          },
          {
            point: "Evaluates how all three methods combine across the arc (awakening empathy/guilt for a trapped river before offering a concrete vision of renewal).",
            keywords: ["combine", "together", "arc", "reinforce", "empathy", "optimis", "action", "vision", "persuasive"],
          },
        ],
        modelAnswer:
          "The essay’s extended metaphor ('living artery', 'caging') personifies the buried stream as vital ecological lifeblood cruelly imprisoned beneath urban stone, reframing concrete engineering as unnatural harm. Next, commanding readers directly through imperatives ('pause', 'listen') strips away detachment, pulling commuters into personal sensory awareness of the hidden water beneath their feet. Finally, the cyclical structure returns to the exact iron grate transformed into a sunlit willow path, offering polished closure. Together, all three methods reinforce one persuasive arc: awakening empathy for a trapped river before ending with a hopeful vision of renewal through community action.",
        commonError:
          "Describing each technique in isolation or claiming the cyclical ending merely 'reminds the reader of the beginning' without analysing the shift from confinement to hopeful restoration.",
      },
      {
        id: "comprehension-inference-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "attitude-tone-bias",
        marks: 4,
        question:
          'Read this extract from an investigative feature:\n\n*"In its glossy prospectus, the freight firm celebrates ‘next-generation green logistics’ and ‘strategic woodland rebalancing’. Strip away the marketing varnish, and the blueprint is plainer: bulldoze four hundred ancient oaks to pour a concrete parcel depot."*\n\nEvaluate how the writer exposes corporate spin using **scare quotes**, **register shift**, and **contrasting semantic fields**. [4 marks]',
        hints: [
          "Zoom into the corporate euphemisms wrapped in scare quotes ('green logistics', 'woodland rebalancing') — what unpleasant action do they hide?",
          "Spot the blunt imperative pivot ('Strip away the marketing varnish...') dropping from glossy PR prose into stark everyday truth.",
          "Compare the abstract, sanitised semantic field of corporate branding against the visceral physical destruction ('bulldoze', 'ancient oaks', 'concrete').",
        ],
        markScheme: [
          {
            point: "Analyses the scare quotes distancing the writer from hollow corporate euphemisms ('green logistics', 'woodland rebalancing').",
            keywords: ["scare quotes", "quotation marks", "euphemism", "distances", "ironic", "hollow", "disbelief", "spin"],
          },
          {
            point: "Analyses the abrupt register shift (from polished corporate jargon to blunt, plainspoken exposure after the colon / 'Strip away').",
            keywords: ["register shift", "blunt", "plain", "colloquial", "deflates", "punctures", "strip away", "jargon", "colon"],
          },
          {
            point: "Contrasts the two semantic fields: sanitised corporate abstraction ('strategic', 'rebalancing') versus brutal physical destruction ('bulldoze', 'concrete') against living heritage ('ancient oaks').",
            keywords: ["semantic field", "sanitis", "abstract", "brutal", "bulldoze", "concrete", "living", "destruction", "juxtapos"],
          },
          {
            point: "Evaluates the overall persuasive/tonal effect: a biting sardonic or indignant stance dismantling greenwashing to provoke moral outrage.",
            keywords: ["sardonic", "indignant", "greenwashing", "outrage", "hypocrisy", "exposes", "critique", "transparent"],
          },
        ],
        modelAnswer:
          "The writer dismantles corporate greenwashing with a sharply sardonic, indignant voice. First, wrapping euphemisms like 'green logistics' and 'woodland rebalancing' in scare quotes signals immediate disbelief, flagging them as dishonest spin. Second, the abrupt register shift — dropping from sleek executive jargon into the blunt imperative 'Strip away' and the stark reveal after the colon — deflates corporate polish into plain truth. Finally, clashing semantic fields pit bloodless managerial abstraction against visceral physical destruction ('bulldoze', 'concrete') inflicted on irreplaceable living heritage ('ancient oaks'), exposing stark hypocrisy and stirring reader outrage.",
        commonError:
          "Identifying only one technique (such as scare quotes) while overlooking how the sudden drop in register and contrasting semantic fields dismantle corporate spin.",
      },
      {
        id: "comprehension-inference-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "synthesis-summary",
        marks: 5,
        question:
          'Compare how two writers from different eras depict **heavy urban rainstorms**:\n- **Text A (1912 travel diary):** *"When the November squall struck the promenade, shutters banged like cannon fire and rain hammered the veranda roof in thrilling fury; even the soaked rickshaw pullers grinned beneath dripping bamboo hats as thunder rolled out to sea."*\n- **Text B (2025 climate feature):** *"Today’s cloudbursts arrive with grim precision: storm drains choke within twenty minutes, basement clinics flood, and emergency alerts chime across commuter phones — a stark reminder that Victorian concrete cannot swallow twenty-first-century rainfall."*\n\n**Synthesise** how Text A and Text B present contrasting **attitudes, tones, and urban impacts** of extreme rainfall. Group your response by shared themes, weave both texts throughout, and embed ultra-short micro-quotations (1–3 words). [5 marks]',
        hints: [
          "Open by noting a subtle shared premise: both writers capture the sheer, overwhelming force of sudden urban downpours.",
          "Compare along three crisp thematic axes: (1) writer’s tone & attitude (exhilarated awe vs urgent alarm), (2) human emotional reaction (shared resilience/joy vs digital anxiety/disruption), and (3) city infrastructure & framing (dramatic spectacle vs failing modern drains).",
          "Keep every embedded quotation to 1–3 words ('thrilling fury', 'grim precision', 'drains choke') so your own analytical voice leads.",
        ],
        markScheme: [
          {
            point: "Acknowledges a shared premise (both portray intense, sudden urban downpours) while sustaining integrated cross-text comparison using strong comparative connectives.",
            keywords: ["whereas", "conversely", "although", "both", "diverge", "contrast", "intense", "force"],
          },
          {
            point: "Contrasts precise tones: Text A’s exhilarated, awe-struck/dramatic tone ('thrilling fury') versus Text B’s grave, urgent, or alarmed tone ('grim precision', 'stark reminder').",
            keywords: ["exhilarat", "awe", "dramatic", "thrilling fury", "urgent", "alarm", "grave", "grim precision", "sober"],
          },
          {
            point: "Contrasts human emotional experiences: Text A’s cheerful communal resilience ('grinned') versus Text B’s anxious technological warning and disrupted essential services ('emergency alerts', 'clinics flood').",
            keywords: ["resilience", "cheerful", "grinned", "anxious", "disrupt", "emergency", "clinics", "vulnerable", "stress"],
          },
          {
            point: "Contrasts urban impact & framing: Text A treats rain as a passing sensory spectacle rolling harmlessly 'out to sea', whereas Text B indicts overwhelmed ageing infrastructure ('drains choke', 'Victorian concrete') under climate change.",
            keywords: ["spectacle", "passing", "infrastructure", "overwhelm", "drains choke", "climate", "outdated", "systemic"],
          },
          {
            point: "Embeds crisp 1–3 word micro-quotations smoothly while paraphrasing core arguments accurately in own words.",
            keywords: ["cannon fire", "bamboo hats", "veranda", "thrilling fury", "grim precision", "stark reminder", "drains choke", "swallow", "clinics flood", "emergency alerts"],
          },
        ],
        modelAnswer:
          "Although both extracts depict the sudden, overwhelming force of urban downpours, their attitudes, tones, and civic framing diverge sharply across a century. On the axis of tone, Text A adopts an exhilarated, awestruck voice — using dramatic sensory comparisons ('cannon fire', 'thrilling fury') to celebrate the storm as a magnificent passing spectacle rolling harmlessly away. Conversely, Text B writes in a grave, urgent tone ('grim precision', 'stark reminder'), stripping away romantic drama to sound an alarm over climate instability. Human reactions split just as starkly: whereas Text A glimpses cheerful resilience as soaked workers 'grinned' beneath 'bamboo hats', Text B highlights modern vulnerability as 'emergency alerts' buzz and 'clinics flood'. Finally, in terms of urban impact, while Text A’s promenade simply endures noisy rain on a 'veranda roof', Text B exposes systemic failure as 'drains choke', warning that ageing infrastructure cannot 'swallow' intensifying modern rainfall.",
        commonError:
          "Writing a summary of 1912 weather followed by a disconnected paragraph on 2025 flooding without comparing tones, human reactions, and urban infrastructure inside integrated paragraphs.",
      },
    ],
  },
];
