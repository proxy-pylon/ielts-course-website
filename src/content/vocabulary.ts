import type { Lesson } from "@/types";

export const vocabularyLessons: Lesson[] = [
  {
    slug: "common-ielts-vocabulary",
    unitSlug: "vocabulary",
    title: "Common IELTS Vocabulary",
    studyTip: {
      title: "Using context for high-frequency IELTS words",
      bullets: [
        "IELTS Reading frequently swaps everyday words ('needed', 'dropped', 'cheap') for common academic equivalents ('essential', 'declined', 'affordable').",
        "Look at surrounding clue words ('because', 'although', 'such as') to tell whether the word has a positive, negative, or neutral meaning.",
        "Test your chosen answer by substituting it directly into the original sentence.",
      ],
    },
    questions: [
      {
        id: "vocab-c01",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Common IELTS Synonym",
        context:
          "Clean drinking water is essential for maintaining public health in fast-growing cities.",
        prompt: "In this sentence, 'essential' is closest in meaning to:",
        choices: [
          { id: "a", text: "completely necessary" },
          { id: "b", text: "occasionally helpful" },
          { id: "c", text: "too expensive" },
          { id: "d", text: "hard to measure" },
        ],
        answerId: "a",
        hints: [
          "Think about how important clean drinking water is for public health.",
        ],
        explanation:
          "'Essential' means completely necessary or vital—one of the most common IELTS paraphrases for 'needed' or 'crucial'.",
      },
      {
        id: "vocab-c02",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Trend Vocabulary",
        context:
          "Printed newspaper sales declined steadily over the past decade as more readers switched to mobile news apps.",
        prompt: "What does 'declined' mean in this context?",
        choices: [
          { id: "a", text: "stayed the same" },
          { id: "b", text: "fell gradually" },
          { id: "c", text: "doubled quickly" },
          { id: "d", text: "became free" },
        ],
        answerId: "b",
        hints: [
          "If more readers switched to mobile apps, what happened to printed newspaper sales?",
        ],
        explanation:
          "In IELTS charts and reading passages, 'declined' is a common synonym for 'decreased' or 'fell'.",
      },
      {
        id: "vocab-c03",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Common IELTS Synonym",
        context:
          "Daily walking for thirty minutes has proven beneficial for both heart health and sleep quality.",
        prompt: "In this sentence, 'beneficial' means:",
        choices: [
          { id: "a", text: "dangerous" },
          { id: "b", text: "helpful and positive" },
          { id: "c", text: "exhausting" },
          { id: "d", text: "unusual" },
        ],
        answerId: "b",
        hints: [
          "Notice the root 'bene-' (good), as in 'benefit'.",
        ],
        explanation:
          "'Beneficial' means helpful, useful, or producing a good effect.",
      },
      {
        id: "vocab-c04",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Problem Vocabulary",
        context:
          "Several regional hospitals face a serious shortage of trained nurses during the winter flu season.",
        prompt: "What does 'shortage' mean here?",
        choices: [
          { id: "a", text: "an oversupply" },
          { id: "b", text: "a lack or insufficient number" },
          { id: "c", text: "a training programme" },
          { id: "d", text: "a sudden salary increase" },
        ],
        answerId: "b",
        hints: [
          "Think of 'short of'—not having enough of something.",
        ],
        explanation:
          "A 'shortage' is a situation in which there is not enough of something needed.",
      },
      {
        id: "vocab-c05",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Common IELTS Synonym",
        context:
          "Commuters are far more likely to leave their cars at home when local train services are frequent and reliable.",
        prompt: "In this context, 'reliable' is closest in meaning to:",
        choices: [
          { id: "a", text: "dependable and consistent" },
          { id: "b", text: "newly decorated" },
          { id: "c", text: "crowded during rush hour" },
          { id: "d", text: "privately owned" },
        ],
        answerId: "a",
        hints: [
          "'Reliable' comes from 'rely on'—something you can count on to run on time.",
        ],
        explanation:
          "'Reliable' means dependable and able to be trusted to work consistently.",
      },
      {
        id: "vocab-c06",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Action Verb",
        context:
          "To meet rising passenger demand, the city council plans to expand the underground rail network into three eastern suburbs.",
        prompt: "What does 'expand' mean in this sentence?",
        choices: [
          { id: "a", text: "shut down temporarily" },
          { id: "b", text: "make larger or extend" },
          { id: "c", text: "reduce ticket prices" },
          { id: "d", text: "replace with buses" },
        ],
        answerId: "b",
        hints: [
          "Notice the goal is 'to meet rising passenger demand' by reaching three more suburbs.",
        ],
        explanation:
          "'Expand' means to grow larger, increase in size, or extend into more areas.",
      },
      {
        id: "vocab-c07",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Environment & Heritage",
        context:
          "Strict building rules were introduced to preserve the historic stone bridges along the old trade route.",
        prompt: "In this sentence, 'preserve' is closest in meaning to:",
        choices: [
          { id: "a", text: "demolish safely" },
          { id: "b", text: "protect and keep in good condition" },
          { id: "c", text: "repaint in modern colours" },
          { id: "d", text: "sell to private collectors" },
        ],
        answerId: "b",
        hints: [
          "Why would strict rules apply to historic bridges?",
        ],
        explanation:
          "'Preserve' means to protect something valuable so it stays undamaged over time.",
      },
      {
        id: "vocab-c08",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Economics & Daily Life",
        context:
          "Mass production has made rooftop solar panels far more affordable for ordinary households than they were fifteen years ago.",
        prompt: "What does 'affordable' mean here?",
        choices: [
          { id: "a", text: "reasonably priced enough for people to buy" },
          { id: "b", text: "difficult to install on old roofs" },
          { id: "c", text: "available only in large cities" },
          { id: "d", text: "less durable than older models" },
        ],
        answerId: "a",
        hints: [
          "Think of the verb 'afford'—having enough money to pay for something.",
        ],
        explanation:
          "'Affordable' means priced low enough that ordinary people can pay for it.",
      },
      {
        id: "vocab-c09",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Geography & Society",
        context:
          "Improved high-speed internet has allowed small businesses in rural villages to reach customers across the country.",
        prompt: "In this sentence, 'rural' means:",
        choices: [
          { id: "a", text: "located in crowded downtown centres" },
          { id: "b", text: "relating to the countryside rather than cities" },
          { id: "c", text: "built near major airports" },
          { id: "d", text: "focused on heavy manufacturing" },
        ],
        answerId: "b",
        hints: [
          "Notice the word 'villages' right after 'rural'—it is the opposite of 'urban'.",
        ],
        explanation:
          "'Rural' describes countryside areas and villages, in contrast to 'urban' (city) areas.",
      },
      {
        id: "vocab-c10",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Degree & Impact",
        context:
          "Switching to LED streetlights led to a significant drop in the town's annual electricity bill.",
        prompt: "In this context, 'significant' is closest in meaning to:",
        choices: [
          { id: "a", text: "too tiny to notice" },
          { id: "b", text: "large and noticeable" },
          { id: "c", text: "temporary and brief" },
          { id: "d", text: "accidental" },
        ],
        answerId: "b",
        hints: [
          "In IELTS Reading and Writing, 'significant' often paraphrases 'major' or 'considerable'.",
        ],
        explanation:
          "'Significant' means large or important enough to have a noticeable effect.",
      },
    ],
  },
  {
    slug: "academic-collocations",
    unitSlug: "vocabulary",
    title: "Academic Collocations",
    studyTip: {
      title: "Why collocations lift your Lexical Resource score",
      bullets: [
        "IELTS examiners look for natural word partnerships ('mitigate the impact', 'pose a threat') rather than rare words used awkwardly.",
        "Pay close attention to the exact verb that governs abstract academic nouns like 'risk', 'shortage', 'consensus', or 'reform'.",
        "Check register: avoid overly informal verbs ('make worse', 'big gap') when a precise academic collocation fits ('exacerbate', 'widening disparity').",
      ],
    },
    questions: [
      {
        id: "vocab-01",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Verb + Noun Collocation",
        prompt: "Select the most natural academic verb to collocate with 'the impact'.",
        beforeBlank:
          "Restoring coastal mangrove belts is one of the most cost-effective ways to",
        afterBlank:
          "the impact of seasonal storm surges.",
        options: ["mitigate", "shrink", "drop", "abolish"],
        answer: "mitigate",
        hints: [
          "You need a formal verb meaning 'make less severe or harmful'.",
          "'Abolish' applies to laws or systems, not storm impacts.",
        ],
        explanation:
          "'Mitigate the impact (of something)' is a core Band 8+ academic collocation meaning to reduce the severity of a harmful effect.",
      },
      {
        id: "vocab-02",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Verb + Noun Collocation",
        prompt: "Choose the verb that naturally pairs with 'a serious threat'.",
        beforeBlank:
          "Unregulated groundwater extraction can",
        afterBlank:
          "a serious threat to wetland biodiversity.",
        options: ["pose", "do", "commit", "deliver"],
        answer: "pose",
        hints: [
          "Think of the standard English collocation: '___ a threat / risk / challenge to'.",
        ],
        explanation:
          "In academic English, 'pose' is the standard verb collocating with 'a threat', 'a risk', or 'a challenge'.",
      },
      {
        id: "vocab-03",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Precision Verb",
        prompt: "Pick the formal verb meaning 'make an existing problem worse'.",
        beforeBlank:
          "Restricting new residential construction near transit hubs will only",
        afterBlank:
          "the city's existing affordability crisis.",
        options: ["exacerbate", "deteriorate", "inflate", "provoke"],
        answer: "exacerbate",
        hints: [
          "Note that 'deteriorate' is normally intransitive ('conditions deteriorated'), whereas the blank needs a transitive verb taking 'the crisis' as its object.",
          "Look for the verb meaning 'worsen an already bad situation'.",
        ],
        explanation:
          "'Exacerbate' is transitive and collocates naturally with problems like 'a crisis', 'shortages', or 'inequality'.",
      },
      {
        id: "vocab-04",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Adjective + Noun Collocation",
        prompt: "Select the adjective that forms a natural collocation with 'contrast'.",
        beforeBlank:
          "The report highlights a",
        afterBlank:
          "contrast between rapidly expanding urban transit networks and underfunded rural bus routes.",
        options: ["stark", "heavy", "steep", "strict"],
        answer: "stark",
        hints: [
          "Which adjective commonly describes a very sharp, unmistakable difference?",
        ],
        explanation:
          "'A stark contrast' is a high-frequency academic collocation meaning a very clear and striking difference.",
      },
      {
        id: "vocab-05",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Academic Noun Collocation",
        prompt: "Choose the adjective that naturally modifies 'consensus'.",
        beforeBlank:
          "Although economists still debate exact tax rates, there is a",
        afterBlank:
          "consensus that transparent pricing encourages cleaner industrial practices.",
        options: ["broad", "tall", "thick", "crowded"],
        answer: "broad",
        hints: [
          "Think of the natural partnership meaning 'widespread agreement among experts'.",
        ],
        explanation:
          "'A broad consensus' (or 'widespread consensus') is the idiomatic academic collocation for general agreement.",
      },
      {
        id: "vocab-11",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Verb + Noun Collocation",
        prompt: "Choose the verb that collocates naturally with 'significant funding'.",
        beforeBlank:
          "Regional universities have urged lawmakers to",
        afterBlank:
          "significant funding to long-term climate adaptation research.",
        options: ["allocate", "hand", "spread", "divide"],
        answer: "allocate",
        hints: [
          "Look for the formal verb meaning 'assign resources or funds for a specific purpose'.",
        ],
        explanation:
          "'Allocate funding / resources to' is a core IELTS academic collocation.",
      },
      {
        id: "vocab-12",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Adjective + Noun Collocation",
        prompt: "Select the adjective that forms a natural collocation with 'evidence'.",
        beforeBlank:
          "Longitudinal brain-imaging studies have produced",
        afterBlank:
          "evidence that regular aerobic exercise supports memory in older adults.",
        options: ["compelling", "heavy", "loud", "steep"],
        answer: "compelling",
        hints: [
          "Which adjective means 'convincing and hard to ignore' when modifying 'evidence' or 'argument'?",
        ],
        explanation:
          "'Compelling evidence' is a natural Band 8+ academic collocation meaning strong, persuasive evidence.",
      },
    ],
  },
  {
    slug: "advanced-vocabulary",
    unitSlug: "vocabulary",
    title: "Advanced Vocabulary",
    studyTip: {
      title: "Decoding Band 8–9 academic terms",
      bullets: [
        "Use contrast signals ('yet', 'whereas', 'although', 'once regarded as') to pin down the exact nuance of unfamiliar Passage 3 terms.",
        "Pay attention to register and precision—two choices may share a general tone while only one matches the exact logic of the sentence.",
        "Plug your choice back into the sentence to verify both meaning and logical flow.",
      ],
    },
    questions: [
      {
        id: "vocab-06",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Academic Verb",
        context:
          "Ice-core samples drilled in Antarctica corroborate historical ship logs indicating a sudden cooling period in the early seventeenth century.",
        prompt: "In this sentence, 'corroborate' is closest in meaning to:",
        choices: [
          { id: "a", text: "contradict" },
          { id: "b", text: "confirm with supporting evidence" },
          { id: "c", text: "replace completely" },
          { id: "d", text: "delay" },
        ],
        answerId: "b",
        hints: [
          "Notice that both ice-core samples and ship logs point to the same cooling period.",
        ],
        explanation:
          "'Corroborate' means to confirm or support a statement, theory, or finding with independent evidence.",
      },
      {
        id: "vocab-07",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Precision Adjective",
        context:
          "Because the small coastal colony depends on a single seasonal food source, its long-term survival remains precarious.",
        prompt: "What does 'precarious' mean in this context?",
        choices: [
          { id: "a", text: "secure and self-sustaining" },
          { id: "b", text: "uncertain and vulnerable to collapse" },
          { id: "c", text: "deliberately hidden from view" },
          { id: "d", text: "rapidly expanding" },
        ],
        answerId: "b",
        hints: [
          "Relying on only 'a single seasonal food source' creates vulnerability.",
        ],
        explanation:
          "'Precarious' describes a fragile, insecure situation that could easily fail if conditions change.",
      },
      {
        id: "vocab-08",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "IELTS Paraphrase Match",
        context:
          "Once regarded as a luxury reserved for major research hospitals, portable ultrasound scanners have become virtually ubiquitous across rural clinics.",
        prompt: "Which phrase best paraphrases 'virtually ubiquitous'?",
        choices: [
          { id: "a", text: "almost everywhere" },
          { id: "b", text: "prohibitively expensive" },
          { id: "c", text: "outdated and rarely used" },
          { id: "d", text: "strictly regulated" },
        ],
        answerId: "a",
        hints: [
          "Contrast 'Once regarded as a luxury reserved for major research hospitals' with the present situation in rural clinics.",
        ],
        explanation:
          "'Ubiquitous' means present or found everywhere; 'virtually ubiquitous' paraphrases 'found almost everywhere'.",
      },
      {
        id: "vocab-09",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Economic Feasibility",
        context:
          "Without cheaper grid-scale batteries, tidal turbines were dismissed as technically impressive yet commercially unviable.",
        prompt: "In this sentence, 'commercially unviable' means:",
        choices: [
          { id: "a", text: "unable to succeed economically in practice" },
          { id: "b", text: "harmful to marine habitats" },
          { id: "c", text: "impossible to engineer physically" },
          { id: "d", text: "widely adopted by private utilities" },
        ],
        answerId: "a",
        hints: [
          "Notice the contrast 'technically impressive YET commercially unviable'—engineering worked, but business practicality did not.",
        ],
        explanation:
          "'Viable' means capable of working successfully; 'commercially unviable' means not financially practical to operate in the market.",
      },
      {
        id: "vocab-10",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Technology & Change",
        context:
          "Satellite navigation rendered traditional paper nautical charts largely obsolete for routine route planning, though mariners still train with them as a backup.",
        prompt: "What does 'obsolete' mean here?",
        choices: [
          { id: "a", text: "more accurate than digital alternatives" },
          { id: "b", text: "no longer used because something newer replaced it" },
          { id: "c", text: "legally banned from commercial ships" },
          { id: "d", text: "difficult to store on board" },
        ],
        answerId: "b",
        hints: [
          "Notice why paper charts are now kept only 'as a backup' after satellite navigation arrived.",
        ],
        explanation:
          "'Obsolete' means out of date and no longer in everyday use because it has been superseded by newer technology.",
      },
      {
        id: "vocab-13",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Quantity & Scale",
        context:
          "Although early electric vehicles produced negligible tailpipe emissions, battery manufacturing still carried a measurable environmental footprint.",
        prompt: "What does 'negligible' mean in this sentence?",
        choices: [
          { id: "a", text: "so small as to be virtually insignificant" },
          { id: "b", text: "difficult to measure legally" },
          { id: "c", text: "harmful to urban air quality" },
          { id: "d", text: "rapidly increasing over time" },
        ],
        answerId: "a",
        hints: [
          "Contrast 'negligible tailpipe emissions' with 'a measurable environmental footprint'.",
        ],
        explanation:
          "'Negligible' means so tiny or unimportant as not to be worth considering.",
      },
      {
        id: "vocab-14",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Passage 3 Adjective",
        context:
          "Architects designed the modular shelter to be dismantled and relocated within hours, making it ideal for ephemeral disaster-relief camps.",
        prompt: "In this context, 'ephemeral' is closest in meaning to:",
        choices: [
          { id: "a", text: "heavily fortified" },
          { id: "b", text: "short-lived or temporary" },
          { id: "c", text: "permanently anchored" },
          { id: "d", text: "privately financed" },
        ],
        answerId: "b",
        hints: [
          "Notice the shelter is built 'to be dismantled and relocated within hours'.",
        ],
        explanation:
          "'Ephemeral' means lasting for only a short time—fitting temporary relief camps.",
      },
      {
        id: "vocab-15",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Academic Precision",
        context:
          "Because the survey question used ambiguous phrasing, half of the respondents interpreted it as referring to weekly rather than monthly spending.",
        prompt: "What does 'ambiguous' mean in this sentence?",
        choices: [
          { id: "a", text: "open to more than one interpretation; unclear" },
          { id: "b", text: "deliberately rude or offensive" },
          { id: "c", text: "backed by strong statistical proof" },
          { id: "d", text: "translated from another language" },
        ],
        answerId: "a",
        hints: [
          "Notice that respondents interpreted the exact same phrasing in two different ways.",
        ],
        explanation:
          "'Ambiguous' means unclear or having more than one possible meaning.",
      },
      {
        id: "vocab-16",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Cause & Harm",
        context:
          "Chronic exposure to late-night traffic noise has a detrimental effect on children's reading comprehension and daytime attention.",
        prompt: "In this context, 'detrimental' is closest in meaning to:",
        choices: [
          { id: "a", text: "harmful or damaging" },
          { id: "b", text: "surprisingly beneficial" },
          { id: "c", text: "barely noticeable" },
          { id: "d", text: "expensive to study" },
        ],
        answerId: "a",
        hints: [
          "Think about what chronic late-night noise does to sleep and daytime focus.",
        ],
        explanation:
          "'Detrimental' is a high-frequency IELTS academic synonym for 'harmful' or 'damaging'.",
      },
      {
        id: "vocab-17",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Growth & Spread",
        context:
          "Once smartphone cameras improved and cellular data became cheaper, independent video podcasts began to proliferate across every niche topic.",
        prompt: "What does 'proliferate' mean here?",
        choices: [
          { id: "a", text: "disappear rapidly" },
          { id: "b", text: "multiply and spread quickly in number" },
          { id: "c", text: "merge into a single network" },
          { id: "d", text: "require formal government approval" },
        ],
        answerId: "b",
        hints: [
          "When tools get better and cheaper, what happens to the number of creators across every niche?",
        ],
        explanation:
          "'Proliferate' means to increase rapidly in numbers or spread widely.",
      },
    ],
  },
];
