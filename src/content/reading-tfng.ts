import type { Lesson } from "@/types";

export const readingTfngLessons: Lesson[] = [
  {
    slug: "tfng-factual-traps",
    unitSlug: "reading",
    title: "True / False / Not Given",
    studyTip: {
      title: "How to beat TFNG traps",
      bullets: [
        "TRUE means the passage states the same idea—usually using synonyms or paraphrases, not identical words.",
        "FALSE requires a direct contradiction in the text (watch out for shifted quantifiers like 'all', 'only', or 'every').",
        "NOT GIVEN often hides inside plausible comparisons ('more than', 'faster than') where both items appear in the text, yet no comparison is made.",
      ],
    },
    questions: [
      {
        id: "tfng-01",
        type: "tfng",
        mode: "tfng",
        difficulty: "foundation",
        skillTag: "Synonym Paraphrase",
        passageTitle: "Acoustic Mapping in Coral Reefs",
        passage:
          "Healthy coral reefs are surprisingly noisy environments, filled with the snapping of shrimp and the low-frequency calls of reef fish. Marine biologists have discovered that drifting fish larvae rely on these underwater soundscapes to locate suitable habitats after weeks in the open ocean. When a reef becomes bleached and degraded, its acoustic output drops sharply, making it far less likely that young fish will settle there and assist in natural recovery.",
        evidenceQuote:
          "drifting fish larvae rely on these underwater soundscapes to locate suitable habitats after weeks in the open ocean.",
        prompt:
          "Immature fish use sounds produced by coral reefs to find places to live.",
        answer: "TRUE",
        hints: [
          "Look for synonyms of 'immature fish' and 'places to live' in the middle sentence.",
          "'Drifting fish larvae' paraphrases 'immature fish', and 'locate suitable habitats' paraphrases 'find places to live'.",
        ],
        explanation:
          "TRUE. The passage states that 'drifting fish larvae rely on these underwater soundscapes to locate suitable habitats,' which directly paraphrases the statement.",
      },
      {
        id: "tfng-02",
        type: "tfng",
        mode: "tfng",
        difficulty: "band-7",
        skillTag: "Unmentioned Comparison",
        passageTitle: "Self-Healing Roman Concrete",
        passage:
          "Modern Portland cement structures exposed to seawater frequently deteriorate within decades, whereas many coastal harbours constructed by Roman engineers remain intact after two millennia. Recent microscopic analysis revealed tiny white nodules of quicklime embedded throughout ancient Roman mortar. When hairline cracks allow moisture to seep inside, these lime fragments dissolve and recrystallise, sealing fissures before saltwater can weaken the structure.",
        evidenceQuote:
          "many coastal harbours constructed by Roman engineers remain intact after two millennia.",
        prompt:
          "Ancient Roman mortar was cheaper to manufacture than modern Portland cement.",
        answer: "NOT GIVEN",
        hints: [
          "Both Roman mortar and modern Portland cement are mentioned—check whether the passage ever discusses their production cost.",
          "The passage compares durability in seawater, not manufacturing expenses.",
        ],
        explanation:
          "NOT GIVEN. Although both materials are compared in terms of longevity in seawater, the text contains zero information about their cost to produce.",
      },
      {
        id: "tfng-03",
        type: "tfng",
        mode: "tfng",
        difficulty: "band-7",
        skillTag: "Quantifier Contradiction",
        passageTitle: "Indoor Vertical Farming Economics",
        passage:
          "Stacked indoor farms use up to 95 percent less water than conventional open-field agriculture and can operate year-round regardless of local weather. However, because artificial lighting and climate control demand substantial electricity, commercial vertical facilities currently focus almost exclusively on fast-growing, high-margin crops such as herbs and leafy greens rather than staple grains like wheat or rice.",
        evidenceQuote:
          "commercial vertical facilities currently focus almost exclusively on fast-growing, high-margin crops such as herbs and leafy greens rather than staple grains like wheat or rice.",
        prompt:
          "Commercial vertical farms now produce large quantities of staple crops such as wheat and rice.",
        answer: "FALSE",
        hints: [
          "Read the second sentence carefully, especially the phrase starting with 'rather than'.",
          "The text explicitly says these facilities focus on herbs and leafy greens instead of staple grains.",
        ],
        explanation:
          "FALSE. The passage directly contradicts the statement by explaining that commercial vertical farms focus on herbs and leafy greens 'rather than staple grains like wheat or rice.'",
      },
      {
        id: "tfng-04",
        type: "tfng",
        mode: "tfng",
        difficulty: "band-8-plus",
        skillTag: "Cause & Limitation",
        passageTitle: "Urban Tree Canopies and Microclimates",
        passage:
          "Street trees lower daytime pavement temperatures both by casting shade and by releasing moisture through transpiration. A multi-city survey in southern Europe found that tree-lined boulevards were on average three degrees cooler at midday than adjacent treeless avenues. Even so, researchers cautioned that planting non-native species without adequate irrigation can actually strain municipal water supplies during prolonged summer droughts.",
        evidenceQuote:
          "planting non-native species without adequate irrigation can actually strain municipal water supplies during prolonged summer droughts.",
        prompt:
          "All tree-planting initiatives in southern European cities have reduced municipal water demand.",
        answer: "FALSE",
        hints: [
          "Pay attention to the extreme qualifier 'All' and check the final sentence starting with 'Even so'.",
          "The researchers warn that certain non-native plantings can strain water supplies rather than reduce demand.",
        ],
        explanation:
          "FALSE. The text contradicts the sweeping claim 'All ... have reduced water demand' by noting that poorly irrigated non-native species can strain municipal water supplies during droughts.",
      },
      {
        id: "tfng-05",
        type: "tfng",
        mode: "tfng",
        difficulty: "band-8-plus",
        skillTag: "Unstated Future Prediction",
        passageTitle: "Passive Solar Desalination",
        passage:
          "Engineers at a coastal research institute have tested a compact desalination unit that operates entirely on passive sunlight without mechanical pumps. In earlier prototypes, salt crystals rapidly clogged the evaporation membranes, halting water output within hours. By redesigning the internal channels to mimic natural ocean convection currents, the team kept salt circulating back into the brine tank, allowing a desktop-sized module to run continuously for a full week.",
        evidenceQuote:
          "allowing a desktop-sized module to run continuously for a full week.",
        prompt:
          "The research institute plans to supply full-scale desalination units to island communities within two years.",
        answer: "NOT GIVEN",
        hints: [
          "Check if the passage mentions any commercialisation timeline or island communities.",
          "Only a desktop-sized lab test lasting one week is described.",
        ],
        explanation:
          "NOT GIVEN. The passage describes a week-long test of a desktop-sized prototype, with no mention of future deployment plans, timelines, or island communities.",
      },
      {
        id: "tfng-06",
        type: "tfng",
        mode: "tfng",
        difficulty: "foundation",
        skillTag: "Historical Sequence",
        passageTitle: "Early Mechanical Clocks in Medieval Towns",
        passage:
          "Before the late thirteenth century, European towns relied largely on sundials and water clocks, both of which struggled during cloudy winters or freezing temperatures. When weight-driven mechanical clocks began appearing in cathedral towers around 1280, they initially had no hands or dials at all; instead, they struck a bell on the hour to regulate market trading and civic meetings.",
        evidenceQuote:
          "they initially had no hands or dials at all; instead, they struck a bell on the hour to regulate market trading and civic meetings.",
        prompt:
          "The earliest tower clocks in medieval Europe displayed the time using painted dials.",
        answer: "FALSE",
        hints: [
          "Check how the earliest weight-driven tower clocks indicated the hour.",
          "The text explicitly says they 'initially had no hands or dials at all'.",
        ],
        explanation:
          "FALSE. The passage directly contradicts the statement by noting that early tower clocks had no hands or dials and instead rang a bell.",
      },
      {
        id: "tfng-07",
        type: "tfng",
        mode: "tfng",
        difficulty: "band-7",
        skillTag: "Paraphrased Discovery",
        passageTitle: "Mycorrhizal Networks Beneath Forests",
        passage:
          "Thread-like fungi known as mycorrhizae wrap around tree roots and extend far into surrounding soil, absorbing phosphorus and nitrogen that roots alone cannot easily reach. In return, host trees supply the fungi with sugars generated through photosynthesis. Isotopic tracing experiments have shown that carbon molecules can even travel from mature canopy trees through shared fungal strands to shaded saplings nearby.",
        evidenceQuote:
          "carbon molecules can even travel from mature canopy trees through shared fungal strands to shaded saplings nearby.",
        prompt:
          "Older trees are able to pass carbon to younger trees via underground fungal connections.",
        answer: "TRUE",
        hints: [
          "Match 'older trees' and 'younger trees' to phrases in the last sentence.",
          "'Mature canopy trees' = older trees; 'shaded saplings' = younger trees.",
        ],
        explanation:
          "TRUE. The final sentence states that carbon molecules can move from mature canopy trees through shared fungal strands to shaded saplings.",
      },
      {
        id: "tfng-08",
        type: "tfng",
        mode: "tfng",
        difficulty: "band-8-plus",
        skillTag: "Unmentioned Causation",
        passageTitle: "Acoustic Baffles in Open-Plan Offices",
        passage:
          "Surveys of open-plan workplaces consistently show that overheard conversations disrupt concentration far more than steady background hum from ventilation units. Several architecture studios have begun installing ceiling baffles made from recycled wool felt, which absorb mid-frequency speech sounds without requiring floor-to-ceiling partitions.",
        evidenceQuote:
          "installing ceiling baffles made from recycled wool felt, which absorb mid-frequency speech sounds without requiring floor-to-ceiling partitions.",
        prompt:
          "Recycled wool baffles are more effective at blocking speech than solid glass walls.",
        answer: "NOT GIVEN",
        hints: [
          "Does the passage ever mention solid glass walls or compare baffles against them?",
        ],
        explanation:
          "NOT GIVEN. The text states that wool baffles absorb speech without requiring partitions, but never mentions or compares them with solid glass walls.",
      },
    ],
  },
  {
    slug: "ynng-writer-views",
    unitSlug: "reading",
    title: "Yes / No / Not Given",
    studyTip: {
      title: "Spotting the writer's voice",
      bullets: [
        "YES / NO / NOT GIVEN tests the writer's opinions or claims—not just neutral background facts.",
        "Separate what the writer quotes from others ('critics argue', 'proponents claim') from what the writer endorses ('yet', 'in reality', 'it is doubtful').",
        "If the writer presents a topic without taking a stance on the specific point in the statement, choose NOT GIVEN.",
      ],
    },
    questions: [
      {
        id: "ynng-01",
        type: "tfng",
        mode: "ynng",
        difficulty: "foundation",
        skillTag: "Author's Evaluation",
        passageTitle: "The Illusion of Algorithmic Discovery",
        passage:
          "Streaming platforms frequently boast that their recommendation engines expose audiences to unfamiliar artists and niche documentaries. In practice, however, these systems are tuned to minimise the risk that a user will close the app. Consequently, they tend to serve slight variations on what viewers already favour, quietly narrowing cultural curiosity under the guise of personalisation.",
        evidenceQuote:
          "they tend to serve slight variations on what viewers already favour, quietly narrowing cultural curiosity under the guise of personalisation.",
        prompt:
          "The writer believes recommendation algorithms genuinely broaden most users' cultural tastes.",
        answer: "NO",
        hints: [
          "Compare the platforms' boast in sentence 1 with the writer's own judgement starting with 'In practice, however'.",
          "The writer says algorithms are 'quietly narrowing cultural curiosity'.",
        ],
        explanation:
          "NO. The claim about exposing audiences to unfamiliar work belongs to the streaming platforms; the writer directly rejects it, arguing that algorithms narrow cultural curiosity.",
      },
      {
        id: "ynng-02",
        type: "tfng",
        mode: "ynng",
        difficulty: "band-7",
        skillTag: "Balanced Nuance",
        passageTitle: "Rethinking the Four-Day Workweek",
        passage:
          "High-profile trials of the four-day workweek have reported impressive gains in staff morale alongside steady output in software and marketing firms. Yet it would be premature to treat these pilot schemes as a universal blueprint. Hospitals, transit networks, and small retail shops face fixed operating hours where cutting shifts without hiring additional staff is simply unworkable.",
        evidenceQuote:
          "Yet it would be premature to treat these pilot schemes as a universal blueprint.",
        prompt:
          "A shorter workweek cannot easily be applied in the same way across every industry.",
        answer: "YES",
        hints: [
          "Look at the sentence beginning with 'Yet' and the examples that follow.",
          "'Premature to treat ... as a universal blueprint' matches 'cannot easily be applied in the same way across every industry'.",
        ],
        explanation:
          "YES. The writer explicitly cautions against treating pilot schemes as a 'universal blueprint' and highlights sectors with fixed operating hours where the model is unworkable.",
      },
      {
        id: "ynng-03",
        type: "tfng",
        mode: "ynng",
        difficulty: "band-8-plus",
        skillTag: "Unexpressed Opinion",
        passageTitle: "Digital Archives and Museum Access",
        passage:
          "High-resolution 3D scanning has enabled national museums to publish thousands of fragile artefacts online, allowing students worldwide to inspect inscriptions that would be invisible behind display glass. While virtual collections cannot replicate the sensory presence of standing before an original sculpture, they dramatically expand who can participate in historical scholarship.",
        evidenceQuote:
          "While virtual collections cannot replicate the sensory presence of standing before an original sculpture, they dramatically expand who can participate in historical scholarship.",
        prompt:
          "The writer thinks governments should reduce funding for physical museum buildings in favour of online archives.",
        answer: "NOT GIVEN",
        hints: [
          "Does the writer ever discuss government budgets or cutting funding for physical museums?",
          "The passage weighs sensory experience against scholarly access, without commenting on public funding priorities.",
        ],
        explanation:
          "NOT GIVEN. The writer praises the accessibility of digital archives and notes one limitation, but expresses no opinion on how governments should allocate museum funding.",
      },
      {
        id: "ynng-04",
        type: "tfng",
        mode: "ynng",
        difficulty: "band-8-plus",
        skillTag: "Writer's Recommendation",
        passageTitle: "Rewilding Urban Parks",
        passage:
          "Replacing neatly mown park lawns with native wildflower meadows can feel unsettling to residents accustomed to manicured greenery. City planners often underestimate how strongly visual order signals care and safety to the public. Rather than abandoning maintenance altogether, councils should frame wild patches with mown borders and clear signage explaining their ecological role.",
        evidenceQuote:
          "Rather than abandoning maintenance altogether, councils should frame wild patches with mown borders and clear signage explaining their ecological role.",
        prompt:
          "Local authorities should combine rewilded park areas with visible signs of deliberate care.",
        answer: "YES",
        hints: [
          "Look at the writer's proposal in the final sentence ('councils should...').",
          "Mown borders and clear signage are examples of visible, deliberate care.",
        ],
        explanation:
          "YES. The writer explicitly recommends framing wild patches with mown borders and explanatory signage rather than leaving parks looking neglected.",
      },
      {
        id: "ynng-05",
        type: "tfng",
        mode: "ynng",
        difficulty: "band-7",
        skillTag: "Critical Caution",
        passageTitle: "Automated Essay Scoring in Education",
        passage:
          "Automated marking tools can return grammar feedback within seconds, freeing teachers from hours of repetitive proofreading. Nevertheless, reducing writing assessment to patterns an algorithm can count risks teaching students to mimic formulaic prose rather than develop original reasoning. Software should remain a drafting aid, never the final judge of thoughtful argument.",
        evidenceQuote:
          "Software should remain a drafting aid, never the final judge of thoughtful argument.",
        prompt:
          "The writer believes software should eventually replace human teachers when grading complex arguments.",
        answer: "NO",
        hints: [
          "Read the writer's concluding sentence carefully.",
        ],
        explanation:
          "NO. The writer directly opposes replacing human judgement, stating that software should remain a drafting aid and 'never the final judge of thoughtful argument.'",
      },
      {
        id: "ynng-06",
        type: "tfng",
        mode: "ynng",
        difficulty: "band-8-plus",
        skillTag: "Absent Preference",
        passageTitle: "The Appeal of Slow Rail Travel",
        passage:
          "High-speed rail lines across Europe and East Asia have transformed intercity journeys that once required a short-haul flight. Beyond lower emissions per passenger, travellers frequently remark on the comfort of arriving directly in a city centre without airport security queues. Yet cross-border ticketing remains fragmented, discouraging many would-be passengers from booking multi-country rail itineraries.",
        evidenceQuote:
          "cross-border ticketing remains fragmented, discouraging many would-be passengers from booking multi-country rail itineraries.",
        prompt:
          "The writer argues that European railways provide better onboard dining than East Asian trains.",
        answer: "NOT GIVEN",
        hints: [
          "Check if onboard dining or a comparison between European and East Asian service quality is mentioned anywhere.",
        ],
        explanation:
          "NOT GIVEN. Both regions are mentioned as having high-speed rail, but the writer says nothing about onboard dining or service comparisons between them.",
      },
    ],
  },
  {
    slug: "sentence-completion",
    unitSlug: "reading",
    title: "Sentence Completion",
    studyTip: {
      title: "Sentence Completion strategy",
      bullets: [
        "Always obey the word limit ('ONE WORD ONLY' or 'NO MORE THAN TWO WORDS') and copy exact spelling from the passage.",
        "Predict the grammar needed in the blank (noun, singular/plural, verb, adjective) before scanning the text.",
        "Expect the sentence around the blank to paraphrase the passage rather than repeat identical words.",
      ],
    },
    questions: [
      {
        id: "sc-01",
        type: "sentence-completion",
        difficulty: "foundation",
        skillTag: "Word-Limit Scanning",
        passageTitle: "How Bees Regulate Hive Temperature",
        passage:
          "Honeybee colonies keep their brood nest close to 35 degrees Celsius even during scorching summer afternoons. When temperatures climb too high, worker bees collect droplets of water from nearby ponds and spread them across the wax combs. Other workers then beat their wings rapidly near the entrance to speed up evaporation, cooling the interior air.",
        wordLimit: "NO MORE THAN ONE WORD AND/OR A NUMBER",
        beforeBlank: "To cool an overheated hive, worker bees carry",
        afterBlank: "back to the nest and spread it across the combs.",
        acceptedAnswers: ["water"],
        evidenceQuote:
          "worker bees collect droplets of water from nearby ponds and spread them across the wax combs.",
        prompt: "Complete the sentence using the passage.",
        hints: [
          "Scan for what worker bees gather and spread over the wax combs.",
          "Remember the limit is ONE WORD ONLY.",
        ],
        explanation:
          "The passage states that worker bees collect droplets of 'water' and spread them across the wax combs.",
      },
      {
        id: "sc-02",
        type: "sentence-completion",
        difficulty: "foundation",
        skillTag: "Paraphrase + Noun Fit",
        passageTitle: "Ancient Silk Road Relay Stations",
        passage:
          "Along arid stretches of Central Asia, medieval merchants relied on fortified roadside inns called caravanserais spaced roughly one day's camel march apart. Inside the high stone walls, travellers found fresh fodder for their animals, guarded storerooms for textiles and spices, and wells that supplied drinking water year-round.",
        wordLimit: "NO MORE THAN ONE WORD AND/OR A NUMBER",
        beforeBlank:
          "Caravanserais were built approximately a single day's journey apart by",
        afterBlank: "across dry regions of Central Asia.",
        acceptedAnswers: ["camel"],
        evidenceQuote:
          "spaced roughly one day's camel march apart.",
        prompt: "Complete the sentence using the passage.",
        hints: [
          "Look at the phrase 'roughly one day's ... march apart' in the first sentence.",
        ],
        explanation:
          "'One day's journey by camel' paraphrases 'one day's camel march apart'.",
      },
      {
        id: "sc-03",
        type: "sentence-completion",
        difficulty: "band-7",
        skillTag: "Two-Word Noun Phrase",
        passageTitle: "Biodegradable Packaging from Seaweed",
        passage:
          "Conventional food wrappers derived from petroleum can persist in landfills for centuries, whereas films pressed from red algae break down naturally in household compost within six weeks. Because seaweed grows rapidly in coastal waters without fertilisers or freshwater irrigation, packaging engineers view it as a promising renewable feedstock.",
        wordLimit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
        beforeBlank: "Unlike petroleum wrappers, film made from",
        afterBlank: "decomposes in home compost in six weeks.",
        acceptedAnswers: ["red algae", "seaweed"],
        evidenceQuote:
          "films pressed from red algae break down naturally in household compost within six weeks.",
        prompt: "Complete the sentence using the passage.",
        hints: [
          "Find the material mentioned right before 'break down naturally in household compost'.",
        ],
        explanation:
          "The passage directly states that films pressed from 'red algae' break down in household compost within six weeks.",
      },
      {
        id: "sc-04",
        type: "sentence-completion",
        difficulty: "band-7",
        skillTag: "Scientific Process Detail",
        passageTitle: "Why Violin Wood Matters",
        passage:
          "Luthiers have prized high-altitude Alpine spruce for violin soundboards since the seventeenth century. Short mountain summers force the trees to grow slowly, producing narrow, uniform annual rings. This dense yet lightweight grain structure allows vibrations from the strings to travel evenly across the instrument's top plate.",
        wordLimit: "NO MORE THAN ONE WORD AND/OR A NUMBER",
        beforeBlank:
          "Brief summer growing seasons in the Alps cause spruce trees to develop tight",
        afterBlank: "that conduct sound evenly.",
        acceptedAnswers: ["rings"],
        evidenceQuote:
          "Short mountain summers force the trees to grow slowly, producing narrow, uniform annual rings.",
        prompt: "Complete the sentence using the passage.",
        hints: [
          "'Brief summer growing seasons' paraphrases 'Short mountain summers', and 'tight' paraphrases 'narrow'.",
        ],
        explanation:
          "Short mountain summers produce narrow, uniform annual 'rings' in Alpine spruce.",
      },
      {
        id: "sc-05",
        type: "sentence-completion",
        difficulty: "band-8-plus",
        skillTag: "Cause & Material",
        passageTitle: "Permeable Pavements in Flood-Prone Cities",
        passage:
          "Impermeable asphalt streets funnel heavy rain straight into storm sewers, often overwhelming urban drains during cloudbursts. By replacing conventional surfaces with porous concrete laid over crushed gravel beds, planners enable rainwater to filter slowly into underlying soil, reducing peak street flooding and replenishing local groundwater.",
        wordLimit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
        beforeBlank:
          "Porous concrete is installed on top of layers of",
        afterBlank: "so that rainwater can drain gradually into the ground.",
        acceptedAnswers: ["crushed gravel", "gravel", "gravel beds"],
        evidenceQuote:
          "porous concrete laid over crushed gravel beds, planners enable rainwater to filter slowly into underlying soil",
        prompt: "Complete the sentence using the passage.",
        hints: [
          "'Installed on top of' paraphrases 'laid over'. Check the words immediately after 'laid over'.",
        ],
        explanation:
          "The text states that porous concrete is 'laid over crushed gravel beds'—so 'crushed gravel' fits both the grammar ('layers of ___') and the two-word limit.",
      },
      {
        id: "sc-06",
        type: "sentence-completion",
        difficulty: "band-8-plus",
        skillTag: "Historical Evidence",
        passageTitle: "Reading Ancient Papyrus Scrolls Without Opening Them",
        passage:
          "Hundreds of papyrus scrolls buried by the eruption of Mount Vesuvius were carbonised into fragile charcoal cylinders that crumble if unrolled by hand. Recently, computer scientists combined high-energy X-ray scans with machine-learning models trained to detect subtle ink textures, enabling scholars to read entire columns of Greek philosophy without physically unwrapping a single scroll.",
        wordLimit: "NO MORE THAN ONE WORD AND/OR A NUMBER",
        beforeBlank:
          "Volcanic heat turned the buried scrolls into brittle cylinders of",
        afterBlank: "that break apart when handled.",
        acceptedAnswers: ["charcoal"],
        evidenceQuote:
          "buried by the eruption of Mount Vesuvius were carbonised into fragile charcoal cylinders that crumble if unrolled by hand.",
        prompt: "Complete the sentence using the passage.",
        hints: [
          "'Brittle' paraphrases 'fragile', and 'break apart' paraphrases 'crumble'.",
        ],
        explanation:
          "The passage says the buried scrolls were carbonised into fragile 'charcoal' cylinders.",
      },
    ],
  },
  {
    slug: "matching-headings",
    unitSlug: "reading",
    title: "Matching Headings",
    studyTip: {
      title: "Matching Headings strategy",
      bullets: [
        "Read the whole paragraph for its central purpose—don't pick a heading just because it repeats one isolated word from a minor example.",
        "Pay special attention to the opening topic sentence AND any turning point ('However', 'Yet', 'In contrast') that shifts the paragraph's main focus.",
        "Eliminate headings that are too narrow (only one detail) or too broad (ideas not in the paragraph).",
      ],
    },
    questions: [
      {
        id: "mh-01",
        type: "matching-headings",
        difficulty: "foundation",
        skillTag: "Main Idea vs. Detail",
        passageTitle: "The Rise of Night Trains in Europe",
        paragraphLabel: "Paragraph A",
        paragraph:
          "For nearly two decades after budget airlines expanded across Europe in the late 1990s, overnight sleeper trains steadily vanished from national timetables. High track-access charges, ageing carriages, and the cost of staffing trains across multiple borders led several state rail operators to cancel long-running routes altogether.",
        evidenceQuote:
          "overnight sleeper trains steadily vanished from national timetables.",
        prompt: "Choose the most suitable heading for Paragraph A.",
        headings: [
          { id: "i", text: "Why overnight rail services went into decline" },
          { id: "ii", text: "Plans to build faster sleeper carriages" },
          { id: "iii", text: "Environmental advantages of rail over aviation" },
          { id: "iv", text: "How passengers book cross-border tickets" },
          { id: "v", text: "A comparison of airline and train ticket prices" },
        ],
        answerId: "i",
        hints: [
          "Focus on the overall point: why did sleeper trains disappear from timetables?",
          "Budget airlines, track fees, ageing carriages, and staffing costs are all reasons for that decline.",
        ],
        explanation:
          "Heading i captures the entire paragraph: it explains the economic and operational factors behind the decline of European sleeper trains.",
      },
      {
        id: "mh-02",
        type: "matching-headings",
        difficulty: "foundation",
        skillTag: "Turning-Point Focus",
        passageTitle: "Rethinking Urban Playgrounds",
        paragraphLabel: "Paragraph B",
        paragraph:
          "Standardised playgrounds with bright plastic slides and rubber safety mats were designed in the late twentieth century primarily to reduce lawsuits over minor scrapes. Yet developmental psychologists now argue that overly predictable play spaces deprive children of chances to assess risk, negotiate rules with peers, and build physical confidence.",
        evidenceQuote:
          "Yet developmental psychologists now argue that overly predictable play spaces deprive children of chances to assess risk, negotiate rules with peers, and build physical confidence.",
        prompt: "Choose the most suitable heading for Paragraph B.",
        headings: [
          { id: "i", text: "Materials used to manufacture modern slides" },
          { id: "ii", text: "Unexpected drawbacks of risk-free playground design" },
          { id: "iii", text: "How parents supervise children in public parks" },
          { id: "iv", text: "Rising municipal budgets for park construction" },
          { id: "v", text: "Safety regulations introduced in primary schools" },
        ],
        answerId: "ii",
        hints: [
          "Notice the pivot word 'Yet' in the second sentence—what is the writer's main critique?",
        ],
        explanation:
          "Heading ii summarizes the paragraph's core point: playgrounds engineered to remove all risk can unintentionally hinder children's development.",
      },
      {
        id: "mh-03",
        type: "matching-headings",
        difficulty: "band-7",
        skillTag: "Avoiding Example Traps",
        passageTitle: "Biomimicry in Architecture",
        paragraphLabel: "Paragraph C",
        paragraph:
          "Rather than relying on energy-hungry air conditioners, architects in hot climates increasingly study how desert organisms stay cool. In Harare, Zimbabwe, an office complex modelled on the self-ventilating mounds of African termites draws cool night air into hollow concrete floors and vents warm air through rooftop chimneys, cutting cooling energy use by roughly ninety percent.",
        evidenceQuote:
          "architects in hot climates increasingly study how desert organisms stay cool.",
        prompt: "Choose the most suitable heading for Paragraph C.",
        headings: [
          { id: "i", text: "The lifespan of concrete buildings in Africa" },
          { id: "ii", text: "Applying natural cooling strategies to building design" },
          { id: "iii", text: "Why termite colonies migrate during dry seasons" },
          { id: "iv", text: "Government subsidies for office air conditioning" },
          { id: "v", text: "Problems with rooftop ventilation systems" },
        ],
        answerId: "ii",
        hints: [
          "The Zimbabwe office building is one example—what broader theme does it illustrate?",
        ],
        explanation:
          "Heading ii captures the main idea: adapting cooling mechanisms from nature (biomimicry) to design low-energy buildings. Heading iii is a classic detail trap.",
      },
      {
        id: "mh-04",
        type: "matching-headings",
        difficulty: "band-7",
        skillTag: "Method & Process",
        passageTitle: "Tracking Whale Migrations from Space",
        paragraphLabel: "Paragraph D",
        paragraph:
          "Counting marine mammals across vast polar oceans by aircraft is costly, weather-dependent, and risky for survey crews. Researchers now combine ultra-high-resolution satellite imagery with automated detection software that scans thousands of square kilometres of sea surface in hours, flagging distinctive splashes and body silhouettes for marine biologists to verify.",
        evidenceQuote:
          "Researchers now combine ultra-high-resolution satellite imagery with automated detection software that scans thousands of square kilometres of sea surface in hours",
        prompt: "Choose the most suitable heading for Paragraph D.",
        headings: [
          { id: "i", text: "Seasonal changes in whale feeding habits" },
          { id: "ii", text: "A faster, remote method for monitoring ocean wildlife" },
          { id: "iii", text: "International bans on commercial whaling" },
          { id: "iv", text: "Training pilots for Arctic weather conditions" },
          { id: "v", text: "Why satellite cameras fail during winter storms" },
        ],
        answerId: "ii",
        hints: [
          "Contrast the slow, costly aircraft method in sentence 1 with the new technology in sentence 2.",
        ],
        explanation:
          "Heading ii matches the paragraph's focus on replacing aerial surveys with satellite imagery and automated software to monitor marine mammals.",
      },
      {
        id: "mh-05",
        type: "matching-headings",
        difficulty: "band-8-plus",
        skillTag: "Nuanced Debate",
        passageTitle: "Seed Vaults and Crop Diversity",
        paragraphLabel: "Paragraph E",
        paragraph:
          "Deep-freeze seed vaults safeguard backup copies of thousands of crop varieties against wars, floods, and power failures. Agronomists caution, however, that frozen seeds stop evolving while pests, fungal diseases, and regional climates keep changing. True food security therefore depends equally on farmers continuing to grow and adapt diverse local varieties in living fields.",
        evidenceQuote:
          "True food security therefore depends equally on farmers continuing to grow and adapt diverse local varieties in living fields.",
        prompt: "Choose the most suitable heading for Paragraph E.",
        headings: [
          { id: "i", text: "How freezing temperatures damage rare grains" },
          { id: "ii", text: "Why cold storage alone cannot guarantee agricultural resilience" },
          { id: "iii", text: "The cost of constructing underground bunkers" },
          { id: "iv", text: "New chemical pesticides developed for staple crops" },
          { id: "v", text: "A history of global seed-exchange treaties" },
        ],
        answerId: "ii",
        hints: [
          "What is the limitation of seed vaults, and why do agronomists say living fields are still essential?",
        ],
        explanation:
          "Heading ii captures the exact balance: seed vaults are valuable backups, yet frozen seeds cannot co-evolve with changing climates and pests, so cold storage alone is insufficient.",
      },
      {
        id: "mh-06",
        type: "matching-headings",
        difficulty: "band-8-plus",
        skillTag: "Economic Shift",
        passageTitle: "The Second Life of Electric Vehicle Batteries",
        paragraphLabel: "Paragraph F",
        paragraph:
          "When an electric car battery drops to around seventy-five percent of its original capacity, it no longer delivers the driving range most motorists expect. Rather than shredding the pack immediately for raw metals, utility companies increasingly link retired vehicle batteries together in stationary containers to store midday solar electricity and stabilise neighbourhood grids during evening peaks.",
        evidenceQuote:
          "utility companies increasingly link retired vehicle batteries together in stationary containers to store midday solar electricity and stabilise neighbourhood grids during evening peaks.",
        prompt: "Choose the most suitable heading for Paragraph F.",
        headings: [
          { id: "i", text: "Why motorists hesitate to buy used electric cars" },
          { id: "ii", text: "Repurposing ageing car batteries for grid energy storage" },
          { id: "iii", text: "Mining shortages affecting lithium battery factories" },
          { id: "iv", text: "How fast chargers reduce battery lifespan" },
          { id: "v", text: "Safety rules for transporting hazardous metals" },
        ],
        answerId: "ii",
        hints: [
          "Look at what utility companies do with batteries after they are too weak for cars.",
        ],
        explanation:
          "Heading ii directly summarizes the paragraph: giving retired EV batteries a second life storing solar power for local electricity grids.",
      },
    ],
  },
  {
    slug: "reading-multiple-choice",
    unitSlug: "reading",
    title: "Multiple Choice",
    studyTip: {
      title: "How to handle IELTS Reading Multiple Choice",
      bullets: [
        "Read the question stem first and notice what it actually asks: writer's purpose ('What is the writer doing?'), rhetorical example ('mentions X to make the point that'), or phrase reference.",
        "Eliminate distractors that borrow words from the passage but twist the scope, reverse the cause, or reflect a view the writer rejects.",
        "The correct choice almost always paraphrases the writer's underlying idea rather than repeating exact phrases from the text.",
      ],
    },
    questions: [
      {
        id: "rmcq-01",
        type: "reading-mcq",
        difficulty: "band-7",
        skillTag: "Writer's Purpose",
        passageTitle: "Artificial Night Light and Bird Migration",
        passage:
          "Public campaigns to protect nocturnal migratory birds have understandably concentrated on dramatic collisions with illuminated glass skyscrapers in financial districts. Yet multi-year carcass counts across suburban corridors tell a less photogenic story. Low-rise office parks, sports pitches, and ordinary brightly lit house windows collectively account for an even larger share of disoriented birds drawn off course each autumn. Focusing regulations solely on downtown towers therefore leaves the broader landscape of light hazards largely untouched.",
        evidenceQuote:
          "Low-rise office parks, sports pitches, and ordinary brightly lit house windows collectively account for an even larger share of disoriented birds drawn off course each autumn.",
        prompt: "What is the writer doing in this paragraph?",
        choices: [
          {
            id: "a",
            text: "predicting a decline in nocturnal bird populations",
          },
          {
            id: "b",
            text: "outlining how architects design bird-safe glass facades",
          },
          {
            id: "c",
            text: "addressing a misconception about where collision risks are concentrated",
          },
          {
            id: "d",
            text: "comparing autumn and spring migration routes across cities",
          },
        ],
        answerId: "c",
        hints: [
          "Notice the contrast introduced by 'Yet' in the second sentence.",
          "People assume skyscrapers are the main hazard, whereas the writer shows low-rise and residential lighting causes an even greater share.",
        ],
        explanation:
          "C is correct. The writer challenges the common assumption that downtown skyscrapers are the primary threat by showing that ordinary low-rise buildings and house windows cause an even larger share of collisions.",
      },
      {
        id: "rmcq-02",
        type: "reading-mcq",
        difficulty: "band-7",
        skillTag: "Writer's Emphasis",
        passageTitle: "Mountain Irrigation Networks",
        passage:
          "High in semi-arid mountain basins, stone-lined channels have carried glacial meltwater to terraced fields for more than six centuries. What fascinates anthropologists is not merely the stonework itself, but the intricate social code that kept the water flowing through droughts and political upheavals. Village assemblies revised allocation schedules whenever snowpack shrank, rotated maintenance labour among households, and imposed fines on anyone who tapped a canal out of turn. Modern concrete pipelines built without those local rules have frequently fallen into disrepair within a single decade.",
        evidenceQuote:
          "Village assemblies revised allocation schedules whenever snowpack shrank, rotated maintenance labour among households, and imposed fines on anyone who tapped a canal out of turn.",
        prompt:
          "When discussing mountain irrigation channels, the writer stresses",
        choices: [
          {
            id: "a",
            text: "how community governance rules sustained the system over centuries.",
          },
          {
            id: "b",
            text: "why stone-lined canals leak less water than modern concrete pipes.",
          },
          {
            id: "c",
            text: "the increasing scarcity of glacial meltwater in recent decades.",
          },
          {
            id: "d",
            text: "how political authorities financed large-scale terraced farming.",
          },
        ],
        answerId: "a",
        hints: [
          "Look at the sentence beginning 'What fascinates anthropologists is not merely...'.",
          "The emphasis is on the 'intricate social code' and local village rules rather than construction materials alone.",
        ],
        explanation:
          "A is correct. The writer explicitly shifts attention away from the stonework to stress the community governance—revised schedules, shared maintenance, and local fines—that kept the channels working for centuries.",
      },
      {
        id: "rmcq-03",
        type: "reading-mcq",
        difficulty: "band-8-plus",
        skillTag: "Rhetorical Example",
        passageTitle: "Coordination Without Micromanagement",
        passage:
          "Management textbooks often assume that complex, time-critical tasks break down unless a supervisor issues step-by-step directives. Experienced practitioners know otherwise. Watch a professional symphony orchestra during a live concerto: although the conductor sets the overall tempo and phrasing, string and wind players constantly adjust intonation, volume, and timing by reading subtle breaths and bow movements from neighbours several metres away. Similar horizontal awareness allows surgical teams and air-traffic crews to respond faster than any strict chain of command could permit.",
        evidenceQuote:
          "string and wind players constantly adjust intonation, volume, and timing by reading subtle breaths and bow movements from neighbours several metres away.",
        prompt:
          "The writer mentions symphony orchestras to make the point that",
        choices: [
          {
            id: "a",
            text: "creative professions rely less on discipline than technical industries.",
          },
          {
            id: "b",
            text: "leaders have little influence once a skilled team begins working.",
          },
          {
            id: "c",
            text: "physical proximity is essential for preventing workplace mistakes.",
          },
          {
            id: "d",
            text: "skilled groups can synchronise smoothly through peer cues rather than constant orders.",
          },
        ],
        answerId: "d",
        hints: [
          "Check what claim the orchestra example is used to disprove in sentence 1.",
          "The musicians still have a conductor, so B is too extreme; look for the option about mutual adjustment.",
        ],
        explanation:
          "D is correct. The orchestra illustrates 'horizontal awareness'—skilled performers coordinating dynamically via mutual cues rather than waiting for step-by-step orders. B is a classic IELTS extreme trap because the conductor still sets overall tempo.",
      },
      {
        id: "rmcq-04",
        type: "reading-mcq",
        difficulty: "band-8-plus",
        skillTag: "Phrase Reference",
        passageTitle: "Reading Ancient Climate From Tree Rings",
        passage:
          "Annual growth rings in sub-arctic pines preserve a remarkable archive of past summers, yet interpreting them is far from straightforward. A single narrow ring might reflect a regional cooling trend, or it could merely record a localised insect outbreak, a brief spring frost, or competition from a neighbouring tree's canopy. Only by cross-dating hundreds of timber samples across an entire watershed can climatologists begin sifting out the noise and reconstructing genuine multi-decade temperature shifts.",
        evidenceQuote:
          "Only by cross-dating hundreds of timber samples across an entire watershed can climatologists begin sifting out the noise and reconstructing genuine multi-decade temperature shifts.",
        prompt:
          "The phrase 'sifting out the noise' refers to the task of",
        choices: [
          {
            id: "a",
            text: "filtering acoustic interference from automated forest sensors.",
          },
          {
            id: "b",
            text: "discarding timber samples that are too damaged to measure.",
          },
          {
            id: "c",
            text: "separating broad climate signals from isolated local disturbances.",
          },
          {
            id: "d",
            text: "reconciling conflicting historical records kept by early meteorologists.",
          },
        ],
        answerId: "c",
        hints: [
          "Read the sentence immediately before 'sifting out the noise' to see what the 'noise' represents.",
          "An insect outbreak, brief frost, or neighbouring tree are isolated local disturbances.",
        ],
        explanation:
          "C is correct. In context, 'the noise' refers to local, non-climatic disruptions (insects, frost, canopy competition) that must be separated from genuine watershed-wide temperature trends. A is a literal-meaning trap on the word 'noise'.",
      },
      {
        id: "rmcq-05",
        type: "reading-mcq",
        difficulty: "foundation",
        skillTag: "Writer's Purpose",
        passageTitle: "The Rise of Mycelium Materials",
        passage:
          "Beneath forest floors, thread-like fungal roots known as mycelium bind decaying leaves into dense, fibrous mats. Over the past decade, materials engineers have harnessed this biological network to grow an astonishing array of commercial products on agricultural waste. Moulded mycelium cushions now replace polystyrene foam inside electronics packaging; compressed sheets serve as fire-resistant acoustic panels in offices; treated mats mimic supple leather for handbags; and experimental builders are even testing lightweight fungal bricks for interior wall insulation.",
        evidenceQuote:
          "materials engineers have harnessed this biological network to grow an astonishing array of commercial products on agricultural waste.",
        prompt: "What is the writer doing in this paragraph?",
        choices: [
          {
            id: "a",
            text: "highlighting the range of uses for fungal-based materials",
          },
          {
            id: "b",
            text: "explaining why fungal bricks are stronger than conventional clay",
          },
          {
            id: "c",
            text: "describing consumer scepticism towards biodegradable products",
          },
          {
            id: "d",
            text: "assessing the environmental cost of growing mycelium at scale",
          },
        ],
        answerId: "a",
        hints: [
          "Look at the list in the second half of the paragraph: packaging, acoustic panels, handbags, and bricks.",
          "Why does the writer mention four completely different industries?",
        ],
        explanation:
          "A is correct. By listing packaging, office acoustic panels, leather alternatives, and wall insulation, the writer demonstrates the breadth ('an astonishing array') of applications for mycelium materials.",
      },
      {
        id: "rmcq-06",
        type: "reading-mcq",
        difficulty: "band-7",
        skillTag: "Writer's Evaluation",
        passageTitle: "Smart-City Sensor Platforms",
        passage:
          "Advocates of 'smart-city' infrastructure promise smoother traffic flow and lower energy bills once lampposts, waste bins, and bus stops are fitted with networked sensors. Yet several municipal technology officers have sounded a cautious note. Because most cities lack the engineering staff to build software in-house, they lease turnkey analytics platforms from private contractors. Once a city's transit signals and maintenance logs run inside a vendor's proprietary ecosystem, switching suppliers—or even auditing how automated decisions are reached—can become prohibitively expensive.",
        evidenceQuote:
          "Once a city's transit signals and maintenance logs run inside a vendor's proprietary ecosystem, switching suppliers—or even auditing how automated decisions are reached—can become prohibitively expensive.",
        prompt:
          "When discussing smart-city sensor networks, the writer",
        choices: [
          {
            id: "a",
            text: "specifies their probable origins.",
          },
          {
            id: "b",
            text: "points out a risk involved.",
          },
          {
            id: "c",
            text: "weighs up their visual pros and cons.",
          },
          {
            id: "d",
            text: "identifies the cities that adopted them first.",
          },
        ],
        answerId: "b",
        hints: [
          "Read from 'Yet several municipal technology officers have sounded a cautious note' to the end.",
          "Vendor lock-in and high auditing/switching costs represent a hazard or risk.",
        ],
        explanation:
          "B is correct. After briefly citing proponents' promises, the writer highlights a serious risk: cities outsourcing platforms can become trapped in costly proprietary systems they cannot easily audit or leave.",
      },
      {
        id: "rmcq-07",
        type: "reading-mcq",
        difficulty: "band-8-plus",
        skillTag: "Inference & Attitude",
        passageTitle: "The Trouble With Voluntary Carbon Offsets",
        passage:
          "A growing number of airlines and consumer brands now invite customers to tick a box and render their purchase 'carbon neutral' for a few extra dollars. Independent audits of major offset registries, however, have repeatedly found that a large proportion of forestry credits finance the protection of woodland that faced little realistic threat of logging in the first place. Meanwhile, the sponsoring companies continue expanding flights or manufacturing lines as usual, comforted by a spreadsheet entry that looks impressive in annual reports while leaving atmospheric carbon unchanged.",
        evidenceQuote:
          "comforted by a spreadsheet entry that looks impressive in annual reports while leaving atmospheric carbon unchanged.",
        prompt:
          "The writer suggests that many corporate carbon-neutral pledges may",
        choices: [
          {
            id: "a",
            text: "have failed to win support from environmentally conscious buyers.",
          },
          {
            id: "b",
            text: "be too expensive for smaller airlines to administer properly.",
          },
          {
            id: "c",
            text: "reflect a lack of scientific consensus on how forests store carbon.",
          },
          {
            id: "d",
            text: "create the appearance of climate action without actually cutting emissions.",
          },
        ],
        answerId: "d",
        hints: [
          "Focus on the final sentence: 'looks impressive in annual reports while leaving atmospheric carbon unchanged'.",
          "Which option paraphrases 'appearance on paper' versus 'no real reduction'?",
        ],
        explanation:
          "D is correct. The writer implies that flawed forestry offsets let firms boast about carbon neutrality on paper ('a spreadsheet entry that looks impressive') while continuing business as usual without reducing real emissions.",
      },
      {
        id: "rmcq-08",
        type: "reading-mcq",
        difficulty: "band-7",
        skillTag: "Overall Message",
        passageTitle: "Review: The Quiet Architecture of Civic Trust",
        passage:
          "In her concluding chapter, urban sociologist Ingrid Lindholm steps back from grand debates over national politics to examine the ordinary places where strangers briefly share space: branch libraries, shaded park benches, neighbourhood bakeries, and community tool sheds. Drawing on twelve years of fieldwork across six European towns, she argues that these unglamorous settings foster casual familiarity across age and income divides long before any formal policy intervention does. Without investing in such everyday meeting grounds, Lindholm concludes, even the best-funded social cohesion programmes struggle to take root.",
        evidenceQuote:
          "these unglamorous settings foster casual familiarity across age and income divides long before any formal policy intervention does.",
        prompt:
          "What does the reviewer suggest is the overall message of Lindholm's book?",
        choices: [
          {
            id: "a",
            text: "National governments should transfer all funding to local municipalities.",
          },
          {
            id: "b",
            text: "Everyday public spaces play a vital, often overlooked role in building community trust.",
          },
          {
            id: "c",
            text: "European towns preserve historic architecture more effectively than other regions.",
          },
          {
            id: "d",
            text: "Formal social cohesion programmes rarely deliver any measurable benefits.",
          },
        ],
        answerId: "b",
        hints: [
          "Summarise what libraries, park benches, and bakeries do in Lindholm's argument.",
          "Watch out for extreme claims in A ('all funding') and D ('rarely deliver any benefits').",
        ],
        explanation:
          "B is correct. The reviewer presents Lindholm's core thesis as the indispensable role of ordinary, unglamorous shared spaces in cultivating everyday familiarity and civic trust.",
      },
      {
        id: "rmcq-09",
        type: "reading-mcq",
        difficulty: "band-8-plus",
        skillTag: "Rhetorical Example",
        passageTitle: "How Infrastructure Rewires Everyday Life",
        passage:
          "New technologies rarely leave human routines intact once they scale beyond early enthusiasts. Consider nineteenth-century railway timetables. Until express trains began linking distant cities on tight schedules, almost every market town set its church clocks by local noon, meaning towns a hundred kilometres apart routinely disagreed by several minutes. To prevent collisions and missed connections, rail operators forced the adoption of standardised national time—an administrative convenience that quietly trained generations of citizens to divide work, meals, and leisure into uniform, clock-bound minutes.",
        evidenceQuote:
          "an administrative convenience that quietly trained generations of citizens to divide work, meals, and leisure into uniform, clock-bound minutes.",
        prompt:
          "The writer mentions nineteenth-century railway timetables to make the point that",
        choices: [
          {
            id: "a",
            text: "large-scale technical systems can profoundly reshape ordinary daily habits.",
          },
          {
            id: "b",
            text: "early railway passengers complained frequently about inaccurate church clocks.",
          },
          {
            id: "c",
            text: "national governments originally invented standardised time to regulate factories.",
          },
          {
            id: "d",
            text: "rural towns resisted rail expansion because it disrupted traditional market days.",
          },
        ],
        answerId: "a",
        hints: [
          "Read the opening topic sentence alongside the final clause about 'uniform, clock-bound minutes'.",
          "Why did the writer introduce railway timetables right after sentence 1?",
        ],
        explanation:
          "A is correct. The example illustrates the opening claim that scaled technologies transform everyday routines—railway timetables led to standardised time, restructuring how people organised work, meals, and leisure.",
      },
      {
        id: "rmcq-10",
        type: "reading-mcq",
        difficulty: "band-7",
        skillTag: "Writer's Purpose",
        passageTitle: "Rethinking Childhood Bilingualism",
        passage:
          "For much of the twentieth century, educational psychologists warned immigrant families that exposing toddlers to two languages simultaneously would overload developing minds and delay academic progress. That consensus began to crumble once researchers stopped comparing affluent monolingual pupils with under-resourced bilingual children and instead controlled for socioeconomic background. Studies over the past three decades have shown that bilingual children reach core language milestones at the same age as peers while frequently demonstrating stronger attentional control when switching between tasks.",
        evidenceQuote:
          "That consensus began to crumble once researchers stopped comparing affluent monolingual pupils with under-resourced bilingual children and instead controlled for socioeconomic background.",
        prompt: "What is the writer doing in this paragraph?",
        choices: [
          {
            id: "a",
            text: "outlining aspects of childhood speech that remain poorly understood",
          },
          {
            id: "b",
            text: "pinpointing a major shift in how experts understand bilingual development",
          },
          {
            id: "c",
            text: "summarising parents' anxieties about classroom immersion programmes",
          },
          {
            id: "d",
            text: "comparing the grammar systems of different immigrant languages",
          },
        ],
        answerId: "b",
        hints: [
          "Trace the timeline from 'For much of the twentieth century' to 'over the past three decades'.",
          "The paragraph describes how an old scientific consensus crumbled and was replaced by new findings.",
        ],
        explanation:
          "B is correct. The writer tracks a decisive shift in expert understanding—from earlier warnings of cognitive overload to properly controlled studies showing normal milestones and cognitive flexibility.",
      },
      {
        id: "rmcq-11",
        type: "reading-mcq",
        difficulty: "band-8-plus",
        skillTag: "Phrase Reference",
        passageTitle: "Re-examining Prehistoric Graves",
        passage:
          "When nineteenth-century antiquarians unearthed prehistoric graves containing spears or hunting blades, they almost automatically labelled the skeletons male, while bodies buried beside pottery or weaving tools were catalogued as female. Modern ancient-DNA sequencing and tooth-enamel protein analysis have begun to unravel those assumptions. Across sites from Scandinavia to the Andes, biological analyses have identified numerous women buried with hunting weaponry and men interred with domestic crafts, forcing archaeologists to revisit decades of museum labels.",
        evidenceQuote:
          "biological analyses have identified numerous women buried with hunting weaponry and men interred with domestic crafts, forcing archaeologists to revisit decades of museum labels.",
        prompt:
          "The phrase 'unravel those assumptions' refers to the task of",
        choices: [
          {
            id: "a",
            text: "recovering fragile woven textiles preserved inside ancient tombs.",
          },
          {
            id: "b",
            text: "proving that prehistoric artefacts were traded across continents.",
          },
          {
            id: "c",
            text: "questioning whether nineteenth-century grave goods were genuine.",
          },
          {
            id: "d",
            text: "overturning earlier interpretations shaped by rigid gender stereotypes.",
          },
        ],
        answerId: "d",
        hints: [
          "Check what 'those assumptions' refers back to in sentence 1.",
          "Antiquarians assumed weapons = male and pottery/weaving = female; DNA testing overturns that.",
        ],
        explanation:
          "D is correct. 'Those assumptions' refers to the nineteenth-century habit of assigning sex purely from modern gender stereotypes about weapons versus domestic tools, which DNA and protein analysis are overturning.",
      },
      {
        id: "rmcq-12",
        type: "reading-mcq",
        difficulty: "foundation",
        skillTag: "Writer's Suggestion",
        passageTitle: "The Economics of Open-Access Publishing",
        passage:
          "Moving academic journals from subscription paywalls to open-access publishing was hailed as a victory for global knowledge: clinicians, teachers, and independent scholars anywhere with an internet connection can now read newly published studies free of charge. Yet the shift has merely moved the financial gate rather than dismantling it. Many leading open-access journals charge authors several thousand dollars per accepted paper—a fee that wealthy laboratories absorb effortlessly, but one that routinely prices out researchers from lower-income institutions.",
        evidenceQuote:
          "Many leading open-access journals charge authors several thousand dollars per accepted paper—a fee that wealthy laboratories absorb effortlessly, but one that routinely prices out researchers from lower-income institutions.",
        prompt:
          "What does the writer suggest about open-access academic journals?",
        choices: [
          {
            id: "a",
            text: "They have eliminated almost all financial inequalities in scientific research.",
          },
          {
            id: "b",
            text: "They expand free readership while introducing steep cost barriers for many authors.",
          },
          {
            id: "c",
            text: "They attract fewer submissions from wealthy laboratories than subscription journals.",
          },
          {
            id: "d",
            text: "They are gradually returning to subscription paywalls to cover editorial costs.",
          },
        ],
        answerId: "b",
        hints: [
          "Notice the two-sided structure: sentence 1 gives the benefit for readers; sentences 2–3 give the barrier for authors.",
          "Look for the option that captures 'moved the financial gate rather than dismantling it'.",
        ],
        explanation:
          "B is correct. The writer acknowledges that open access frees readers from paywalls, yet stresses that high author-processing fees create a new financial barrier for researchers at less wealthy institutions.",
      },
      {
        id: "rmcq-13",
        type: "reading-mcq",
        difficulty: "band-7",
        skillTag: "Writer's Emphasis",
        passageTitle: "Life Around Deep-Sea Vents",
        passage:
          "Before 1977, biology textbooks taught a seemingly unbreakable rule: every complex ecosystem on Earth ultimately ran on solar energy captured by plants or algae. That certainty evaporated when a research submersible descended more than two kilometres to the pitch-black Galapagos Rift and beamed back images of giant tube worms, clams, and blind shrimp clustering around mineral-rich hydrothermal vents. Rather than relying on sunlight, bacteria inside these organisms oxidise hydrogen sulphide from volcanic vents to manufacture nutrients—proving that thriving ecosystems can exist in total darkness.",
        evidenceQuote:
          "That certainty evaporated when a research submersible descended more than two kilometres to the pitch-black Galapagos Rift and beamed back images of giant tube worms, clams, and blind shrimp clustering around mineral-rich hydrothermal vents.",
        prompt:
          "When discussing deep-sea hydrothermal vents, the writer stresses",
        choices: [
          {
            id: "a",
            text: "the technical difficulty of designing submersibles for deep dives.",
          },
          {
            id: "b",
            text: "the commercial potential of harvesting volcanic minerals from the seabed.",
          },
          {
            id: "c",
            text: "how their discovery overturned a long-standing principle of biology.",
          },
          {
            id: "d",
            text: "why blind shrimp outnumber clams around the Galapagos Rift.",
          },
        ],
        answerId: "c",
        hints: [
          "Look at the opening sentence ('a seemingly unbreakable rule') and the start of sentence 2 ('That certainty evaporated').",
          "The entire paragraph is framed around disproving the sunlight-only rule of life.",
        ],
        explanation:
          "C is correct. The writer frames the 1977 vent discovery specifically around how chemosynthetic ecosystems disproved the foundational assumption that all complex life depends on sunlight.",
      },
      {
        id: "rmcq-14",
        type: "reading-mcq",
        difficulty: "band-8-plus",
        skillTag: "Writer's Evaluation",
        passageTitle: "The Limits of Speed-Reading",
        passage:
          "Commercial speed-reading courses frequently advertise that clients can triple their reading pace without sacrificing understanding by training their eyes to take in whole paragraphs at a glance. Decades of eye-tracking research, however, point to a stubborn anatomical bottleneck: human vision resolves fine letter detail only within a narrow central zone spanning a few characters. When volunteers are pushed above roughly 450 words per minute on unfamiliar academic prose, they do not absorb full sentences faster—they simply skip larger stretches of text, and their comprehension scores drop sharply.",
        evidenceQuote:
          "When volunteers are pushed above roughly 450 words per minute on unfamiliar academic prose, they do not absorb full sentences faster—they simply skip larger stretches of text, and their comprehension scores drop sharply.",
        prompt: "When discussing speed-reading courses, the writer",
        choices: [
          {
            id: "a",
            text: "points out a trade-off confirmed by scientific measurement.",
          },
          {
            id: "b",
            text: "recommends them for students preparing for timed exams.",
          },
          {
            id: "c",
            text: "specifies how eye-training exercises evolved over recent decades.",
          },
          {
            id: "d",
            text: "compares their effectiveness on fiction versus scientific articles.",
          },
        ],
        answerId: "a",
        hints: [
          "What happens to comprehension scores when speed is pushed above 450 words per minute?",
          "Higher speed comes directly at the expense of understanding—a classic trade-off confirmed by eye-tracking.",
        ],
        explanation:
          "A is correct. The writer uses eye-tracking evidence to show that pushing speed beyond visual limits causes skipping and sharply lower comprehension—a direct speed-versus-understanding trade-off.",
      },
      {
        id: "rmcq-15",
        type: "reading-mcq",
        difficulty: "foundation",
        skillTag: "Writer's Suggestion",
        passageTitle: "Hybrid Defences for Rising Coastlines",
        passage:
          "For generations, coastal cities answered storm surges by pouring taller concrete seawalls. While hard barriers remain vital around densely built harbours where land is scarce, rigid walls reflect wave energy back onto adjacent beaches, accelerating erosion and requiring expensive repairs whenever sea levels edge upward. Coastal engineers increasingly advocate pairing targeted concrete structures with restored saltmarshes and oyster reefs offshore. These living buffers absorb much of a storm's force before waves ever strike the wall, extending the lifespan of built infrastructure while adapting naturally to gradual water rise.",
        evidenceQuote:
          "Coastal engineers increasingly advocate pairing targeted concrete structures with restored saltmarshes and oyster reefs offshore.",
        prompt: "What does the writer suggest in this paragraph?",
        choices: [
          {
            id: "a",
            text: "Concrete seawalls should be removed from all major port cities.",
          },
          {
            id: "b",
            text: "Restored saltmarshes are too fragile to survive severe winter storms.",
          },
          {
            id: "c",
            text: "Hard coastal barriers have become cheaper to repair as sea levels rise.",
          },
          {
            id: "d",
            text: "Combining natural ecosystems with built barriers offers more resilient flood protection.",
          },
        ],
        answerId: "d",
        hints: [
          "Look at the sentence starting 'Coastal engineers increasingly advocate pairing...'.",
          "Notice that concrete walls are still described as 'vital around densely built harbours', ruling out A.",
        ],
        explanation:
          "D is correct. The writer does not reject concrete walls outright, but suggests that pairing them with living buffers like saltmarshes and oyster reefs absorbs wave energy and creates longer-lasting coastal protection.",
      },
    ],
  },
];
