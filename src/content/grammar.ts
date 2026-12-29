import type { Lesson } from "@/types";

export const grammarLessons: Lesson[] = [
  {
    slug: "clauses-and-agreement",
    unitSlug: "grammar",
    title: "Agreement & Relative Clauses",
    studyTip: {
      title: "High-band clause checklist",
      bullets: [
        "Find the true head noun of the subject—ignore words inside prepositional phrases ('of ...', 'among ...', 'in ...').",
        "Use 'which' (never 'that') in non-defining relative clauses set off by commas.",
        "Check that an opening participle phrase ('Designed to ...', 'Having analysed ...') modifies the exact subject right after the comma.",
      ],
    },
    questions: [
      {
        id: "gram-01",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Subject–Verb Agreement",
        prompt: "Select the verb form that agrees with the grammatical subject.",
        beforeBlank:
          "The rapid expansion of short-term holiday rentals across historic neighbourhoods",
        afterBlank:
          "driven up long-term housing costs for local residents.",
        options: ["has", "have", "were", "are"],
        answer: "has",
        hints: [
          "Strip out the prepositional phrases ('of short-term holiday rentals', 'across historic neighbourhoods').",
          "The singular head noun is 'expansion'.",
        ],
        explanation:
          "The head noun of the subject is singular ('expansion'), not 'rentals' or 'neighbourhoods', so it takes the singular auxiliary 'has' ('has driven up').",
      },
      {
        id: "gram-02",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Non-Defining Relative Clause",
        prompt: "Choose the correct relative pronoun for this non-defining clause.",
        beforeBlank:
          "Geothermal heating relies on subterranean warmth,",
        afterBlank:
          "remains remarkably stable regardless of surface weather.",
        options: ["which", "that", "what", "whom"],
        answer: "which",
        hints: [
          "Notice the comma before the blank—this introduces extra (non-defining) information.",
          "In standard academic English, 'that' cannot follow a comma in a non-defining relative clause.",
        ],
        explanation:
          "Non-defining relative clauses separated by a comma require 'which' (for things) rather than 'that' or 'what'.",
      },
      {
        id: "gram-03",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Dangling Participle",
        prompt:
          "Which sentence avoids a dangling modifier and is grammatically accurate?",
        choices: [
          {
            id: "a",
            text: "Having reviewed forty clinical trials, the new treatment appeared effective to the researchers.",
          },
          {
            id: "b",
            text: "Having reviewed forty clinical trials, the researchers concluded that the new treatment was effective.",
          },
          {
            id: "c",
            text: "Reviewing forty clinical trials, the effectiveness of the treatment was confirmed.",
          },
          {
            id: "d",
            text: "After reviewing forty clinical trials, the data suggested the treatment worked.",
          },
        ],
        answerId: "b",
        hints: [
          "Ask yourself: who actually reviewed the forty clinical trials?",
          "That person or group must appear immediately after the comma as the main subject.",
        ],
        explanation:
          "Only option B places 'the researchers' directly after the introductory participle phrase 'Having reviewed forty clinical trials'. In A, C, and D, the sentence implies the treatment, effectiveness, or data reviewed the trials.",
      },
      {
        id: "gram-04",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Complex Agreement",
        prompt: "Choose the correct verb form for 'A number of' vs. 'The number of'.",
        beforeBlank:
          "The number of university graduates pursuing apprenticeships in clean energy",
        afterBlank:
          "risen steadily over the past five years.",
        options: ["has", "have", "are", "were"],
        answer: "has",
        hints: [
          "Distinguish 'A number of students have...' (plural meaning 'several') from 'The number of students has...' (singular statistic).",
          "Here the subject is the singular figure 'The number'.",
        ],
        explanation:
          "'The number of + plural noun' refers to a single numerical figure and always takes a singular verb ('has risen').",
      },
      {
        id: "gram-05",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Possessive Relative Pronoun",
        prompt: "Select the word that correctly links the clause.",
        beforeBlank:
          "Coastal towns",
        afterBlank:
          "economies depend heavily on summer tourism are investing in off-season cultural festivals.",
        options: ["whose", "which", "that", "who's"],
        answer: "whose",
        hints: [
          "The economies belong to the coastal towns.",
          "Remember that 'whose' can be used for inanimate nouns (like towns or studies) in formal English; 'who's' means 'who is'.",
        ],
        explanation:
          "'Whose' is the possessive relative determiner for both people and places/things ('towns whose economies depend...').",
      },
      {
        id: "gram-11",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Each / Every Agreement",
        prompt: "Select the verb that agrees with 'Each of'.",
        beforeBlank:
          "Each of the coastal monitoring stations installed last winter",
        afterBlank:
          "wave height and salinity every fifteen minutes.",
        options: ["records", "record", "are recording", "have recorded"],
        answer: "records",
        hints: [
          "'Each' is always grammatically singular, even when followed by 'of + plural noun'.",
        ],
        explanation:
          "'Each of + plural noun' takes a singular verb ('records').",
      },
      {
        id: "gram-12",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Preposition + Relative Pronoun",
        prompt: "Complete the formal relative clause accurately.",
        beforeBlank:
          "The criteria",
        afterBlank:
          "grant applications are evaluated must be published before the deadline.",
        options: ["by which", "by that", "which", "who"],
        answer: "by which",
        hints: [
          "Applications are evaluated 'by' certain criteria.",
          "In formal academic English, a preposition can precede 'which', never 'that'.",
        ],
        explanation:
          "'The criteria by which grant applications are evaluated' is the accurate formal relative clause; 'that' cannot follow a preposition.",
      },
    ],
  },
  {
    slug: "passive-inversion-conditionals",
    unitSlug: "grammar",
    title: "Passive, Conditionals & Inversion",
    studyTip: {
      title: "Using advanced structures cleanly",
      bullets: [
        "Negative or restrictive adverbs at the start of a sentence ('Not only', 'Rarely', 'Seldom') trigger auxiliary–subject inversion ('Not only did it reduce...').",
        "In IELTS Writing Task 1 processes, use passive voice when the action matters more than who performs it ('the beans are roasted').",
        "Keep conditional verb tenses aligned across the 'if' clause and main clause.",
      ],
    },
    questions: [
      {
        id: "gram-06",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Negative Inversion",
        prompt: "Complete the inverted sentence accurately.",
        beforeBlank: "Not only",
        afterBlank:
          "traffic congestion in the city centre, but it also improved air quality near schools.",
        options: [
          "did the low-emission zone reduce",
          "the low-emission zone reduced",
          "reduced the low-emission zone",
          "the low-emission zone did reduce",
        ],
        answer: "did the low-emission zone reduce",
        hints: [
          "When 'Not only' begins a clause, invert the auxiliary verb and the subject (just like a question).",
          "In the past simple, use 'did + subject + base verb'.",
        ],
        explanation:
          "Fronting 'Not only' requires auxiliary–subject inversion: 'Not only did the low-emission zone reduce...'.",
      },
      {
        id: "gram-07",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Process Passive",
        prompt: "Choose the correct passive form for an academic process description.",
        beforeBlank:
          "Once the harvested cocoa pods are split open, the raw beans",
        afterBlank:
          "under banana leaves for up to six days to ferment.",
        options: ["are placed", "placed", "are placing", "have placing"],
        answer: "are placed",
        hints: [
          "Do the beans place themselves, or does someone place them?",
          "Use present simple passive ('are' + past participle) to describe standard stages of a process.",
        ],
        explanation:
          "Process descriptions in IELTS Writing Task 1 use the present simple passive ('are placed') because the beans receive the action.",
      },
      {
        id: "gram-08",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Third Conditional",
        prompt: "Complete this counterfactual statement about a past policy.",
        beforeBlank:
          "Had the municipality upgraded its drainage network earlier, last autumn's floods",
        afterBlank:
          "far less property damage.",
        options: [
          "would have caused",
          "will have caused",
          "would cause",
          "had caused",
        ],
        answer: "would have caused",
        hints: [
          "'Had the municipality upgraded...' is an inverted third conditional (= 'If the municipality had upgraded...').",
          "For a past result, pair it with 'would have + past participle'.",
        ],
        explanation:
          "Inverted third conditionals ('Had + subject + past participle') pair with 'would have + past participle' to express an unreal past result.",
      },
      {
        id: "gram-09",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Formal Conditional",
        prompt:
          "Which sentence uses a formal conditional structure accurately for an IELTS Task 2 essay?",
        choices: [
          {
            id: "a",
            text: "Were governments to subsidise public rail fares, commuter car usage would likely decline.",
          },
          {
            id: "b",
            text: "Were governments subsidising public rail fares, commuter car usage will decline.",
          },
          {
            id: "c",
            text: "If governments would subsidise public rail fares, commuter car usage declined.",
          },
          {
            id: "d",
            text: "Should governments subsidised public rail fares, commuter car usage would decline.",
          },
        ],
        answerId: "a",
        hints: [
          "Check the verb form after inverted 'Were' or 'Should', and check tense alignment with 'would'.",
          "'Were + subject + to-infinitive, ... would + base verb' is the standard formal second conditional.",
        ],
        explanation:
          "Option A accurately uses the inverted second conditional ('Were governments to subsidise..., ... would likely decline'). In C, 'would' does not belong inside the 'if' clause; in D, 'Should' requires a base verb ('subsidise').",
      },
      {
        id: "gram-10",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Reporting Verbs & Tense",
        prompt: "Select the grammatically sound structure to report an academic claim.",
        beforeBlank:
          "Early archaeological models",
        afterBlank:
          "that trade routes across the steppe emerged only after horses were domesticated.",
        options: [
          "suggested",
          "were suggested",
          "have been suggesting by",
          "suggesting",
        ],
        answer: "suggested",
        hints: [
          "Is the subject ('Early archaeological models') performing the verb 'suggest'?",
          "Active past simple fits historical models that proposed a claim.",
        ],
        explanation:
          "Models themselves 'suggested' a conclusion (active voice). 'Were suggested' would wrongly imply someone suggested the models.",
      },
      {
        id: "gram-13",
        type: "cloze",
        difficulty: "band-8-plus",
        skillTag: "Restrictive Inversion",
        prompt: "Choose the correctly inverted clause after 'Seldom'.",
        beforeBlank: "Seldom",
        afterBlank:
          "such rapid shifts in migratory bird routes over a single decade.",
        options: [
          "have ornithologists documented",
          "ornithologists have documented",
          "documented ornithologists",
          "ornithologists documented",
        ],
        answer: "have ornithologists documented",
        hints: [
          "'Seldom' at the beginning of a sentence triggers auxiliary–subject inversion.",
        ],
        explanation:
          "Fronted 'Seldom' requires inversion: 'Seldom have ornithologists documented...'.",
      },
      {
        id: "gram-14",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Passive Infinitive",
        prompt: "Select the accurate passive structure after a modal verb.",
        beforeBlank:
          "Historic timber bridges must",
        afterBlank:
          "regularly to prevent moisture damage inside load-bearing joints.",
        options: ["be inspected", "inspect", "inspecting", "been inspected"],
        answer: "be inspected",
        hints: [
          "Bridges receive the action of inspecting, and 'must' is followed by a bare infinitive.",
        ],
        explanation:
          "Modal passive form is 'modal + be + past participle' ('must be inspected').",
      },
    ],
  },
];
