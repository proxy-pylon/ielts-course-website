import type { Lesson } from "@/types";

export const linkingWordsLessons: Lesson[] = [
  {
    slug: "contrast-and-concession",
    unitSlug: "writing",
    title: "Linking Words: Contrast & Concession",
    studyTip: {
      title: "Meaning + Grammar = Strong Cohesion",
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
  {
    slug: "hedging-and-nuance",
    unitSlug: "writing",
    title: "Overgeneralisation & Hedging",
    studyTip: {
      title: "Avoiding extreme claims in IELTS Writing Task 2",
      bullets: [
        "Replace absolutes ('always', 'never', 'everyone', 'nobody', 'all', 'completely') with accurate qualifiers ('many', 'frequently', 'in many cases', 'a significant proportion of').",
        "Use modal hedging ('may', 'can', 'tends to', 'is likely to') instead of claiming guaranteed outcomes ('will definitely solve', 'proves beyond doubt').",
        "Avoid single-cause exaggerations ('the only reason') and extreme dismissals ('totally useless')—acknowledge scope, conditions, or exceptions.",
      ],
    },
    questions: [
      {
        id: "hedge-01",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Avoiding Sweeping Absolutes",
        prompt:
          "Which sentence avoids overgeneralisation about reading habits?",
        choices: [
          {
            id: "a",
            text: "Nowadays, nobody reads printed books anymore because everyone prefers short videos.",
          },
          {
            id: "b",
            text: "Although short-form video platforms compete heavily for leisure time, many readers still value printed books for deep focus.",
          },
          {
            id: "c",
            text: "Young people never open a single book once they own a smartphone.",
          },
          {
            id: "d",
            text: "Printed books are completely dead across every country in the world.",
          },
        ],
        answerId: "b",
        hints: [
          "Spot extreme absolutes like 'nobody', 'everyone', 'never', and 'completely dead across every country'.",
        ],
        explanation:
          "Option B states a realistic, nuanced trend ('compete heavily', 'many readers still value') without sweeping claims like 'nobody' or 'never'.",
      },
      {
        id: "hedge-02",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Modal Hedging",
        prompt:
          "Choose the cautious academic verb phrase instead of an extreme guarantee.",
        beforeBlank:
          "Expanding free public childcare",
        afterBlank:
          "boost workforce participation among parents of young children.",
        options: [
          "is likely to",
          "will 100% guarantee to",
          "always forces every family to",
          "undoubtedly proves to",
        ],
        answer: "is likely to",
        hints: [
          "Pick the natural, evidence-based modal hedge.",
        ],
        explanation:
          "'Is likely to' expresses a strong yet realistic expectation without claiming absolute certainty.",
      },
      {
        id: "hedge-03",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Balanced Policy Position",
        prompt:
          "Which statement takes a measured, balanced position on taxing sugary drinks?",
        choices: [
          {
            id: "a",
            text: "Taxing sugary drinks will immediately cure obesity across the entire population.",
          },
          {
            id: "b",
            text: "Sugar taxes are totally pointless and never change a single person's shopping habits.",
          },
          {
            id: "c",
            text: "While a sugar tax alone cannot eliminate obesity, it can discourage excessive consumption when paired with nutrition education.",
          },
          {
            id: "d",
            text: "Every health problem in modern society is caused solely by soft drinks.",
          },
        ],
        answerId: "c",
        hints: [
          "Eliminate miracle-cure claims ('immediately cure'), total dismissals ('totally pointless'), and single-cause claims ('caused solely by').",
        ],
        explanation:
          "Option C acknowledges limitations ('alone cannot eliminate') and specifies realistic conditions ('when paired with nutrition education').",
      },
      {
        id: "hedge-04",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Quantifier Hedging",
        prompt:
          "Replace the extreme word 'all' with a precise academic quantifier.",
        beforeBlank:
          "Although online courses widen access to higher education,",
        afterBlank:
          "students struggle to stay motivated without regular face-to-face contact.",
        options: [
          "a considerable proportion of",
          "all",
          "every single one of",
          "100 percent of",
        ],
        answer: "a considerable proportion of",
        hints: [
          "Some students thrive online while others struggle—avoid claiming it applies to everyone.",
        ],
        explanation:
          "'A considerable proportion of' expresses a substantial group accurately without claiming universal truth.",
      },
      {
        id: "hedge-05",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Avoiding Stereotypes",
        prompt:
          "Which sentence discusses older workers and technology without stereotyping?",
        choices: [
          {
            id: "a",
            text: "Older employees can never adapt to digital tools and always slow down modern offices.",
          },
          {
            id: "b",
            text: "Every worker over fifty refuses to learn new workplace software.",
          },
          {
            id: "c",
            text: "Some older employees may require targeted training when unfamiliar digital systems are introduced, though many adapt readily.",
          },
          {
            id: "d",
            text: "Technology is completely impossible for anyone past middle age to understand.",
          },
        ],
        answerId: "c",
        hints: [
          "Look for hedged quantifiers ('Some', 'may require', 'many') rather than 'never', 'always', or 'Every'.",
        ],
        explanation:
          "Option C avoids age stereotypes by qualifying both the challenge ('Some ... may require targeted training') and the reality ('many adapt readily').",
      },
      {
        id: "hedge-06",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Avoiding Single-Cause Claims",
        prompt:
          "Select the verb phrase that avoids claiming one factor is the ONLY cause.",
        beforeBlank:
          "Long daily commutes",
        afterBlank:
          "higher stress levels and reduced family time among suburban workers.",
        options: [
          "can contribute to",
          "are the sole reason for all",
          "always guarantee",
          "completely cause every instance of",
        ],
        answer: "can contribute to",
        hints: [
          "Stress has multiple causes—pick the phrasing that reflects one contributing factor.",
        ],
        explanation:
          "'Can contribute to' accurately frames commuting as one important factor rather than the sole cause.",
      },
      {
        id: "hedge-07",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Extreme Dismissal vs. Nuance",
        prompt:
          "Which Task 2 sentence critiques remote work in a balanced, academic way?",
        choices: [
          {
            id: "a",
            text: "Working from home is a complete disaster that destroys teamwork in every company.",
          },
          {
            id: "b",
            text: "Remote workers are lazy and never finish their tasks unless a manager watches them.",
          },
          {
            id: "c",
            text: "While remote arrangements offer valuable flexibility, fully distributed teams may find spontaneous mentorship harder to sustain.",
          },
          {
            id: "d",
            text: "Offices are completely obsolete and should be demolished immediately.",
          },
        ],
        answerId: "c",
        hints: [
          "Reject emotional attacks ('lazy', 'complete disaster') and extreme proposals ('demolished immediately').",
        ],
        explanation:
          "Option C balances a clear benefit ('valuable flexibility') against a specific, hedged drawback ('may find spontaneous mentorship harder to sustain').",
      },
      {
        id: "hedge-08",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Frequency Hedging",
        prompt:
          "Choose the accurate adverb to replace the extreme word 'always'.",
        beforeBlank:
          "Subsidising domestic rail fares",
        afterBlank:
          "encourages leisure travellers to choose trains over short-haul flights.",
        options: ["frequently", "invariably", "universally", "forever"],
        answer: "frequently",
        hints: [
          "'Invariably' and 'universally' mean 'without a single exception'—too extreme for human behaviour.",
        ],
        explanation:
          "'Frequently' (like 'often' or 'commonly') describes a common real-world pattern without claiming zero exceptions.",
      },
      {
        id: "hedge-09",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Qualifying a Recommendation",
        prompt:
          "Which sentence expresses a well-reasoned, non-extreme stance on banning private cars in city centres?",
        choices: [
          {
            id: "a",
            text: "All private vehicles must be banned from every street worldwide tomorrow.",
          },
          {
            id: "b",
            text: "Restricting private cars in dense historic districts can cut emissions, provided reliable public transit and delivery access remain available.",
          },
          {
            id: "c",
            text: "Car restrictions always bankrupt every shop owner within a single week.",
          },
          {
            id: "d",
            text: "Nobody actually needs a car for any reason in modern life.",
          },
        ],
        answerId: "b",
        hints: [
          "Look for scope ('dense historic districts') and practical conditions ('provided reliable public transit...').",
        ],
        explanation:
          "Option B narrows the scope to dense historic districts and adds sensible conditions rather than making an all-or-nothing demand.",
      },
      {
        id: "hedge-10",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Partial Qualification",
        prompt:
          "Choose the hedging adverb that avoids claiming a single policy fixes everything.",
        beforeBlank:
          "Expanding evening bus schedules could",
        afterBlank:
          "alleviate transport barriers for hospitality and healthcare shift workers.",
        options: ["partially", "miraculously", "permanently and totally", "instantly"],
        answer: "partially",
        hints: [
          "Better evening buses help, even if they don't remove every barrier.",
        ],
        explanation:
          "'Partially' signals realistic academic restraint—showing the measure helps without pretending it solves every transport issue.",
      },
      {
        id: "hedge-11",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Balanced Cause & Effect",
        prompt:
          "Which sentence avoids exaggerating the impact of artificial intelligence on employment?",
        choices: [
          {
            id: "a",
            text: "Artificial intelligence will wipe out every human job within five years, leaving society completely unemployed.",
          },
          {
            id: "b",
            text: "Automation has zero effect on labour markets and will never change any profession.",
          },
          {
            id: "c",
            text: "Rather than eliminating all employment, automation is more likely to reshape routine tasks while increasing demand for oversight and retraining.",
          },
          {
            id: "d",
            text: "Computers are always smarter than human workers in every possible situation.",
          },
        ],
        answerId: "c",
        hints: [
          "Avoid both apocalyptic extremes ('wipe out every job') and total denial ('zero effect').",
        ],
        explanation:
          "Option C rejects both extremes and presents a nuanced, well-hedged projection ('is more likely to reshape routine tasks').",
      },
      {
        id: "hedge-12",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Tendency Verb",
        prompt:
          "Select the formal academic verb showing a general pattern rather than an absolute rule.",
        beforeBlank:
          "Compact, walkable neighbourhoods",
        afterBlank:
          "foster higher levels of daily physical activity than car-dependent suburbs.",
        options: ["tend to", "are guaranteed to", "never fail to", "must always"],
        answer: "tend to",
        hints: [
          "Which concise verb phrase means 'usually / generally have a tendency to'?",
        ],
        explanation:
          "'Tend to' is one of the cleanest, most idiomatic hedging structures in academic writing.",
      },
      {
        id: "hedge-13",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Nuanced Counterargument",
        prompt:
          "Which sentence concedes an opposing view fairly instead of attacking an extreme strawman?",
        choices: [
          {
            id: "a",
            text: "People who favour university tuition fees simply hate poor students and want to ruin their futures.",
          },
          {
            id: "b",
            text: "Proponents of modest tuition fees reasonably point out that extra revenue can fund laboratories, yet income-contingent loans remain vital to protect access.",
          },
          {
            id: "c",
            text: "Anyone who disagrees with free university obviously has never read an economics textbook.",
          },
          {
            id: "d",
            text: "Tuition fees are completely evil and bring zero benefits to any university.",
          },
        ],
        answerId: "b",
        hints: [
          "Strong academic essays treat opposing viewpoints respectfully before offering a measured rebuttal.",
        ],
        explanation:
          "Option B fairly summarises the strongest argument for fees ('fund laboratories') before qualifying its own stance ('yet income-contingent loans remain vital').",
      },
      {
        id: "hedge-14",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Scope Limiter",
        prompt:
          "Choose the phrase that narrows a broad claim to the specific group most affected.",
        beforeBlank:
          "Free museum admission can broaden cultural participation,",
        afterBlank:
          "among low-income families and visiting school groups.",
        options: [
          "particularly",
          "exclusively and universally",
          "without exception anywhere",
          "only once ever",
        ],
        answer: "particularly",
        hints: [
          "Look for the concise academic adverb that highlights the group benefiting most without excluding everyone else.",
        ],
        explanation:
          "'Particularly' (or 'especially') sharpens a claim's precision without overgeneralising.",
      },
      {
        id: "hedge-15",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Degree Qualifier",
        prompt:
          "Pick the formal qualifier showing partial rather than total agreement.",
        beforeBlank:
          "While international tourism boosts local employment,",
        afterBlank:
          "its economic benefits can be offset by rising seasonal rents in historic towns.",
        options: [
          "to some extent",
          "in every single case without fail",
          "completely and irreversibly",
          "with 100% certainty",
        ],
        answer: "to some extent",
        hints: [
          "Tourism doesn't always erase every economic benefit—pick the measured degree qualifier.",
        ],
        explanation:
          "'To some extent' (like 'in part' or 'to a certain degree') keeps an academic argument balanced and defensible.",
      },
    ],
  },
  {
    slug: "nominalisation",
    unitSlug: "writing",
    title: "Nominalisation",
    studyTip: {
      title: "Using nominalisation strategically",
      bullets: [
        "Avoid weak verb + noun bloat: prefer strong verbs ('decided to implement', 'examined') over padded phrases ('made a decision to give an implementation to').",
        "Avoid noun-stacking: piling three or four 'of' nouns into one sentence ('the prevention of the deterioration of...') makes writing stiff—unpack them into clear verbs.",
        "Use nominalisation purposefully to paraphrase prompts ('Governments should invest...' → 'Investment by governments should...') and to link sentences cohesively ('...moving to cities. This migration...').",
      ],
    },
    questions: [
      {
        id: "nom-01",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Cutting Weak Verbs",
        context:
          "Original: \"The government made a decision to give an implementation to the new law.\"",
        prompt:
          "Which revision replaces the weak verb constructions with clear, direct academic verbs?",
        choices: [
          {
            id: "a",
            text: "The government made the implementation of a decision regarding the new law.",
          },
          {
            id: "b",
            text: "The government decided to implement the new law.",
          },
          {
            id: "c",
            text: "A decision was given by the government for the implementation of the new law.",
          },
          {
            id: "d",
            text: "The government did a decision and gave implementation to the new law.",
          },
        ],
        answerId: "b",
        hints: [
          "Spot the hidden actions trapped inside nouns: 'made a decision' → 'decided', 'give an implementation' → 'implement'.",
        ],
        explanation:
          "Option B turns padded weak-verb phrases ('made a decision', 'give an implementation') back into crisp main verbs ('decided to implement').",
      },
      {
        id: "nom-02",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Strong Verb Replacement",
        prompt:
          "Replace the wordy phrase 'conducted an examination of' with a single strong verb.",
        beforeBlank: "Before approving the rail corridor, municipal engineers",
        afterBlank: "the soil stability along the riverbank.",
        options: [
          "examined",
          "made an examination for",
          "gave an analysis to",
          "did a check on",
        ],
        answer: "examined",
        hints: [
          "Choose the direct action verb instead of a weak support verb ('made', 'gave', 'did') + noun.",
        ],
        explanation:
          "'Examined' expresses the exact meaning in one formal word, eliminating unnecessary weak-verb padding.",
      },
      {
        id: "nom-03",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Cutting Weak Verbs",
        context:
          "Original: \"Local schools should take action to make an improvement to their sports facilities.\"",
        prompt:
          "Which revision expresses the same idea more concisely without weak verbs?",
        choices: [
          {
            id: "a",
            text: "Local schools should give an improvement to their sports facilities through action.",
          },
          {
            id: "b",
            text: "Local schools should improve their sports facilities.",
          },
          {
            id: "c",
            text: "The taking of action for facility improvement should be done by local schools.",
          },
          {
            id: "d",
            text: "Local schools should make better improvement of their sports facilities.",
          },
        ],
        answerId: "b",
        hints: [
          "Ask what the real action is: 'take action to make an improvement to' simply means 'improve'.",
        ],
        explanation:
          "Option B removes two empty verb phrases ('take action', 'make an improvement to') and lets the strong verb 'improve' carry the sentence.",
      },
      {
        id: "nom-04",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Avoiding Redundant Support Verbs",
        context:
          "Original: \"The committee reached a conclusion that the clinic needed to carry out an expansion of its opening hours.\"",
        prompt:
          "Which sentence removes the padded weak verbs while keeping a formal academic tone?",
        choices: [
          {
            id: "a",
            text: "The committee concluded that the clinic needed to expand its opening hours.",
          },
          {
            id: "b",
            text: "The committee gave a conclusion that an expansion of opening hours had to be made by the clinic.",
          },
          {
            id: "c",
            text: "A conclusion was reached by the committee regarding the carrying out of an expansion of clinic hours.",
          },
          {
            id: "d",
            text: "The committee made a conclusion that the clinic should do an expansion of its hours.",
          },
        ],
        answerId: "a",
        hints: [
          "Turn 'reached a conclusion' into 'concluded' and 'carry out an expansion of' into 'expand'.",
        ],
        explanation:
          "Option A replaces both weak-verb constructions with 'concluded' and 'expand', producing tighter, more authoritative academic prose.",
      },
      {
        id: "nom-05",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Unpacking Noun Chains",
        context:
          "Original: \"The prevention of the deterioration of the environment requires the reduction of pollution.\"",
        prompt:
          "This sentence stacks too many nominalisations. Which revision is clearest and most natural?",
        choices: [
          {
            id: "a",
            text: "The reduction of pollution is required for the prevention of environmental deterioration.",
          },
          {
            id: "b",
            text: "To prevent the environment from deteriorating, we must reduce pollution.",
          },
          {
            id: "c",
            text: "Environmental deterioration prevention requires pollution reduction implementation.",
          },
          {
            id: "d",
            text: "Preventing the deterioration of the environment is the requirement of reducing pollution.",
          },
        ],
        answerId: "b",
        hints: [
          "Unpack the chain of abstract nouns ('prevention', 'deterioration', 'reduction') back into natural verbs.",
        ],
        explanation:
          "Option B turns three stacked nominalisations ('prevention', 'deterioration', 'reduction') into clean verbs ('prevent', 'deteriorating', 'reduce'), making the sentence immediately readable.",
      },
      {
        id: "nom-06",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Unpacking Noun Chains",
        context:
          "Original: \"The achievement of the improvement of urban air quality depends on the restriction of the use of older diesel vehicles.\"",
        prompt:
          "Which revision breaks up the heavy 'of' chain while keeping a formal IELTS Task 2 register?",
        choices: [
          {
            id: "a",
            text: "Improving urban air quality depends on restricting older diesel vehicles.",
          },
          {
            id: "b",
            text: "The improvement of urban air quality is dependent upon the restriction of older diesel vehicle usage.",
          },
          {
            id: "c",
            text: "Urban air quality improvement achievement requires older diesel vehicle use restriction.",
          },
          {
            id: "d",
            text: "Achieving the improvement of air quality in cities needs the restriction of the use of diesel cars.",
          },
        ],
        answerId: "a",
        hints: [
          "Eliminate redundant nouns like 'achievement' and 'use', and use concise -ing gerunds ('Improving...', 'restricting...').",
        ],
        explanation:
          "Option A cuts four stacked 'of' phrases down to two crisp gerund clauses ('Improving...' and 'restricting...') with zero loss of meaning.",
      },
      {
        id: "nom-07",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Balancing Nouns and Verbs",
        context:
          "Original: \"The introduction of the regulation of short-term rentals led to the stabilisation of neighbourhood housing prices.\"",
        prompt:
          "Which revision strikes the best balance between clarity and academic style?",
        choices: [
          {
            id: "a",
            text: "The regulation introduction for short-term rentals caused housing price stabilisation in neighbourhoods.",
          },
          {
            id: "b",
            text: "Regulating short-term rentals helped stabilise neighbourhood housing prices.",
          },
          {
            id: "c",
            text: "The introduction of regulations on the renting of short-term homes led to the stabilisation of prices.",
          },
          {
            id: "d",
            text: "Short-term rentals got regulated, so neighbourhood housing prices stopped going crazy.",
          },
        ],
        answerId: "b",
        hints: [
          "Reject both clunky noun pile-ups (A, C) and overly casual phrasing (D).",
        ],
        explanation:
          "Option B unpacks three stacked nominalisations ('introduction', 'regulation', 'stabilisation') into a tight, formal academic sentence.",
      },
      {
        id: "nom-08",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Spotting Artificial Nominalisation",
        prompt:
          "Which Task 2 sentence avoids unnatural over-nominalisation while maintaining formal academic style?",
        choices: [
          {
            id: "a",
            text: "The provision of the funding of public libraries enables the promotion of literacy among children.",
          },
          {
            id: "b",
            text: "The existence of the lack of affordable childcare causes the limitation of parental employment.",
          },
          {
            id: "c",
            text: "Funding public libraries effectively promotes early literacy among disadvantaged children.",
          },
          {
            id: "d",
            text: "The implementation of the expansion of bike lanes results in the enhancement of commuter safety.",
          },
        ],
        answerId: "c",
        hints: [
          "Watch for repetitive 'The [noun] of the [noun] of...' patterns—those are classic signs of over-nominalisation.",
        ],
        explanation:
          "Option C keeps the sentence energetic and formal with clear verbs ('Funding', 'promotes'). Options A, B, and D bury their ideas under heavy chains of abstract nouns.",
      },
      {
        id: "nom-09",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Paraphrasing Essay Prompts",
        context:
          "IELTS Prompt: \"Governments should invest more in public transport.\"",
        prompt:
          "Which paraphrase uses nominalisation naturally without sounding bloated?",
        choices: [
          {
            id: "a",
            text: "Investment in public transport by governments should be increased.",
          },
          {
            id: "b",
            text: "The making of investments into public transport should be done more by governments.",
          },
          {
            id: "c",
            text: "Public transport is something governments should put a lot more cash into.",
          },
          {
            id: "d",
            text: "The increase of the investment of governments in the transport of the public is necessary.",
          },
        ],
        answerId: "a",
        hints: [
          "Nominalise just one key verb ('invest' → 'Investment') to shift the sentence structure cleanly.",
        ],
        explanation:
          "Option A uses a single targeted nominalisation ('invest' → 'Investment in public transport') to paraphrase the prompt smoothly without stacking awkward 'of' chains or weak verbs.",
      },
      {
        id: "nom-10",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Paraphrasing Essay Prompts",
        prompt:
          "Nominalise 'people are consuming more processed food' to paraphrase the prompt concisely.",
        beforeBlank: "Rising",
        afterBlank: "has contributed to higher rates of diet-related illness.",
        options: [
          "consumption of processed food",
          "consume of processed food",
          "making consumption in processed food",
          "consuming people of processed food",
        ],
        answer: "consumption of processed food",
        hints: [
          "What is the standard noun form of the verb 'consume', and which preposition links it to 'processed food'?",
        ],
        explanation:
          "'Rising consumption of processed food' cleanly nominalises the clause 'people are consuming more processed food' into an academic noun phrase.",
      },
      {
        id: "nom-11",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Paraphrasing Essay Prompts",
        context:
          "IELTS Prompt: \"Many historic buildings are being demolished to make room for modern apartments.\"",
        prompt:
          "Which Task 2 opening uses nominalisation accurately to paraphrase this prompt?",
        choices: [
          {
            id: "a",
            text: "The demolition of historic buildings to make way for modern apartments has sparked concern among urban planners.",
          },
          {
            id: "b",
            text: "The demolishment of the building of historic places for the construction of modern flats is a big issue.",
          },
          {
            id: "c",
            text: "Demolishing is being done to many old buildings because developers want modern apartments.",
          },
          {
            id: "d",
            text: "The making of demolitions of historic structures has led to the creation of the concern of planners.",
          },
        ],
        answerId: "a",
        hints: [
          "Turn the passive verb 'are being demolished' into the clean noun phrase 'The demolition of historic buildings'.",
        ],
        explanation:
          "Option A uses one accurate nominalisation ('The demolition of historic buildings') as the subject, avoiding non-standard forms ('demolishment') and awkward 'of' chains.",
      },
      {
        id: "nom-12",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Paraphrasing Essay Prompts",
        context:
          "IELTS Prompt: \"Young people increasingly rely on social media for daily news rather than traditional newspapers.\"",
        prompt:
          "Which sentence best uses targeted nominalisation to paraphrase the prompt?",
        choices: [
          {
            id: "a",
            text: "The increase of the reliance of young people on social media instead of newspapers is happening fast.",
          },
          {
            id: "b",
            text: "Young people's growing reliance on social media for daily news has steadily eroded newspaper readership.",
          },
          {
            id: "c",
            text: "A reliance is being made by young people on social media rather than doing newspaper reading.",
          },
          {
            id: "d",
            text: "Social media reliance growth among youth news consumers causes newspaper reading reduction.",
          },
        ],
        answerId: "b",
        hints: [
          "Convert 'increasingly rely on' into 'growing reliance on' while keeping the rest of the sentence driven by a strong verb ('has eroded').",
        ],
        explanation:
          "Option B pairs a single smooth nominalisation ('growing reliance on social media') with a strong active verb ('has steadily eroded') for clear, natural academic style.",
      },
      {
        id: "nom-13",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Cohesive Nominalisation",
        prompt:
          "Choose the nominalised summary noun that links smoothly back to the first sentence.",
        beforeBlank: "More people are moving to cities to find jobs. This",
        afterBlank: "is putting pressure on local housing.",
        options: ["migration", "moving", "job", "housing"],
        answer: "migration",
        hints: [
          "Which formal noun encapsulates 'people moving to cities' so Sentence 2 flows seamlessly from Sentence 1?",
        ],
        explanation:
          "'This migration' summarises the entire previous action ('More people are moving to cities') in two words, creating tight academic cohesion.",
      },
      {
        id: "nom-14",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Cohesive Nominalisation",
        prompt:
          "Select the precise nominalisation to link Sentence 2 back to the policy in Sentence 1.",
        beforeBlank:
          "Several European cities have lowered off-peak metro fares to attract commuters. This",
        afterBlank:
          "has noticeably eased rush-hour congestion on ring roads.",
        options: ["reduction", "cheapness", "attraction", "distance"],
        answer: "reduction",
        hints: [
          "Nominalise the key verb 'have lowered' into a formal noun that pairs naturally with 'This'.",
        ],
        explanation:
          "'This reduction' refers directly back to 'have lowered off-peak metro fares', linking cause and effect smoothly without repeating the whole first sentence.",
      },
      {
        id: "nom-15",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Cohesive Nominalisation",
        prompt:
          "Complete the cohesive link by nominalising 'are rapidly shifting' from the first sentence.",
        beforeBlank:
          "Consumers are rapidly shifting from cash payments to contactless mobile wallets. This",
        afterBlank:
          "has forced small retailers to upgrade their point-of-sale terminals.",
        options: ["transition", "wallet", "cash", "purchase"],
        answer: "transition",
        hints: [
          "Pick the abstract noun meaning 'a move or shift from one system to another'.",
        ],
        explanation:
          "'This transition' neatly compresses 'shifting from cash payments to contactless mobile wallets' into a cohesive subject for the next sentence.",
      },
      {
        id: "nom-16",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Cohesive Summary Nouns",
        context:
          "Sentence 1: \"Coastal wetlands are disappearing as developers drain marshes for seaside resorts.\"",
        prompt:
          "Which follow-up sentence uses nominalisation most effectively to create strong cohesion?",
        choices: [
          {
            id: "a",
            text: "This disappearing of coastal wetlands from developers draining marshes leaves towns vulnerable to storm surges.",
          },
          {
            id: "b",
            text: "This loss of natural flood barriers leaves nearby towns far more vulnerable to storm surges.",
          },
          {
            id: "c",
            text: "This is leaving nearby towns far more vulnerable to storm surges.",
          },
          {
            id: "d",
            text: "The disappearance of the draining of wetlands creates vulnerability to storm surges.",
          },
        ],
        answerId: "b",
        hints: [
          "Compare vague standalone 'This' (C) and clunky repetition (A) against 'This + [concise summary noun]'.",
        ],
        explanation:
          "Option B uses anaphoric nominalisation ('This loss of natural flood barriers') both to refer smoothly back to disappearing wetlands and to add analytical precision.",
      },
    ],
  },
  {
    slug: "handling-naysayers",
    unitSlug: "writing",
    title: "Handling Naysayers",
    studyTip: {
      title: "Planting a naysayer (\"They Say / I Say\")",
      bullets: [
        "As Gerald Graff and Cathy Birkenstein explain in \"They Say / I Say\", planting a naysayer—introducing a fair objection to your own view—makes your essay more persuasive, not weaker.",
        "State the opposing view fairly (avoid strawmen) and signal the other side's voice clearly ('Critics argue that...', 'Admittedly...') so you never sound like you are contradicting yourself.",
        "Answer the actual concern: admit what is reasonable in the objection, then pivot back ('However...', 'Even so...', 'While it is true that...') to show why your main point still holds.",
      ],
    },
    questions: [
      {
        id: "nay-01",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Fair Naysayer (No Strawman)",
        context: "Your view: Schools should ban smartphones during class.",
        prompt: "Which sentence states the opposing view fairly?",
        choices: [
          {
            id: "a",
            text: "People who disagree just want teenagers to stay addicted to their phones all day.",
          },
          {
            id: "b",
            text: "Some parents argue that students need their phones at school in case of an emergency.",
          },
          {
            id: "c",
            text: "Nobody who cares about education could ever support phones in school.",
          },
          {
            id: "d",
            text: "Opponents foolishly think texting is more important than learning.",
          },
        ],
        answerId: "b",
        hints: [
          "In \"They Say / I Say\", a strong essay answers the smartest version of the other side, not a silly caricature.",
        ],
        explanation:
          "Option B presents a real, reasonable concern (safety in an emergency). Options A, C, and D mock or exaggerate the other side (strawmanning).",
      },
      {
        id: "nay-02",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Fair Naysayer (No Strawman)",
        context: "Your view: Cities should build more protected bike lanes.",
        prompt:
          "Which sentence introduces a reasonable naysayer rather than a strawman?",
        choices: [
          {
            id: "a",
            text: "Car drivers are simply too lazy to exercise and hate seeing cyclists on the road.",
          },
          {
            id: "b",
            text: "Some drivers worry that turning car lanes into bike lanes could make rush-hour traffic worse.",
          },
          {
            id: "c",
            text: "People who oppose bike lanes want cities to stay polluted forever.",
          },
          {
            id: "d",
            text: "Anyone against bike lanes obviously has no concern for human safety.",
          },
        ],
        answerId: "b",
        hints: [
          "Look for a practical, respectful reason a real person might actually give.",
        ],
        explanation:
          "Option B gives a realistic objection about rush-hour congestion that you can then answer directly. The other choices attack drivers' motives instead of their argument.",
      },
      {
        id: "nay-03",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Fair Naysayer (No Strawman)",
        context:
          "Your view: Traditional zoos should gradually be replaced by larger wildlife sanctuaries.",
        prompt:
          "Which sentence represents the opposing view fairly before you reply to it?",
        choices: [
          {
            id: "a",
            text: "People who like zoos just enjoy watching sad animals trapped in tiny cages.",
          },
          {
            id: "b",
            text: "Supporters of zoos point out that many zoos help protect endangered species and teach children about wildlife.",
          },
          {
            id: "c",
            text: "Zoo owners only care about ticket money and never feed their animals properly.",
          },
          {
            id: "d",
            text: "Nobody with basic kindness can make a single argument in favour of zoos.",
          },
        ],
        answerId: "b",
        hints: [
          "Ask yourself: would someone who actually supports zoos recognise their own view in this sentence?",
        ],
        explanation:
          "Option B states the strongest real case for zoos (conservation and education). Answering a strong objection makes your own essay far more convincing.",
      },
      {
        id: "nay-04",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Signalling the Other Voice",
        prompt:
          "Pick the opening that makes it clear you are introducing the opposing view, not stating your own opinion.",
        beforeBlank: "",
        afterBlank:
          "a gap year can make it harder to get back into studying. However, most students return to university feeling more focused and motivated.",
        options: [
          "Critics argue that",
          "I strongly believe that",
          "It is a clear fact that",
          "In my opinion,",
        ],
        answer: "Critics argue that",
        hints: [
          "Notice the second sentence pivots with 'However' to defend gap years—so the first sentence must belong to the other side.",
        ],
        explanation:
          "'Critics argue that' clearly marks the first sentence as the naysayer's view so your reply in sentence 2 feels smooth instead of self-contradictory.",
      },
      {
        id: "nay-05",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Signalling the Other Voice",
        prompt:
          "Choose the word that signals a brief concession before you return to your main argument.",
        beforeBlank: "",
        afterBlank:
          ", studying online gives students less face-to-face contact with teachers. Nevertheless, recorded lessons let learners review difficult topics at their own pace.",
        options: ["Admittedly", "Therefore", "Finally", "Similarly"],
        answer: "Admittedly",
        hints: [
          "Which adverb tells the reader, 'I accept this drawback is true, and now I am about to reply to it'?",
        ],
        explanation:
          "'Admittedly' signals a fair concession to the naysayer and prepares the reader for the rebuttal introduced by 'Nevertheless'.",
      },
      {
        id: "nay-06",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Keeping Voices Separate",
        context: "Your view: High schools should teach basic personal finance.",
        prompt:
          "Which pair of sentences introduces an objection clearly without sounding self-contradictory?",
        choices: [
          {
            id: "a",
            text: "School timetables are already too full for any new subjects. Schools should add personal finance lessons.",
          },
          {
            id: "b",
            text: "I believe school timetables have no room for extra classes, yet I think finance classes should be required.",
          },
          {
            id: "c",
            text: "Some teachers worry that school timetables are already full. However, even one short lesson a week can teach teenagers the basics of budgeting.",
          },
          {
            id: "d",
            text: "Personal finance is impossible to fit into school schedules, and therefore every school should teach it.",
          },
        ],
        answerId: "c",
        hints: [
          "Make sure the opposing point is attributed to someone else ('Some teachers worry...') before you reply.",
        ],
        explanation:
          "Option C cleanly separates the naysayer's voice ('Some teachers worry...') from the writer's reply ('However, even one short lesson a week...'). The other options sound like the writer is arguing against themselves.",
      },
      {
        id: "nay-07",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Answering the Actual Objection",
        context:
          "Naysayer: \"Some managers worry that employees who work from home can feel lonely.\"",
        prompt: "Which reply directly answers this concern?",
        choices: [
          {
            id: "a",
            text: "However, working from home saves people a lot of money on bus tickets and petrol.",
          },
          {
            id: "b",
            text: "Still, I completely disagree because working from home is much better.",
          },
          {
            id: "c",
            text: "Even so, companies can prevent this by holding weekly team meetups and regular video calls.",
          },
          {
            id: "d",
            text: "Because of this, working from home is a bad idea and everyone should go back to the office.",
          },
        ],
        answerId: "c",
        hints: [
          "Check which choice actually talks about loneliness rather than changing the subject or giving up your side.",
        ],
        explanation:
          "Option C directly solves the loneliness concern (weekly meetups and video calls). Option A changes the topic to transport costs, B gives no reason, and D abandons your own view.",
      },
      {
        id: "nay-08",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Answering the Actual Objection",
        context:
          "Naysayer: \"Some parents worry that school uniforms stop children from expressing their personality.\"",
        prompt:
          "Which rebuttal directly addresses the concern about self-expression?",
        choices: [
          {
            id: "a",
            text: "However, school uniforms are usually much cheaper for families to buy.",
          },
          {
            id: "b",
            text: "Yet students can still express themselves through clubs, sports, art, and how they treat others.",
          },
          {
            id: "c",
            text: "Nevertheless, uniforms are a long tradition and schools should keep them.",
          },
          {
            id: "d",
            text: "Therefore, schools should cancel uniforms so children can wear whatever they want.",
          },
        ],
        answerId: "b",
        hints: [
          "Don't switch to cost or tradition—reply specifically to the claim about expressing personality.",
        ],
        explanation:
          "Option B answers the exact objection by showing that clothing is not the only way students express their personality.",
      },
      {
        id: "nay-09",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Answering the Actual Objection",
        context:
          "Naysayer: \"Critics say that taxing fast food is unfair because lower-income families rely on cheap meals.\"",
        prompt:
          "Which reply engages directly with the fairness and cost objection?",
        choices: [
          {
            id: "a",
            text: "However, fast food causes serious health problems, so people should avoid it anyway.",
          },
          {
            id: "b",
            text: "Yet governments can use the tax revenue to make fresh fruit and vegetables cheaper for those same families.",
          },
          {
            id: "c",
            text: "Still, critics are wrong because healthy eating is more important than prices.",
          },
          {
            id: "d",
            text: "As a result, fast food taxes clearly hurt poor families and should never be used.",
          },
        ],
        answerId: "b",
        hints: [
          "Look for the reply that solves the money problem for lower-income families rather than ignoring it.",
        ],
        explanation:
          "Option B directly answers the cost objection by explaining how the tax money can lower the price of healthy food for the same families.",
      },
      {
        id: "nay-10",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Strategic Concession",
        context: "Your view: University education should be free.",
        prompt:
          "Which sentence admits a real drawback while still defending your opinion?",
        choices: [
          {
            id: "a",
            text: "Making university free costs almost nothing and has no downsides at all.",
          },
          {
            id: "b",
            text: "Free university is too expensive for taxpayers, so students should pay for it themselves.",
          },
          {
            id: "c",
            text: "Admittedly, free university costs taxpayers money, but graduates usually earn more and pay higher taxes later.",
          },
          {
            id: "d",
            text: "Many people say university is expensive, and they are completely right that it should not be free.",
          },
        ],
        answerId: "c",
        hints: [
          "A good concession admits a real point ('costs taxpayers money') and then explains why your main view still wins.",
        ],
        explanation:
          "Option C avoids both traps: it does not pretend university is free to run (A), and it does not surrender to the other side (B, D).",
      },
      {
        id: "nay-11",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Strategic Concession",
        context:
          "Your view: A four-day workweek benefits both workers and companies.",
        prompt:
          "Which sentence concedes a fair limit without weakening your main argument?",
        choices: [
          {
            id: "a",
            text: "A four-day workweek works easily for every single job in the world with zero problems.",
          },
          {
            id: "b",
            text: "Because hospitals need staff seven days a week, a four-day workweek is impossible anywhere.",
          },
          {
            id: "c",
            text: "Of course, a four-day week may not fit every job, such as emergency medicine, yet in most offices staff get the same work done with less burnout.",
          },
          {
            id: "d",
            text: "Some employers complain about shorter weeks, and they are right that workers need five full days.",
          },
        ],
        answerId: "c",
        hints: [
          "Notice how narrowing the scope ('may not fit every job, ... yet in most offices...') keeps your claim realistic and strong.",
        ],
        explanation:
          "Option C uses strategic concession: it admits an obvious exception (emergency medicine) so the main claim about office jobs becomes much harder to attack.",
      },
      {
        id: "nay-12",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Strategic Concession",
        context:
          "Your view: Schools should teach students how to use AI tools responsibly rather than banning them.",
        prompt:
          "Which sentence concedes a valid concern while keeping your main argument intact?",
        choices: [
          {
            id: "a",
            text: "Students would never use AI to copy homework, so banning it makes no sense.",
          },
          {
            id: "b",
            text: "Because students might use AI to cheat, schools should ban all AI tools completely.",
          },
          {
            id: "c",
            text: "While it is true that some students may use AI to copy homework, teaching them how to check and question its answers prepares them better for real jobs.",
          },
          {
            id: "d",
            text: "Teachers are right that AI ruins student writing, so it does not belong in classrooms.",
          },
        ],
        answerId: "c",
        hints: [
          "Look for 'admit the real risk → show why your approach is still better'.",
        ],
        explanation:
          "Option C acknowledges the cheating risk honestly ('While it is true that...') and pivots cleanly to a stronger reason for guided AI education.",
      },
      {
        id: "nay-13",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Concession & Pivot Grammar",
        prompt:
          "Complete the sentence so the concession and reply flow smoothly.",
        beforeBlank: "",
        afterBlank:
          "daily homework can build good study habits, giving young children hours of extra work leaves them too tired to play and rest.",
        options: ["While it is true that", "Despite", "However,", "Because"],
        answer: "While it is true that",
        hints: [
          "The first half is a full clause ('daily homework can build...') followed by a comma and the opposite point.",
        ],
        explanation:
          "'While it is true that' introduces a full concessive clause smoothly before you pivot to your main point in the second half of the sentence.",
      },
      {
        id: "nay-14",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Concession & Pivot Grammar",
        prompt:
          "Choose the transition that pivots cleanly from the naysayer to your reply after a semicolon.",
        beforeBlank:
          "Some people say living abroad makes students feel homesick;",
        afterBlank:
          ", dealing with a new culture helps young people become much more independent.",
        options: ["however", "although", "despite", "because"],
        answer: "however",
        hints: [
          "Look at the punctuation: there is a semicolon before the blank and a comma right after it.",
        ],
        explanation:
          "After a semicolon (and before a comma), 'however' pivots cleanly from the objection to your counter-point. 'Although' and 'despite' cannot sit between a semicolon and a comma here.",
      },
      {
        id: "nay-15",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Naysayer Pivot Phrase",
        prompt:
          "Pick the natural academic phrase that connects the objection to what it misses.",
        beforeBlank:
          "A common objection is that everyone can read online now;",
        afterBlank:
          "many low-income families still depend on public libraries for free books, quiet study space, and internet access.",
        options: [
          "this view overlooks the fact that",
          "despite the fact that",
          "although it is true that",
          "for example because",
        ],
        answer: "this view overlooks the fact that",
        hints: [
          "After a semicolon, you need a complete clause ('this view overlooks...') that introduces the gap in the naysayer's argument.",
        ],
        explanation:
          "'This view overlooks the fact that...' is a clear, flexible \"They Say / I Say\" template for pointing out what a counterargument leaves out.",
      },
    ],
  },
];
