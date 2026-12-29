import type { Lesson } from "@/types";

export const punctuationLessons: Lesson[] = [
  {
    slug: "commas-and-splices",
    unitSlug: "punctuation",
    title: "Commas & Comma Splices",
    studyTip: {
      title: "Three high-impact comma rules",
      bullets: [
        "Never join two complete sentences with only a comma (a comma splice)—use a period, a semicolon, or a comma + FANBOYS conjunction.",
        "Put a comma after an introductory prepositional or adverbial phrase ('In recent decades,', 'Although costs fell,').",
        "Never place a single comma directly between a subject and its verb.",
      ],
    },
    questions: [
      {
        id: "punc-01",
        type: "punctuation",
        difficulty: "foundation",
        skillTag: "Comma Splice Repair",
        prompt:
          "Choose the punctuation mark that fixes the boundary between these two independent clauses.",
        beforeSlot: "Battery storage prices have fallen sharply over the past decade",
        afterSlot: "consequently, solar microgrids are now viable in remote villages.",
        options: [
          { value: ";", label: "Semicolon (;)" },
          { value: ",", label: "Comma (,)" },
          { value: "", label: "No punctuation" },
          { value: ":", label: "Colon (:)" },
        ],
        answer: ";",
        hints: [
          "Check whether both halves could stand alone as complete sentences.",
          "'Consequently' is a conjunctive adverb, not a coordinating conjunction—putting a comma before it creates a comma splice.",
        ],
        explanation:
          "Two independent clauses linked by a conjunctive adverb ('consequently') require a semicolon (or a period) before the adverb, followed by a comma.",
      },
      {
        id: "punc-02",
        type: "punctuation",
        difficulty: "foundation",
        skillTag: "Introductory Clause",
        prompt: "Select the correct punctuation after the opening subordinate clause.",
        beforeSlot: "Although remote work reduces daily commuting time",
        afterSlot: "many junior employees report feeling less connected to mentors.",
        options: [
          { value: ",", label: "Comma (,)" },
          { value: ";", label: "Semicolon (;)" },
          { value: ":", label: "Colon (:)" },
          { value: "", label: "No punctuation" },
        ],
        answer: ",",
        hints: [
          "The first part begins with 'Although', making it a dependent (subordinate) clause.",
          "A semicolon only joins two complete independent clauses.",
        ],
        explanation:
          "An introductory dependent clause ('Although remote work reduces daily commuting time') is separated from the main clause by a single comma.",
      },
      {
        id: "punc-03",
        type: "punctuation",
        difficulty: "band-7",
        skillTag: "Subject–Verb Separation",
        prompt: "Decide whether punctuation is needed after this long subject phrase.",
        beforeSlot: "The rapid melting of high-altitude glaciers in the Andes",
        afterSlot: "threatens seasonal drinking water for millions of downstream residents.",
        options: [
          { value: "", label: "No punctuation" },
          { value: ",", label: "Comma (,)" },
          { value: ";", label: "Semicolon (;)" },
          { value: ":", label: "Colon (:)" },
        ],
        answer: "",
        hints: [
          "Identify the main verb of the sentence ('threatens').",
          "Even when a subject is long, do not put a single comma between the subject and its verb.",
        ],
        explanation:
          "No punctuation should separate a subject ('The rapid melting of high-altitude glaciers in the Andes') from its verb ('threatens').",
      },
      {
        id: "punc-04",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Non-Restrictive Appositive",
        prompt:
          "Which sentence punctuates the non-essential explanation correctly?",
        choices: [
          {
            id: "a",
            text: "Dr Lin, a leading urban hydrologist warned that concrete channels accelerate runoff.",
          },
          {
            id: "b",
            text: "Dr Lin, a leading urban hydrologist, warned that concrete channels accelerate runoff.",
          },
          {
            id: "c",
            text: "Dr Lin; a leading urban hydrologist; warned that concrete channels accelerate runoff.",
          },
          {
            id: "d",
            text: "Dr Lin a leading urban hydrologist, warned that concrete channels accelerate runoff.",
          },
        ],
        answerId: "b",
        hints: [
          "Can you remove 'a leading urban hydrologist' and still have a complete sentence?",
          "Non-essential (parenthetical) phrases in the middle of a sentence must be enclosed by a matching pair of commas.",
        ],
        explanation:
          "Option B correctly encloses the non-restrictive appositive 'a leading urban hydrologist' with commas on both sides.",
      },
      {
        id: "punc-05",
        type: "punctuation",
        difficulty: "band-8-plus",
        skillTag: "Restrictive Clause",
        prompt: "Choose the punctuation before this essential defining clause.",
        beforeSlot: "Municipalities",
        afterSlot: "that invest in protected cycle lanes typically record lower traffic injury rates.",
        options: [
          { value: "", label: "No punctuation" },
          { value: ",", label: "Comma (,)" },
          { value: ":", label: "Colon (:)" },
          { value: "—", label: "Em dash (—)" },
        ],
        answer: "",
        hints: [
          "Does the clause 'that invest in protected cycle lanes' narrow down which municipalities we mean?",
          "Essential (restrictive) 'that' clauses are never separated by commas.",
        ],
        explanation:
          "No punctuation is used before a restrictive 'that' clause because it defines exactly which subset of municipalities is being discussed.",
      },
      {
        id: "punc-11",
        type: "punctuation",
        difficulty: "foundation",
        skillTag: "Compound Predicate",
        prompt: "Decide whether a comma belongs before 'and' in this sentence.",
        beforeSlot: "The pilot study tracked sleep duration",
        afterSlot: "and measured morning alertness across sixty volunteers.",
        options: [
          { value: "", label: "No punctuation" },
          { value: ",", label: "Comma (,)" },
          { value: ";", label: "Semicolon (;)" },
          { value: ":", label: "Colon (:)" },
        ],
        answer: "",
        hints: [
          "Check if the part after 'and' has its own subject.",
          "Two verbs sharing one subject ('tracked ... and measured') do not take a comma before 'and'.",
        ],
        explanation:
          "No comma is needed before 'and' when joining two verbs of the same subject (a compound predicate).",
      },
      {
        id: "punc-12",
        type: "punctuation",
        difficulty: "band-7",
        skillTag: "FANBOYS Independent Clauses",
        prompt: "Choose the punctuation before 'yet' joining two independent clauses.",
        beforeSlot: "Global solar capacity doubled within three years",
        afterSlot: "yet transmission grids in several regions still lag behind new generation.",
        options: [
          { value: ",", label: "Comma (,)" },
          { value: "", label: "No punctuation" },
          { value: ":", label: "Colon (:)" },
          { value: ".", label: "Period (.)" },
        ],
        answer: ",",
        hints: [
          "Both halves are complete sentences, and 'yet' is a coordinating conjunction (FANBOYS).",
        ],
        explanation:
          "Use a comma before a coordinating conjunction ('for, and, nor, but, or, yet, so') when it joins two independent clauses.",
      },
    ],
  },
  {
    slug: "semicolons-colons-apostrophes",
    unitSlug: "punctuation",
    title: "Semicolons, Colons & Apostrophes",
    studyTip: {
      title: "Colon, semicolon & apostrophe essentials",
      bullets: [
        "Before a colon (:), the preceding clause must be grammatically complete—avoid placing a colon immediately after verbs like 'are' or 'include'.",
        "Use semicolons to separate closely linked independent clauses or list items that already contain internal commas.",
        "For plural nouns ending in -s ('researchers'), put the apostrophe after the s ('researchers' findings'); 'its' (possessive) never takes an apostrophe.",
      ],
    },
    questions: [
      {
        id: "punc-06",
        type: "punctuation",
        difficulty: "foundation",
        skillTag: "Colon for Explanation",
        prompt:
          "Select the punctuation mark that introduces the specific explanation cleanly.",
        beforeSlot: "The conservation programme focused on one urgent priority",
        afterSlot: "restoring breeding wetlands along the migratory corridor.",
        options: [
          { value: ":", label: "Colon (:)" },
          { value: ";", label: "Semicolon (;)" },
          { value: "", label: "No punctuation" },
          { value: ".", label: "Period (.)" },
        ],
        answer: ":",
        hints: [
          "Notice that the first part is a complete sentence ending in 'one urgent priority', while the second part is a phrase defining that priority.",
          "A semicolon or period requires a full independent clause on both sides.",
        ],
        explanation:
          "A colon follows a complete independent clause to introduce a direct explanation, definition, or list—here clarifying what the 'one urgent priority' is.",
      },
      {
        id: "punc-07",
        type: "punctuation",
        difficulty: "band-7",
        skillTag: "No Colon After Verb",
        prompt: "Choose the punctuation after the verb 'include'.",
        beforeSlot: "Key drivers of urban heat islands include",
        afterSlot: "dark asphalt surfaces, dense concrete buildings, and limited vegetation.",
        options: [
          { value: "", label: "No punctuation" },
          { value: ":", label: "Colon (:)" },
          { value: ";", label: "Semicolon (;)" },
          { value: ",", label: "Comma (,)" },
        ],
        answer: "",
        hints: [
          "Read the words before the slot aloud: 'Key drivers of urban heat islands include'. Is that a complete sentence?",
          "Do not interrupt a verb and its direct objects with a colon.",
        ],
        explanation:
          "No punctuation should follow 'include'. A colon requires a complete clause before it (e.g., '...include three main factors: dark asphalt...').",
      },
      {
        id: "punc-08",
        type: "mcq",
        difficulty: "band-7",
        skillTag: "Plural Possessives & Its",
        prompt: "Which sentence uses apostrophes accurately?",
        choices: [
          {
            id: "a",
            text: "The researcher's findings from all twelve laboratories confirmed the alloy retained it's strength.",
          },
          {
            id: "b",
            text: "The researchers' findings from all twelve laboratories confirmed the alloy retained its strength.",
          },
          {
            id: "c",
            text: "The researchers findings from all twelve laboratories confirmed the alloy retained its' strength.",
          },
          {
            id: "d",
            text: "The researchers' findings from all twelve laboratory's confirmed the alloy retained its strength.",
          },
        ],
        answerId: "b",
        hints: [
          "Check two things: possessive 'its' (no apostrophe) and plural possessive 'researchers''.",
          "Remember: 'it's' always means 'it is' or 'it has', and 'its'' is never a valid English word.",
        ],
        explanation:
          "Option B correctly uses plural possessive 'researchers'' (multiple researchers across twelve laboratories) and possessive determiner 'its' without an apostrophe.",
      },
      {
        id: "punc-09",
        type: "punctuation",
        difficulty: "band-8-plus",
        skillTag: "Semicolon Between Related Clauses",
        prompt:
          "Choose the best punctuation to join these two closely contrasted independent clauses.",
        beforeSlot: "Traditional desalination plants rely heavily on fossil-fuelled power grids",
        afterSlot: "newer membrane designs operate effectively on intermittent wind energy.",
        options: [
          { value: ";", label: "Semicolon (;)" },
          { value: ",", label: "Comma (,)" },
          { value: "", label: "No punctuation" },
          { value: ":", label: "Colon (:)" },
        ],
        answer: ";",
        hints: [
          "Both halves are full sentences presenting a direct contrast without a conjunction like 'whereas' or 'but'.",
          "Using only a comma here would create a comma splice.",
        ],
        explanation:
          "A semicolon cleanly links two closely related independent clauses when no coordinating conjunction is present.",
      },
      {
        id: "punc-10",
        type: "mcq",
        difficulty: "band-8-plus",
        skillTag: "Complex List Semicolons",
        prompt:
          "Which sentence punctuates a complex academic list most clearly?",
        choices: [
          {
            id: "a",
            text: "Field sites were established in Kyoto, Japan, Bergen, Norway, and Valdivia, Chile.",
          },
          {
            id: "b",
            text: "Field sites were established in Kyoto, Japan; Bergen, Norway; and Valdivia, Chile.",
          },
          {
            id: "c",
            text: "Field sites were established in: Kyoto, Japan; Bergen, Norway; and Valdivia, Chile.",
          },
          {
            id: "d",
            text: "Field sites were established in Kyoto; Japan, Bergen; Norway, and Valdivia; Chile.",
          },
        ],
        answerId: "b",
        hints: [
          "Each list item ('Kyoto, Japan') already contains an internal comma.",
          "Also avoid placing a colon directly after a preposition like 'in'.",
        ],
        explanation:
          "Option B uses semicolons as 'super-commas' to separate city–country pairs clearly without putting a faulty colon after 'in'.",
      },
      {
        id: "punc-13",
        type: "punctuation",
        difficulty: "band-8-plus",
        skillTag: "Em Dash Emphasis",
        prompt: "Select the punctuation that cleanly introduces this concluding clarification.",
        beforeSlot: "One factor outweighed every other predictor of language retention",
        afterSlot: "daily conversational use outside the classroom.",
        options: [
          { value: ":", label: "Colon (:)" },
          { value: ";", label: "Semicolon (;)" },
          { value: "", label: "No punctuation" },
          { value: ".", label: "Period (.)" },
        ],
        answer: ":",
        hints: [
          "The first half is a complete independent clause, and the second half is a noun phrase naming that exact factor.",
        ],
        explanation:
          "A colon introduces a noun phrase that defines or specifies the preceding complete clause.",
      },
      {
        id: "punc-14",
        type: "punctuation",
        difficulty: "band-7",
        skillTag: "Conjunctive Adverb Semicolon",
        prompt: "Choose the punctuation before 'however' between two independent clauses.",
        beforeSlot: "The vaccine lowered hospital admissions dramatically",
        afterSlot: "however, rural clinics faced cold-chain storage hurdles.",
        options: [
          { value: ";", label: "Semicolon (;)" },
          { value: ",", label: "Comma (,)" },
          { value: "", label: "No punctuation" },
          { value: ":", label: "Colon (:)" },
        ],
        answer: ";",
        hints: [
          "'However' cannot join two full sentences with only a comma.",
        ],
        explanation:
          "Two independent clauses bridged by 'however' require a semicolon (or period) before 'however'.",
      },
    ],
  },
];
