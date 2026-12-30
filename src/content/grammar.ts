import type { Lesson } from "@/types";

export const grammarLessons: Lesson[] = [
  {
    slug: "present-simple",
    unitSlug: "grammar",
    title: "Present Simple",
    studyTip: {
      title: "Present Simple essentials",
      bullets: [
        "Use Present Simple for general truths, scientific facts, routines, and permanent situations ('Water boils at 100°C').",
        "Add -s / -es for singular third-person subjects (he, she, it, the report, a student).",
        "After 'does not' / 'do not' and in questions ('Does it...'), always return the main verb to its base form (no -s!).",
      ],
    },
    questions: [
      {
        id: "ps-01",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Third-Person Singular",
        prompt: "Choose the correct Present Simple verb form.",
        beforeBlank: "The university library",
        afterBlank: "at 7:30 a.m. every weekday during the exam period.",
        options: ["opens", "open", "opening", "opened"],
        answer: "opens",
        hints: [
          "'The university library' is a singular third-person subject ('it'), and 'every weekday' signals a regular schedule.",
        ],
        explanation:
          "Singular third-person subjects take -s in Present Simple ('The university library opens...').",
      },
      {
        id: "ps-02",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Negative Present Simple",
        prompt: "Complete the negative Present Simple sentence accurately.",
        beforeBlank: "This regional train",
        afterBlank: "at smaller suburban stations during rush hour.",
        options: ["does not stop", "does not stops", "do not stop", "not stops"],
        answer: "does not stop",
        hints: [
          "Singular subject ('This regional train') uses 'does not', followed by the base verb without -s.",
        ],
        explanation:
          "Negative Present Simple for he/she/it is 'does not + base verb' ('does not stop').",
      },
      {
        id: "ps-03",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Plural Subject Fact",
        prompt: "Select the Present Simple verb for this scientific fact.",
        beforeBlank: "Mangrove forests",
        afterBlank: "coastal towns from erosion by absorbing wave energy.",
        options: ["protect", "protects", "protecting", "is protecting"],
        answer: "protect",
        hints: [
          "'Mangrove forests' is plural ('they'), so the verb takes no -s.",
        ],
        explanation:
          "Plural subjects use the base form in Present Simple ('Mangrove forests protect...').",
      },
      {
        id: "ps-04",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Spelling -es / -ies",
        prompt: "Choose the correctly spelled Present Simple form.",
        beforeBlank: "Every autumn, this airline",
        afterBlank: "hundreds of students between London and Almaty.",
        options: ["carries", "carrys", "carry", "carrying"],
        answer: "carries",
        hints: [
          "Verbs ending in consonant + y ('carry') change y to -ies for singular subjects.",
        ],
        explanation:
          "With a singular subject ('this airline'), 'carry' becomes 'carries' (consonant + y → -ies).",
      },
      {
        id: "ps-05",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Present Simple Question",
        prompt: "Which Present Simple question is grammatically correct?",
        choices: [
          { id: "a", text: "Does solar panels work well in winter?" },
          { id: "b", text: "Do solar panels works well in winter?" },
          { id: "c", text: "Do solar panels work well in winter?" },
          { id: "d", text: "Are solar panels work well in winter?" },
        ],
        answerId: "c",
        hints: [
          "'Solar panels' is plural → use 'Do', and keep the main verb in its base form ('work').",
        ],
        explanation:
          "Present Simple questions with a plural subject use 'Do + subject + base verb' ('Do solar panels work...').",
      },
      {
        id: "ps-06",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "State Verbs",
        prompt: "Select the accurate verb form for this state verb.",
        beforeBlank: "The final research report",
        afterBlank: "three separate case studies on public transport.",
        options: ["contains", "is containing", "contain", "containing"],
        answer: "contains",
        hints: [
          "'Contain' is a state verb describing what is inside something—it is normally used in Present Simple, not continuous.",
        ],
        explanation:
          "State verbs like 'contain', 'include', and 'consist of' take Present Simple ('The report contains...').",
      },
    ],
  },
  {
    slug: "past-simple",
    unitSlug: "grammar",
    title: "Past Simple (Regular & Irregular)",
    studyTip: {
      title: "Past Simple essentials",
      bullets: [
        "Use Past Simple for finished actions at a specific past time ('in 2015', 'last decade', 'yesterday').",
        "Regular verbs add -ed ('developed', 'studied'), while irregular verbs change form ('began', 'rose', 'fell', 'built', 'wrote', 'grew').",
        "In negatives and questions ('did not + base verb', 'Did they + base verb'), never put the main verb in the past form!",
      ],
    },
    questions: [
      {
        id: "past-01",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Irregular Verb: begin",
        prompt: "Choose the Past Simple form of 'begin'.",
        beforeBlank: "Construction of the new metro line",
        afterBlank: "in March 2018 and finished four years later.",
        options: ["began", "begun", "beginned", "begins"],
        answer: "began",
        hints: [
          "Remember the three forms: begin – began – begun.",
        ],
        explanation:
          "'Began' is the Past Simple of 'begin' ('begun' is the past participle used with 'has/had').",
      },
      {
        id: "past-02",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Irregular Verb: rise",
        prompt: "Select the Past Simple form of 'rise' for this IELTS Task 1 sentence.",
        beforeBlank: "Between 2000 and 2010, global coffee consumption",
        afterBlank: "from 105 million to 135 million bags.",
        options: ["rose", "rised", "risen", "raises"],
        answer: "rose",
        hints: [
          "Remember: rise – rose – risen.",
        ],
        explanation:
          "'Rose' is the Past Simple of the irregular verb 'rise'—essential for IELTS Writing Task 1 past charts.",
      },
      {
        id: "past-03",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Irregular Verb: build",
        prompt: "Choose the Past Simple form of 'build'.",
        beforeBlank: "Roman engineers",
        afterBlank: "stone aqueducts to bring fresh spring water into crowded cities.",
        options: ["built", "builded", "builds", "building"],
        answer: "built",
        hints: [
          "'Build' is irregular—its past form ends in -t.",
        ],
        explanation:
          "The Past Simple of 'build' is 'built' (not 'builded').",
      },
      {
        id: "past-04",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Regular Verb: -ied Spelling",
        prompt: "Pick the correctly spelled Past Simple form of 'study'.",
        beforeBlank: "A team of marine biologists",
        afterBlank: "dolphin whistles in the bay for six summers.",
        options: ["studied", "studyed", "studys", "studying"],
        answer: "studied",
        hints: [
          "Regular verbs ending in consonant + y change y to -ied in Past Simple.",
        ],
        explanation:
          "'Study' is a regular verb ending in consonant + y, so its Past Simple is 'studied'.",
      },
      {
        id: "past-05",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Irregular Verb: fall",
        prompt: "Choose the Past Simple form of 'fall' (decrease).",
        beforeBlank: "After the city expanded its bus lanes, average commuting times",
        afterBlank: "by nearly twenty percent.",
        options: ["fell", "falled", "fallen", "felt"],
        answer: "fell",
        hints: [
          "Don't confuse 'fell' (past of 'fall') with 'felt' (past of 'feel')!",
        ],
        explanation:
          "'Fell' is the Past Simple of 'fall' ('fall – fell – fallen').",
      },
      {
        id: "past-06",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Negative Past Simple",
        prompt: "Complete the negative Past Simple sentence correctly.",
        beforeBlank: "Early nineteenth-century doctors",
        afterBlank: "how bacteria caused infections.",
        options: [
          "did not understand",
          "did not understood",
          "not understood",
          "were not understand",
        ],
        answer: "did not understand",
        hints: [
          "After 'did not', always use the base form of the verb.",
        ],
        explanation:
          "Negative Past Simple uses 'did not + base verb' ('did not understand', never 'did not understood').",
      },
      {
        id: "past-07",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Irregular Verb: grow",
        prompt: "Select the Past Simple form of 'grow'.",
        beforeBlank: "Online retail sales",
        afterBlank: "rapidly in 2020 when shoppers stayed indoors.",
        options: ["grew", "growed", "grown", "grows"],
        answer: "grew",
        hints: [
          "Remember: grow – grew – grown.",
        ],
        explanation:
          "'Grew' is the Past Simple of the irregular verb 'grow'.",
      },
      {
        id: "past-08",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Past Simple Question",
        prompt: "Which Past Simple question is grammatically accurate?",
        choices: [
          { id: "a", text: "When did the researchers published their final results?" },
          { id: "b", text: "When did the researchers publish their final results?" },
          { id: "c", text: "When were the researchers publish their final results?" },
          { id: "d", text: "When the researchers published their final results?" },
        ],
        answerId: "b",
        hints: [
          "Past Simple questions use 'did + subject + base verb'.",
        ],
        explanation:
          "Option B uses 'did + subject + base verb' ('did the researchers publish'). In A, 'published' is wrongly marked past twice.",
      },
    ],
  },
  {
    slug: "future-simple",
    unitSlug: "grammar",
    title: "Future Simple",
    studyTip: {
      title: "Future Simple essentials",
      bullets: [
        "Use 'will + base verb' for future predictions, projections (e.g., IELTS Task 1 future charts), and decisions.",
        "Never add -s, -ed, or 'to' after 'will' ('will increase', NOT 'will increases' or 'will to increase').",
        "The negative form is 'will not' (formal writing) or 'won't' (speaking), followed by the base verb.",
      ],
    },
    questions: [
      {
        id: "fut-01",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Future Prediction",
        prompt: "Complete the Future Simple prediction accurately.",
        beforeBlank: "Demographers predict that the city's population",
        afterBlank: "four million by 2035.",
        options: ["will reach", "will reaches", "will to reach", "will reached"],
        answer: "will reach",
        hints: [
          "'Will' is always followed directly by the base verb with no -s or 'to'.",
        ],
        explanation:
          "Future Simple is formed with 'will + base verb' ('will reach').",
      },
      {
        id: "fut-02",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Negative Future Simple",
        prompt: "Choose the formal negative Future Simple form.",
        beforeBlank: "Without faster charging stations, long-distance electric trucks",
        afterBlank: "diesel freight overnight.",
        options: [
          "will not replace",
          "will not replaces",
          "will not replaced",
          "do not will replace",
        ],
        answer: "will not replace",
        hints: [
          "Place 'not' directly after 'will', followed by the base verb.",
        ],
        explanation:
          "Negative Future Simple uses 'will not + base verb' ('will not replace').",
      },
      {
        id: "fut-03",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Future with Adverb",
        prompt: "Select the natural word order with an adverb of certainty.",
        beforeBlank: "Cheaper battery recycling",
        afterBlank: "the cost of new electric vehicles over the next decade.",
        options: [
          "will likely reduce",
          "likely will reduces",
          "will reduce likely",
          "will likely to reduce",
        ],
        answer: "will likely reduce",
        hints: [
          "Adverbs like 'likely', 'probably', and 'significantly' sit cleanly between 'will' and the base verb.",
        ],
        explanation:
          "In academic English, adverbs of probability sit between 'will' and the base verb ('will likely reduce').",
      },
      {
        id: "fut-04",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Future Simple 'be'",
        prompt: "Complete the Future Simple sentence using 'be'.",
        beforeBlank: "Once the tunnel opens next spring, travel between the two ports",
        afterBlank: "thirty minutes shorter.",
        options: ["will be", "will is", "will being", "is will be"],
        answer: "will be",
        hints: [
          "The base form of 'am / is / are' is 'be'.",
        ],
        explanation:
          "After 'will', always use the base form 'be' ('will be thirty minutes shorter').",
      },
      {
        id: "fut-05",
        type: "mcq",
        difficulty: "foundation",
        skillTag: "Future Simple Question",
        prompt: "Which Future Simple question is grammatically correct?",
        choices: [
          { id: "a", text: "Will automation eliminates most factory assembly jobs?" },
          { id: "b", text: "Does automation will eliminate most factory assembly jobs?" },
          { id: "c", text: "Will automation eliminate most factory assembly jobs?" },
          { id: "d", text: "Will automation to eliminate most factory assembly jobs?" },
        ],
        answerId: "c",
        hints: [
          "Invert 'Will' and the subject, and keep the main verb in its base form.",
        ],
        explanation:
          "Future Simple questions follow 'Will + subject + base verb' ('Will automation eliminate...?').",
      },
      {
        id: "fut-06",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Time Clause + Future Simple",
        prompt: "Watch the time clause: choose the accurate combination for the main clause.",
        beforeBlank: "When the new desalination plant opens next year, it",
        afterBlank: "fresh water to nearly half a million residents.",
        options: ["will supply", "supplies will", "will supplied", "supplied"],
        answer: "will supply",
        hints: [
          "Notice the 'When' clause uses Present Simple ('opens') for future time, while the main clause takes Future Simple.",
        ],
        explanation:
          "In English future time clauses ('When it opens next year'), the main clause uses Future Simple ('it will supply').",
      },
    ],
  },
  {
    slug: "continuous-tenses",
    unitSlug: "grammar",
    title: "Present & Past Continuous",
    studyTip: {
      title: "Continuous tense essentials",
      bullets: [
        "Use Present Continuous ('am/is/are + -ing') for current trends or temporary situations happening around now ('Demand is rising rapidly').",
        "Use Past Continuous ('was/were + -ing') for a background action in progress when another past event happened ('were measuring ... when the storm hit').",
        "Avoid continuous tenses with state verbs like 'know', 'belong', 'consist of', or 'seem'.",
      ],
    },
    questions: [
      {
        id: "cont-01",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Current Trend (Present Continuous)",
        prompt: "Choose the Present Continuous form for a trend happening right now.",
        beforeBlank: "Across major Asian cities, commuter demand for electric scooters",
        afterBlank: "rapidly this year.",
        options: ["is growing", "grows", "was growing", "are growing"],
        answer: "is growing",
        hints: [
          "'This year' signals an ongoing trend right now, and 'demand' is singular uncountable.",
        ],
        explanation:
          "Singular 'demand' + ongoing present trend ('this year') takes Present Continuous 'is growing'.",
      },
      {
        id: "cont-02",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Interrupted Past Action",
        prompt: "Select the Past Continuous verb for the background action in progress.",
        beforeBlank: "The field researchers",
        afterBlank: "water samples along the glacier when a sudden snowstorm forced them back to camp.",
        options: ["were collecting", "collected", "are collecting", "was collecting"],
        answer: "were collecting",
        hints: [
          "The collecting was already in progress when the snowstorm interrupted it, and 'researchers' is plural.",
        ],
        explanation:
          "Use Past Continuous ('were collecting') for the longer background action interrupted by a Past Simple event ('forced').",
      },
      {
        id: "cont-03",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Parallel Past Actions",
        prompt: "Complete the sentence describing two simultaneous past developments.",
        beforeBlank: "While coastal provinces",
        afterBlank: "record winter rainfall, inland farming regions faced severe drought.",
        options: ["were experiencing", "are experiencing", "was experiencing", "experience"],
        answer: "were experiencing",
        hints: [
          "Notice the past verb 'faced' in the second clause and plural subject 'coastal provinces'.",
        ],
        explanation:
          "Plural 'coastal provinces' in a past simultaneous 'While' clause takes Past Continuous 'were experiencing'.",
      },
      {
        id: "cont-04",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "State Verb Trap",
        prompt: "Which sentence uses tense accurately without misusing a state verb?",
        choices: [
          {
            id: "a",
            text: "This historic manuscript is belonging to the national archive in Edinburgh.",
          },
          {
            id: "b",
            text: "This historic manuscript belongs to the national archive in Edinburgh.",
          },
          {
            id: "c",
            text: "This historic manuscript was belonging to the national archive right now.",
          },
          {
            id: "d",
            text: "This historic manuscript are belonging to the national archive in Edinburgh.",
          },
        ],
        answerId: "b",
        hints: [
          "'Belong' is a state verb of possession—it is not used in continuous (-ing) tenses.",
        ],
        explanation:
          "Option B is accurate because state verbs such as 'belong', 'own', and 'know' use Present Simple rather than Present Continuous.",
      },
      {
        id: "cont-05",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Temporary Present Situation",
        prompt: "Select the Present Continuous form for a temporary project.",
        beforeBlank: "Engineers",
        afterBlank: "a temporary pedestrian bridge while the main road overpass is repaired.",
        options: ["are testing", "were testing", "test", "is testing"],
        answer: "are testing",
        hints: [
          "Notice the present passive 'is repaired' and plural subject 'Engineers'.",
        ],
        explanation:
          "Plural 'Engineers' working on a temporary ongoing action right now takes Present Continuous 'are testing'.",
      },
      {
        id: "cont-06",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Negative Past Continuous",
        prompt: "Complete the negative Past Continuous sentence.",
        beforeBlank: "At the time of the initial survey, local airlines",
        afterBlank: "such a steep rebound in international leisure travel.",
        options: [
          "were not expecting",
          "was not expecting",
          "did not expecting",
          "are not expecting",
        ],
        answer: "were not expecting",
        hints: [
          "'At the time of the initial survey' places the action in the past, and 'local airlines' is plural.",
        ],
        explanation:
          "Plural subject + past background expectation takes Past Continuous 'were not expecting'.",
      },
    ],
  },
  {
    slug: "present-perfect",
    unitSlug: "grammar",
    title: "Present Perfect",
    studyTip: {
      title: "Present Perfect vs. Past Simple",
      bullets: [
        "Use Present Perfect ('have/has + past participle') for actions connecting the past to the present ('since 2015', 'over the past decade', 'so far').",
        "Use Past Simple—NOT Present Perfect—when a finished past time is stated ('in 2012', 'last year', 'two centuries ago').",
        "Use 'since' with a starting point ('since 2018') and 'for' with a duration ('for ten years').",
      ],
    },
    questions: [
      {
        id: "pp-01",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Since + Present Perfect",
        prompt: "Choose the Present Perfect form connecting 2015 to the present.",
        beforeBlank: "Average rooftop solar efficiency",
        afterBlank: "steadily since 2015.",
        options: ["has improved", "improved", "have improved", "is improving"],
        answer: "has improved",
        hints: [
          "'Since 2015' links a past starting point to today, and 'efficiency' is singular.",
        ],
        explanation:
          "With 'since + past date' and singular subject 'efficiency', use Present Perfect 'has improved'.",
      },
      {
        id: "pp-02",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Since vs. For",
        prompt: "Select the accurate time word before a duration.",
        beforeBlank: "Marine biologists have tracked this coral reef system",
        afterBlank: "more than three decades.",
        options: ["for", "since", "during", "from"],
        answer: "for",
        hints: [
          "Is 'more than three decades' a starting point or a length of time (duration)?",
        ],
        explanation:
          "Use 'for' with a duration ('for more than three decades') and 'since' with a specific starting point ('since 1995').",
      },
      {
        id: "pp-03",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Present Perfect vs. Finished Past",
        prompt: "Which sentence uses Past Simple vs. Present Perfect accurately?",
        choices: [
          {
            id: "a",
            text: "The municipal government has introduced the congestion charge in 2014.",
          },
          {
            id: "b",
            text: "The municipal government introduced the congestion charge in 2014, and air quality has improved significantly since then.",
          },
          {
            id: "c",
            text: "The municipal government introduced the congestion charge in 2014, and air quality improved significantly since then.",
          },
          {
            id: "d",
            text: "The municipal government has introduced the congestion charge in 2014, and air quality has improved since then.",
          },
        ],
        answerId: "b",
        hints: [
          "'In 2014' is a finished past year (needs Past Simple), whereas 'since then' connects 2014 to now (needs Present Perfect).",
        ],
        explanation:
          "Option B pairs Past Simple ('introduced ... in 2014') for the finished event with Present Perfect ('has improved ... since then') for the ongoing result up to now.",
      },
      {
        id: "pp-04",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Irregular Past Participle: fall",
        prompt: "Choose the correct Present Perfect form using the past participle of 'fall'.",
        beforeBlank: "Over the past five years, battery manufacturing costs",
        afterBlank: "by nearly forty percent.",
        options: ["have fallen", "have fell", "has fallen", "fell have"],
        answer: "have fallen",
        hints: [
          "'Costs' is plural ('have'), and remember: fall – fell – fallen.",
        ],
        explanation:
          "Plural subject 'costs' + past participle 'fallen' forms Present Perfect 'have fallen'.",
      },
      {
        id: "pp-05",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Irregular Past Participle: grow",
        prompt: "Complete the Present Perfect sentence with the past participle of 'grow'.",
        beforeBlank: "Public interest in urban cycling",
        afterBlank: "dramatically over the last decade.",
        options: ["has grown", "has grew", "have grown", "was grown"],
        answer: "has grown",
        hints: [
          "Singular 'interest' takes 'has', and the past participle of 'grow' is 'grown'.",
        ],
        explanation:
          "Present Perfect uses 'has + past participle' ('has grown').",
      },
      {
        id: "pp-06",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Present Perfect Passive",
        prompt: "Select the accurate Present Perfect form for recent scientific findings.",
        beforeBlank: "Several ancient trade coins",
        afterBlank: "near the harbour ruins since excavations resumed last spring.",
        options: ["have been found", "has been found", "have found", "were found since"],
        answer: "have been found",
        hints: [
          "Coins receive the action (passive), 'coins' is plural ('have'), and 'since' calls for Present Perfect.",
        ],
        explanation:
          "Plural Present Perfect Passive is 'have been + past participle' ('have been found').",
      },
      {
        id: "pp-07",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Present Perfect Negative (Yet)",
        prompt: "Choose the correct Present Perfect form with 'yet'.",
        beforeBlank: "Although the trial ended in April, the university",
        afterBlank: "the complete dataset yet.",
        options: [
          "has not published",
          "did not published",
          "have not published",
          "is not publishing",
        ],
        answer: "has not published",
        hints: [
          "'Yet' at the end of a negative sentence pairs naturally with Present Perfect, and 'the university' is singular.",
        ],
        explanation:
          "Singular 'the university' + negative Present Perfect with 'yet' takes 'has not published'.",
      },
    ],
  },
  {
    slug: "articles",
    unitSlug: "grammar",
    title: "Articles (a / an / the)",
    studyTip: {
      title: "High-frequency IELTS article rules",
      bullets: [
        "Use NO article (zero article) before plural or uncountable nouns when speaking in general ('Education reduces inequality', NOT 'The education').",
        "Use 'a' before a consonant SOUND ('a university', 'a European city') and 'an' before a vowel SOUND ('an hour', 'an urban area').",
        "Use 'the' for specific nouns defined by context or a following phrase ('the data collected in 2023'), unique things ('the ozone layer'), and superlatives ('the highest').",
      ],
    },
    questions: [
      {
        id: "art-01",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Zero Article (General Concept)",
        prompt: "Choose the correct article before this general uncountable noun.",
        beforeBlank: "Governments widely agree that",
        afterBlank: "early childhood education strengthens long-term economic mobility.",
        options: ["(no article)", "the", "a", "an"],
        answer: "(no article)",
        hints: [
          "Is the sentence referring to one specific classroom, or to early childhood education in general?",
        ],
        explanation:
          "Uncountable abstract nouns used in a general sense ('early childhood education') take no article.",
      },
      {
        id: "art-02",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "A vs. An (Consonant Sound)",
        prompt: "Pick 'a' or 'an' based on the pronunciation of 'university'.",
        beforeBlank: "The research team partnered with",
        afterBlank: "university in northern Sweden to test cold-weather batteries.",
        options: ["a", "an", "the", "(no article)"],
        answer: "a",
        hints: [
          "Say 'university' aloud—it begins with a /j/ ('yoo-') consonant sound, not a vowel sound.",
        ],
        explanation:
          "'University' starts with the consonant sound /j/ ('yoo'), so it takes 'a' ('a university'), not 'an'.",
      },
      {
        id: "art-03",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "A vs. An (Silent H)",
        prompt: "Select the accurate article before 'honest'.",
        beforeBlank: "Public trust in environmental reporting depends on",
        afterBlank: "honest assessment of both successes and setbacks.",
        options: ["an", "a", "the", "(no article)"],
        answer: "an",
        hints: [
          "The 'h' in 'honest' is silent—the word starts with a vowel sound.",
        ],
        explanation:
          "Because the 'h' in 'honest' is silent, the word begins with a vowel sound and takes 'an' ('an honest assessment').",
      },
      {
        id: "art-04",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Definite Article (Specific Phrase)",
        prompt: "Choose the article for this specifically defined noun.",
        beforeBlank: "",
        afterBlank: "water collected from deep mountain aquifers required minimal filtration.",
        options: ["The", "A", "An", "(no article)"],
        answer: "The",
        hints: [
          "Notice this is NOT all water in general—it is specifically the water collected from deep mountain aquifers.",
        ],
        explanation:
          "When an uncountable noun is made specific by a following modifier ('collected from deep mountain aquifers'), use 'The'.",
      },
      {
        id: "art-05",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Superlative + The",
        prompt: "Select the required article before a superlative.",
        beforeBlank: "Among the five countries surveyed, Norway recorded",
        afterBlank: "highest proportion of electric passenger vehicles.",
        options: ["the", "a", "an", "(no article)"],
        answer: "the",
        hints: [
          "Superlative adjectives ('highest', 'largest', 'most rapid') take a specific definite article.",
        ],
        explanation:
          "Superlatives always take 'the' ('the highest proportion').",
      },
      {
        id: "art-06",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Zero Article (Plural Generalisation)",
        prompt: "Which sentence uses articles accurately for a general IELTS Writing Task 2 statement?",
        choices: [
          {
            id: "a",
            text: "The public libraries play the vital role in supporting lifelong learning.",
          },
          {
            id: "b",
            text: "Public libraries play a vital role in supporting lifelong learning.",
          },
          {
            id: "c",
            text: "A public libraries play vital role in supporting the lifelong learning.",
          },
          {
            id: "d",
            text: "Public libraries play vital role in supporting a lifelong learning.",
          },
        ],
        answerId: "b",
        hints: [
          "'Public libraries' (plural general) and 'lifelong learning' (uncountable general) take no article, while singular countable 'role' needs 'a'.",
        ],
        explanation:
          "Option B gets all three right: zero article before plural 'Public libraries' and uncountable 'lifelong learning', and 'a' before singular countable 'vital role'.",
      },
      {
        id: "art-07",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Unique Environmental Noun",
        prompt: "Choose the article for a unique global feature.",
        beforeBlank: "International bans on CFC gases allowed",
        afterBlank: "ozone layer to begin recovering slowly.",
        options: ["the", "a", "an", "(no article)"],
        answer: "the",
        hints: [
          "There is only one ozone layer around Earth.",
        ],
        explanation:
          "Unique natural features ('the ozone layer', 'the atmosphere', 'the equator') take 'the'.",
      },
    ],
  },
  {
    slug: "prepositions",
    unitSlug: "grammar",
    title: "Prepositions",
    studyTip: {
      title: "Key IELTS prepositions (time, data & verbs)",
      bullets: [
        "Time: 'in' for years/months/decades ('in 2020'), 'on' for days/dates ('on 12 May'), 'at' for exact times ('at noon').",
        "Data trends: 'increase BY 15%' (size of change), 'rise FROM 20% TO 35%' (start/end), 'peak AT 80%' (exact level).",
        "Memorise verb/adjective pairs: 'rely on', 'contribute to', 'result in', 'responsible for', 'different from'.",
      ],
    },
    questions: [
      {
        id: "prep-01",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Data Change Preposition (by)",
        prompt: "Choose the preposition that shows the amount of increase.",
        beforeBlank: "Between 2015 and 2020, municipal recycling rates increased",
        afterBlank: "18 percent.",
        options: ["by", "to", "at", "in"],
        answer: "by",
        hints: [
          "Did recycling rates rise BY an amount of 18%, or peak AT a level?",
          "Use 'by' to show the size of a rise or fall.",
        ],
        explanation:
          "'Increased by 18 percent' expresses the size of the change (whereas 'increased to 18 percent' would mean the final level was 18%).",
      },
      {
        id: "prep-02",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Data Level Preposition (at)",
        prompt: "Select the preposition used with 'peaked' for a maximum value.",
        beforeBlank: "Daily electricity demand peaked",
        afterBlank: "420 megawatts shortly after 6 p.m.",
        options: ["at", "to", "by", "on"],
        answer: "at",
        hints: [
          "'Peak' describes reaching an exact point on a graph.",
        ],
        explanation:
          "'Peak at + number' is the standard IELTS Task 1 collocation for a highest point.",
      },
      {
        id: "prep-03",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Dependent Preposition (rely on)",
        prompt: "Choose the preposition that pairs with 'rely'.",
        beforeBlank: "Many remote island communities still rely heavily",
        afterBlank: "imported diesel fuel for electricity.",
        options: ["on", "in", "at", "for"],
        answer: "on",
        hints: [
          "Think of the fixed verb phrase: 'rely ___' (same as 'depend ___').",
        ],
        explanation:
          "'Rely' always collocates with 'on' ('rely heavily on').",
      },
      {
        id: "prep-04",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Dependent Preposition (contribute to)",
        prompt: "Select the preposition that follows 'contribute'.",
        beforeBlank: "Poor building ventilation can contribute",
        afterBlank: "higher rates of seasonal respiratory illness.",
        options: ["to", "for", "with", "on"],
        answer: "to",
        hints: [
          "Which preposition connects 'contribute' to an outcome or cause?",
        ],
        explanation:
          "The fixed academic collocation is 'contribute to + noun/-ing'.",
      },
      {
        id: "prep-05",
        type: "cloze",
        difficulty: "foundation",
        skillTag: "Time Prepositions (in / on / at)",
        prompt: "Pick the accurate preposition before a specific calendar date.",
        beforeBlank: "The international climate summit opened",
        afterBlank: "14 November in Geneva.",
        options: ["on", "in", "at", "by"],
        answer: "on",
        hints: [
          "Use 'in' for months/years alone ('in November'), but a different preposition when a specific day/date is given ('14 November').",
        ],
        explanation:
          "Specific calendar dates take 'on' ('on 14 November').",
      },
      {
        id: "prep-06",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Result In vs. Result From",
        prompt: "Choose the preposition that introduces the EFFECT (not the cause).",
        beforeBlank: "Prolonged coastal overfishing can result",
        afterBlank: "the collapse of local marine food webs.",
        options: ["in", "from", "to", "with"],
        answer: "in",
        hints: [
          "Overfishing is the CAUSE and food-web collapse is the EFFECT: 'cause results ___ effect'.",
        ],
        explanation:
          "'Result in' introduces the effect ('overfishing results in collapse'), while 'result from' introduces the cause ('collapse results from overfishing').",
      },
      {
        id: "prep-07",
        type: "cloze",
        difficulty: "band-7",
        skillTag: "Adjective + Preposition (responsible for)",
        prompt: "Select the preposition that collocates with 'responsible'.",
        beforeBlank: "Heavy commercial shipping is responsible",
        afterBlank: "roughly three percent of global greenhouse gas emissions.",
        options: ["for", "of", "to", "about"],
        answer: "for",
        hints: [
          "Use the standard phrase 'be responsible ___ + noun'.",
        ],
        explanation:
          "'Responsible for' is the accurate academic adjective–preposition pairing.",
      },
    ],
  },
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
