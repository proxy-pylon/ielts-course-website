import type { Lesson } from "@/types";

export const linkingWordsLessons: Lesson[] = [
  {
    slug: "contrast-and-concession",
    unitSlug: "writing",
    title: "Linking Words: Contrast & Concession",
    studyTip: {
      title: "Meaning + Grammar = Band 8 Cohesion",
      bullets: [
        "'Despite' and 'In spite of' are prepositions—they take a noun phrase or -ing form, NEVER a full subject + verb clause.",
        "'Although', 'Even though', and 'Whereas' are subordinating conjunctions—they introduce a clause with a subject and verb.",
        "'However' and 'Nevertheless' link separate sentences (or clauses separated by a semicolon), not two halves joined by a comma.",
      ],
    },
    questions: [
      {
        id: "link-01",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Preposition vs. Conjunction",
        prompt: "Choose the linker that fits the grammatical structure after it.",
        beforeBlank: "",
        afterBlank:
          "substantial government subsidies, electric cargo bikes remain rare among small delivery firms.",
        options: ["Despite", "Although", "Whereas", "However"],
        answer: "Despite",
        hints: [
          "Look at what follows the blank: 'substantial government subsidies'. Is there a verb?",
          "Because it is a noun phrase (not a clause), you need a preposition.",
        ],
        explanation:
          "'Despite' is followed directly by a noun phrase ('substantial government subsidies'). 'Although' and 'Whereas' require a subject + verb clause.",
      },
      {
        id: "link-02",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Direct Contrast",
        prompt: "Select the linker that contrasts two parallel facts inside one sentence.",
        beforeBlank:
          "Northern regions saw record rainfall throughout spring,",
        afterBlank:
          "southern agricultural valleys experienced their driest season in forty years.",
        options: ["whereas", "despite", "moreover", "therefore"],
        answer: "whereas",
        hints: [
          "The two clauses present opposite outcomes (record rainfall vs. driest season).",
          "Look for a subordinating conjunction of direct contrast.",
        ],
        explanation:
          "'Whereas' cleanly contrasts two opposing facts within a single complex sentence.",
      },
      {
        id: "link-03",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Concessive Sentence Linker",
        prompt: "Pick the transition that concedes the previous point before introducing a counterpoint.",
        beforeBlank:
          "Public bike-sharing schemes require significant initial investment in docking infrastructure.",
        afterBlank:
          ", longitudinal studies show they reduce short car journeys within two years.",
        options: ["Nevertheless", "Although", "In spite of", "Consequently"],
        answer: "Nevertheless",
        hints: [
          "Notice the period before the blank and the comma immediately after it.",
          "The second sentence pushes back against the cost concern raised in the first.",
        ],
        explanation:
          "'Nevertheless' is a conjunctive adverb that begins a new sentence (followed by a comma) to introduce a surprising counterpoint.",
      },
      {
        id: "link-04",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Avoiding Double Conjunctions",
        prompt: "Which sentence expresses concession accurately without redundancy?",
        choices: [
          {
            id: "a",
            text: "Although public libraries have digitised most catalogues, but physical borrowing remains popular.",
          },
          {
            id: "b",
            text: "Even though public libraries have digitised most catalogues, physical borrowing remains popular.",
          },
          {
            id: "c",
            text: "Despite public libraries have digitised most catalogues, physical borrowing remains popular.",
          },
          {
            id: "d",
            text: "However public libraries have digitised most catalogues, physical borrowing remains popular.",
          },
        ],
        answerId: "b",
        hints: [
          "Watch out for the classic IELTS error of pairing 'Although' with 'but' in the same sentence.",
          "Also check whether 'Despite' is wrongly followed by a subject + verb.",
        ],
        explanation:
          "Option B is accurate. Option A wrongly doubles 'Although' + 'but'; C uses 'Despite' before a full clause; D misuses 'However' as a subordinating conjunction.",
      },
      {
        id: "link-05",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "In Spite of + Gerund",
        prompt: "Select the accurate concessive phrase before the -ing clause.",
        beforeBlank: "",
        afterBlank:
          "facing stricter noise regulations, regional airports handled twelve percent more freight last year.",
        options: ["In spite of", "Even though", "While", "Nevertheless"],
        answer: "In spite of",
        hints: [
          "Check the form after the blank: 'facing stricter noise regulations' (a gerund phrase).",
          "Which option is a preposition that pairs naturally with a gerund (-ing)?",
        ],
        explanation:
          "'In spite of' (like 'Despite') takes a noun phrase or gerund ('facing stricter noise regulations').",
      },
      {
        id: "link-11",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Opposing Pattern",
        prompt: "Choose the transition that highlights an exact reversal between two groups.",
        beforeBlank:
          "Younger commuters overwhelmingly preferred mobile transit passes.",
        afterBlank:
          ", riders over sixty-five continued to rely mainly on reloadable smartcards.",
        options: ["By contrast", "Consequently", "Moreover", "For instance"],
        answer: "By contrast",
        hints: [
          "The two sentences compare opposite habits of two age groups.",
        ],
        explanation:
          "'By contrast' cleanly signals an opposing pattern between two groups in consecutive sentences.",
      },
      {
        id: "link-12",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Clause Concession",
        prompt: "Select the subordinating conjunction that fits this full clause.",
        beforeBlank: "",
        afterBlank:
          "the initial excavation uncovered few intact ceramics, soil testing confirmed long-term settlement on the ridge.",
        options: ["Although", "Despite", "However", "In spite of"],
        answer: "Although",
        hints: [
          "Notice the full subject + verb ('the initial excavation uncovered').",
        ],
        explanation:
          "'Although' introduces a full concessive clause with a subject and finite verb.",
      },
    ],
  },
  {
    slug: "cause-effect-addition",
    unitSlug: "writing",
    title: "Linking Words: Cause, Effect & Addition",
    studyTip: {
      title: "Choosing cause vs. effect linkers",
      bullets: [
        "Cause linkers ('Owing to', 'Due to', 'Given that') point backward to the reason.",
        "Effect linkers ('Consequently', 'As a result', 'Thus') point forward to the outcome.",
        "Use 'Furthermore' / 'Moreover' only when adding a second supporting point in the same argumentative direction.",
      ],
    },
    questions: [
      {
        id: "link-06",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Cause Preposition",
        prompt: "Select the cause marker that fits before a noun phrase.",
        beforeBlank: "",
        afterBlank:
          "prolonged droughts in key exporting regions, global olive oil prices reached a record high.",
        options: ["Owing to", "Because", "Consequently", "Therefore"],
        answer: "Owing to",
        hints: [
          "The first phrase is the cause, and it contains no main verb ('prolonged droughts...').",
          "'Because' requires a full clause (subject + verb).",
        ],
        explanation:
          "'Owing to' (like 'Due to') introduces a cause expressed as a noun phrase.",
      },
      {
        id: "link-07",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Cause → Effect Transition",
        prompt: "Choose the transition that introduces the logical result.",
        beforeBlank:
          "Several coastal aquifers have been pumped faster than winter rainfall can replenish them.",
        afterBlank:
          ", groundwater salinity has risen sharply in nearby farmland.",
        options: ["Consequently", "Conversely", "In addition", "Nonetheless"],
        answer: "Consequently",
        hints: [
          "Rising salinity is the direct result of over-pumping coastal aquifers.",
          "Pick the effect transition, not a contrast or addition marker.",
        ],
        explanation:
          "'Consequently' signals a direct cause-and-effect relationship between the two sentences.",
      },
      {
        id: "link-08",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Reasoning Clause",
        prompt: "Complete the formal reasoning clause.",
        beforeBlank: "",
        afterBlank:
          "building insulation lasts for decades once installed, retrofitting older homes offers one of the fastest returns on public climate spending.",
        options: ["Given that", "Due to", "As a result of", "In contrast to"],
        answer: "Given that",
        hints: [
          "Notice there is a full clause after the blank ('building insulation lasts...').",
          "The clause states a known premise supporting the recommendation.",
        ],
        explanation:
          "'Given that' introduces a full clause stating an established fact or premise ('Considering the fact that...').",
      },
      {
        id: "link-09",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Reinforcing Addition",
        prompt: "Pick the linker that adds a second supporting argument in the same direction.",
        beforeBlank:
          "Expanding evening bus services lowers transport barriers for shift workers.",
        afterBlank:
          ", it stimulates local hospitality businesses that rely on late-night foot traffic.",
        options: ["Furthermore", "However", "Otherwise", "By contrast"],
        answer: "Furthermore",
        hints: [
          "Both sentences describe benefits of expanding evening bus services.",
          "Choose a formal additive marker.",
        ],
        explanation:
          "'Furthermore' adds an additional supporting argument that reinforces the previous point.",
      },
      {
        id: "link-10",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Conditional Consequence",
        prompt: "Select the linker meaning 'if this does not happen'.",
        beforeBlank:
          "Cities must preserve permeable green spaces alongside new housing developments;",
        afterBlank:
          ", storm drains will struggle to absorb intense summer downpours.",
        options: ["otherwise", "moreover", "similarly", "thereby"],
        answer: "otherwise",
        hints: [
          "The second clause explains the negative consequence if cities fail to preserve green spaces.",
          "Which conjunctive adverb means 'if not'?",
        ],
        explanation:
          "'Otherwise' introduces the negative outcome that will follow if the preceding recommendation is not met.",
      },
      {
        id: "link-13",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Result + Participle",
        prompt: "Pick the formal linker that pairs smoothly with an -ing result clause.",
        beforeBlank:
          "The rail operator automated freight scheduling,",
        afterBlank:
          "cutting average port turnaround times by eighteen percent.",
        options: ["thereby", "therefore", "despite", "whereas"],
        answer: "thereby",
        hints: [
          "Which formal adverb specifically means 'by that means' and sits naturally before an -ing participle?",
        ],
        explanation:
          "'Thereby + -ing' concisely introduces the direct result achieved by the preceding action.",
      },
      {
        id: "link-14",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Exemplification",
        prompt: "Choose the transition that introduces a concrete example.",
        beforeBlank:
          "Several European capitals have converted disused industrial canals into public leisure corridors.",
        afterBlank:
          ", Copenhagen turned former harbour docks into safe urban swimming zones.",
        options: ["For instance", "Nevertheless", "Otherwise", "In contrast"],
        answer: "For instance",
        hints: [
          "Copenhagen is one specific illustration of the general claim in sentence 1.",
        ],
        explanation:
          "'For instance' introduces a specific example supporting a broader statement.",
      },
    ],
  },
  {
    slug: "formal-academic-register",
    unitSlug: "writing",
    title: "Formal Academic Register",
    studyTip: {
      title: "Keeping IELTS Writing Task 2 formal",
      bullets: [
        "Avoid casual phrasing ('a lot of', 'kids', 'get rid of', 'huge problem') in Academic Writing—use precise formal equivalents ('numerous', 'children', 'eliminate', 'pressing issue').",
        "Avoid contractions ('don't', 'can't') and overly emotional/absolute claims ('everyone knows', 'totally useless').",
        "Use cautious academic hedging ('tends to', 'may contribute to', 'is widely regarded as') when stating generalisations.",
      ],
    },
    questions: [
      {
        id: "writ-01",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Academic Register",
        prompt:
          "Which sentence has the most appropriate formal tone for an IELTS Writing Task 2 essay?",
        choices: [
          {
            id: "a",
            text: "A lot of big cities have tons of traffic because folks don't want to ride slow buses.",
          },
          {
            id: "b",
            text: "Many major cities experience severe congestion because commuters are reluctant to rely on infrequent bus services.",
          },
          {
            id: "c",
            text: "Big cities get totally jammed up since nobody likes waiting around for buses.",
          },
          {
            id: "d",
            text: "Traffic is super bad in most cities as buses aren't great.",
          },
        ],
        answerId: "b",
        hints: [
          "Eliminate contractions ('don't', 'aren't') and casual words ('tons of', 'folks', 'totally jammed', 'super bad').",
        ],
        explanation:
          "Option B uses precise, objective academic vocabulary ('severe congestion', 'commuters are reluctant', 'infrequent') without slang or contractions.",
      },
      {
        id: "writ-02",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Formal Verb Choice",
        prompt:
          "Replace the informal phrase 'get rid of' with a precise formal verb.",
        beforeBlank:
          "Several European municipalities have introduced deposit schemes to",
        afterBlank:
          "single-use plastic bottles from public parks.",
        options: ["eliminate", "dump", "kick out", "clear off"],
        answer: "eliminate",
        hints: [
          "Pick the standard academic verb meaning 'remove completely'.",
        ],
        explanation:
          "'Eliminate' is the formal academic equivalent of 'get rid of'.",
      },
      {
        id: "writ-03",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Academic Hedging",
        prompt:
          "Which sentence expresses a cautious, well-hedged academic claim rather than an overgeneralisation?",
        choices: [
          {
            id: "a",
            text: "Social media always destroys teenagers' concentration and ruins every student's grades.",
          },
          {
            id: "b",
            text: "Excessive late-night screen use can impair adolescents' attention spans and may negatively affect academic performance.",
          },
          {
            id: "c",
            text: "Everyone knows smartphones are completely bad for young people's brains.",
          },
          {
            id: "d",
            text: "Teenagers never study properly anymore because of phones.",
          },
        ],
        answerId: "b",
        hints: [
          "Watch out for extreme words like 'always', 'every', 'never', and 'everyone knows'.",
        ],
        explanation:
          "Option B uses appropriate academic hedging ('can impair', 'may negatively affect') and specifies 'excessive late-night screen use' instead of sweeping absolutes.",
      },
      {
        id: "writ-04",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Formal Noun Phrase",
        prompt:
          "Choose the most formal academic phrase to complete this Task 1 overview.",
        beforeBlank:
          "Between 2005 and 2020, renewable electricity generation experienced",
        afterBlank:
          ", rising from 12 percent to nearly 45 percent of national output.",
        options: [
          "a substantial increase",
          "a really big jump",
          "lots of growth",
          "a super fast climb",
        ],
        answer: "a substantial increase",
        hints: [
          "In IELTS Writing Task 1, pair formal adjectives ('substantial', 'marked', 'gradual') with nouns ('increase', 'decline').",
        ],
        explanation:
          "'A substantial increase' matches the formal analytical tone expected in IELTS Academic Writing Task 1.",
      },
      {
        id: "writ-05",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Objective Framing",
        prompt:
          "Which opening sentence introduces a balanced Task 2 debate most objectively?",
        choices: [
          {
            id: "a",
            text: "I think people who oppose congestion charges are totally wrong and selfish.",
          },
          {
            id: "b",
            text: "Whether urban congestion charges represent an effective policy tool remains a subject of considerable debate.",
          },
          {
            id: "c",
            text: "Nowadays, congestion charges are a hot topic that everybody argues about all the time.",
          },
          {
            id: "d",
            text: "Let's talk about why cities put fees on drivers entering downtown.",
          },
        ],
        answerId: "b",
        hints: [
          "Avoid conversational openers ('Let's talk about'), clichés ('hot topic'), and emotional attacks ('totally wrong and selfish').",
        ],
        explanation:
          "Option B frames the issue neutrally and concisely using formal noun-clause syntax ('Whether ... remains a subject of considerable debate').",
      },
      {
        id: "writ-06",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Formal Quantifier",
        prompt:
          "Select the formal alternative to 'a lot of' before an uncountable noun.",
        beforeBlank:
          "Constructing high-speed rail corridors requires",
        afterBlank:
          "public investment before ticket revenue covers operating costs.",
        options: ["considerable", "tons of", "a bunch of", "plenty"],
        answer: "considerable",
        hints: [
          "Notice there is no 'of' after the blank, and 'investment' is uncountable.",
        ],
        explanation:
          "'Considerable public investment' is concise, grammatical, and formal (whereas 'plenty' requires 'of', and 'tons of'/'a bunch of' are informal).",
      },
    ],
  },
];
