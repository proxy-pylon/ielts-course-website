import type { Lesson } from "@/types";

export const readingTfngLessons: Lesson[] = [
  {
    slug: "tfng-factual-traps",
    unitSlug: "reading-tfng",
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
    unitSlug: "reading-tfng",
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
];
