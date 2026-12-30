import type { Lesson } from "@/types";

export const listeningLessons: Lesson[] = [
  {
    slug: "spelling-and-numbers",
    unitSlug: "listening",
    title: "Spelling & Numbers",
    studyTip: {
      title: "How to ace IELTS Listening Part 1 spelling",
      bullets: [
        "Listen past the first guess—IELTS speakers frequently propose an incorrect spelling (e.g. 'Ashword', 'Chambers') before the other speaker corrects it.",
        "Watch for 'double' letters ('double R', 'double L', 'double one') and easily confused pairs: G/J, M/N, B/P, E/I, and A/R.",
        "Write every letter as you hear it, and stay alert for self-corrections when speakers read digits or codes backwards.",
      ],
    },
    questions: [
      {
        id: "lsp-01",
        type: "listening-gapfill",
        difficulty: "foundation",
        skillTag: "Surname Correction",
        audioUrl: "/audio/listening/lsp-01.mp3",
        contextTitle: "Broadgate Market Shopper Survey",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Surname:",
        beforeBlank: "",
        afterBlank: "",
        acceptedAnswers: ["Ashworth"],
        prompt: "Complete the survey form below.",
        transcript:
          "WOMAN: Good morning. I'm doing a quick survey of shoppers near Broadgate Market. Could I start by taking your surname, please?\nMAN: Sure, it's Ashworth.\nWOMAN: And is that spelt A-S-H-W-O-R-D?\nMAN: No, it's A-S-H-W-O-R-T-H. Ending in T-H.\nWOMAN: Lovely, got that. Thank you very much.",
        evidenceQuote: "No, it's A-S-H-W-O-R-T-H. Ending in T-H.",
        hints: [
          "The interviewer guesses the ending wrongly—wait for the man's correction.",
          "It ends in -TH, not -D.",
        ],
        explanation:
          "The interviewer asks if it is spelt A-S-H-W-O-R-D, and the man corrects her: A-S-H-W-O-R-T-H.",
      },
      {
        id: "lsp-02",
        type: "listening-gapfill",
        difficulty: "foundation",
        skillTag: "Double Letter Street",
        audioUrl: "/audio/listening/lsp-02.mp3",
        contextTitle: "Library Membership Registration",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Street address:",
        beforeBlank: "",
        afterBlank: "Crescent",
        acceptedAnswers: ["Bramwell"],
        prompt: "Complete the registration form below.",
        transcript:
          "AGENT: Right, I just need your street name for the library membership card.\nCALLER: Sure, it's Bramwell Crescent.\nAGENT: Sorry, could you spell Bramwell for me?\nCALLER: Yeah, that's B-R-A-M-W-E-double L.\nAGENT: B-R-A-M-W-E-double L. Brilliant, thanks.",
        evidenceQuote: "Yeah, that's B-R-A-M-W-E-double L.",
        hints: [
          "Listen closely for the 'double' letter at the end of the street name.",
          "Do not write 'Crescent'—it is already printed after the blank.",
        ],
        explanation:
          "The caller spells the street name B-R-A-M-W-E-L-L ('double L'). Because 'Crescent' follows the blank, only 'Bramwell' is needed.",
      },
      {
        id: "lsp-03",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Initial Letter & Double R",
        audioUrl: "/audio/listening/lsp-03.mp3",
        contextTitle: "Harbour Hotel Reservation",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Guest name:",
        beforeBlank: "Liam",
        afterBlank: "",
        acceptedAnswers: ["Kerrigan"],
        prompt: "Complete the hotel booking note below.",
        transcript:
          "CLERK: Good afternoon, Harbour Hotel. What name is the reservation under?\nGUEST: It should be under Kerrigan. Liam Kerrigan.\nCLERK: Let me check... C-A-R-I-G-A-N, is it?\nGUEST: Oh no, it starts with K. That's K-E-double R-I-G-A-N.\nCLERK: Ah yes, here you are. Two nights, starting tonight.",
        evidenceQuote: "Oh no, it starts with K. That's K-E-double R-I-G-A-N.",
        hints: [
          "Reject the receptionist's first guess starting with C.",
          "Listen for the vowel after K and the 'double R'.",
        ],
        explanation:
          "The clerk mishears the surname as C-A-R-I-G-A-N, but the guest corrects both the opening letters and the double consonant: K-E-R-R-I-G-A-N.",
      },
      {
        id: "lsp-04",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Postcode G vs J Trap",
        audioUrl: "/audio/listening/lsp-04.mp3",
        contextTitle: "Parcel Delivery Confirmation",
        wordLimit: "ONE WORD AND/OR A NUMBER",
        fieldLabel: "Postcode:",
        beforeBlank: "",
        afterBlank: "",
        acceptedAnswers: ["CR4 9JK", "CR49JK"],
        prompt: "Complete the delivery form below.",
        transcript:
          "STAFF: Before I confirm your parcel delivery, could you give me your postcode?\nCUSTOMER: Of course. It's C-R-4-9-J-K.\nSTAFF: Just checking — was that G-K at the end?\nCUSTOMER: No, J for Juliet. So C-R-4-9-J-K.\nSTAFF: Got it, thank you.",
        evidenceQuote: "No, J for Juliet. So C-R-4-9-J-K.",
        hints: [
          "Pay attention to the classic IELTS confusion between G and J.",
          "You may write it with or without a space (e.g. CR4 9JK).",
        ],
        explanation:
          "The staff member queries G-K, and the customer clarifies 'J for Juliet': CR4 9JK.",
      },
      {
        id: "lsp-05",
        type: "listening-gapfill",
        difficulty: "foundation",
        skillTag: "Place Name Spelling",
        audioUrl: "/audio/listening/lsp-05.mp3",
        contextTitle: "Rail Ticket Enquiry",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Departure town:",
        beforeBlank: "",
        afterBlank: "",
        acceptedAnswers: ["Alderwick"],
        prompt: "Complete the travel details below.",
        transcript:
          "OFFICER: And which town will you be travelling from on Friday morning?\nSTUDENT: From Alderwick. It's just north of the coast.\nOFFICER: Could you spell that for the booking system?\nSTUDENT: Sure, it's A-L-D-E-R-W-I-C-K.\nOFFICER: Thanks, I've found the station.",
        evidenceQuote: "Sure, it's A-L-D-E-R-W-I-C-K.",
        hints: [
          "Listen to the final four letters carefully—it ends in -WICK.",
        ],
        explanation:
          "The student spells the town letter by letter: A-L-D-E-R-W-I-C-K.",
      },
      {
        id: "lsp-06",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Silent Letters Trap",
        audioUrl: "/audio/listening/lsp-06.mp3",
        contextTitle: "University Admissions Record",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Family name:",
        beforeBlank: "",
        afterBlank: "",
        acceptedAnswers: ["Vaughan"],
        prompt: "Complete the admissions form below.",
        transcript:
          "SECRETARY: Now, let me just double-check your last name on the application form. Is it Vaughan?\nAPPLICANT: Yes, that's right.\nSECRETARY: Spelt V-A-U-G-H-N?\nAPPLICANT: Nearly — there's an A before the N. So V-A-U-G-H-A-N.\nSECRETARY: Oh, good thing I checked. I'll update that now.",
        evidenceQuote:
          "Nearly — there's an A before the N. So V-A-U-G-H-A-N.",
        hints: [
          "Don't stop at the secretary's spelling—she misses one vowel near the end.",
          "There is an extra 'A' right before the final 'N'.",
        ],
        explanation:
          "The secretary proposes V-A-U-G-H-N, and the applicant adds the missing vowel before the N: V-A-U-G-H-A-N.",
      },
      {
        id: "lsp-07",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Reference Code M vs N",
        audioUrl: "/audio/listening/lsp-07.mp3",
        contextTitle: "Coach Ticket Confirmation",
        wordLimit: "ONE WORD AND/OR A NUMBER",
        fieldLabel: "Booking reference:",
        beforeBlank: "",
        afterBlank: "",
        acceptedAnswers: ["K842M"],
        prompt: "Complete the booking note below.",
        transcript:
          "AGENT: Your coach ticket is all confirmed. Do you have a pen ready for your booking reference?\nCALLER: Yes, go ahead.\nAGENT: It's K-8-4-2-M.\nCALLER: K-8-4-2-N?\nAGENT: No, M for Monday. K-8-4-2-M.",
        evidenceQuote: "No, M for Monday. K-8-4-2-M.",
        hints: [
          "Listen to the phonetic clarification ('for Monday') at the end.",
        ],
        explanation:
          "The caller mishears the final letter as N, and the travel agent clarifies 'M for Monday': K842M.",
      },
      {
        id: "lsp-08",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Transposed Letters",
        audioUrl: "/audio/listening/lsp-08.mp3",
        contextTitle: "Swimming Club Register",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "First name:",
        beforeBlank: "",
        afterBlank: "",
        acceptedAnswers: ["Kirsten"],
        prompt: "Complete the club register below.",
        transcript:
          "COACH: Welcome to the beginners' squad! Can I take your first name for the register?\nMEMBER: It's Kirsten.\nCOACH: Got it — K-R-I-S-T-E-N?\nMEMBER: Actually, the I comes before the R. So it's K-I-R-S-T-E-N.\nCOACH: Right you are, Kirsten. Sorry about that!",
        evidenceQuote:
          "Actually, the I comes before the R. So it's K-I-R-S-T-E-N.",
        hints: [
          "Watch the order of the second and third letters—the coach swaps them.",
        ],
        explanation:
          "The coach guesses K-R-I-S-T-E-N, and the swimmer corrects the order so I comes before R: K-I-R-S-T-E-N.",
      },
      {
        id: "lsp-09",
        type: "listening-gapfill",
        difficulty: "foundation",
        skillTag: "Venue Name & Double L",
        audioUrl: "/audio/listening/lsp-09.mp3",
        contextTitle: "Saturday Photography Workshop",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "New venue:",
        beforeBlank: "",
        afterBlank: "Hall",
        acceptedAnswers: ["Camberwell"],
        prompt: "Complete the event notice below.",
        transcript:
          "ORGANISER: For Saturday's photography workshop, we've moved to a larger venue — Camberwell Hall.\nVOLUNTEER: Sorry, could you spell Camberwell so I can look up the bus route?\nORGANISER: Sure. It's C-A-M-B-E-R-W-E-double L.\nVOLUNTEER: C-A-M-B-E-R-W-E-double L. Great, I've got it.",
        evidenceQuote: "Sure. It's C-A-M-B-E-R-W-E-double L.",
        hints: [
          "Check the double letter at the end, and omit 'Hall' since it is already written.",
        ],
        explanation:
          "The organiser spells the venue C-A-M-B-E-R-W-E-L-L ('double L').",
      },
      {
        id: "lsp-10",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Consonant Confusion L vs B",
        audioUrl: "/audio/listening/lsp-10.mp3",
        contextTitle: "Oakwood Dental Practice",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Patient surname:",
        beforeBlank: "",
        afterBlank: "",
        acceptedAnswers: ["Chalmers"],
        prompt: "Complete the patient record below.",
        transcript:
          "RECEPTIONIST: Good morning, Oakwood Dental Practice. Could I take your surname to pull up your file?\nPATIENT: Yes, it's Chalmers.\nRECEPTIONIST: Hmm, I can't see a Chambers on the list...\nPATIENT: Oh, it's an L, not a B. C-H-A-L-M-E-R-S.\nRECEPTIONIST: Ah, there you are! Thursday at ten thirty.",
        evidenceQuote: "Oh, it's an L, not a B. C-H-A-L-M-E-R-S.",
        hints: [
          "The receptionist searches for 'Chambers' by mistake—listen for which letter replaces B.",
        ],
        explanation:
          "The patient clarifies that the fourth letter is L rather than B: C-H-A-L-M-E-R-S.",
      },
      {
        id: "lsp-11",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Postcode Double Digit & B vs P",
        audioUrl: "/audio/listening/lsp-11.mp3",
        contextTitle: "Student Housing Enquiry",
        wordLimit: "ONE WORD AND/OR A NUMBER",
        fieldLabel: "Property postcode:",
        beforeBlank: "",
        afterBlank: "",
        acceptedAnswers: ["SW11 3BT", "SW113BT"],
        prompt: "Complete the housing enquiry below.",
        transcript:
          "ADVISOR: And what is the postcode of the flat you're enquiring about?\nTENANT: Let me look at the listing... yes, it's S-W-double one-3-B-T.\nADVISOR: Was that 3-B-T or 3-P-T?\nTENANT: B for Bravo. S-W-1-1-3-B-T.\nADVISOR: Perfect, I see the property right here.",
        evidenceQuote: "B for Bravo. S-W-1-1-3-B-T.",
        hints: [
          "'Double one' means two 1s (11).",
          "Listen to whether the final pair starts with B or P.",
        ],
        explanation:
          "The tenant gives S-W-1-1 ('double one') followed by 3-B-T ('B for Bravo'): SW11 3BT.",
      },
      {
        id: "lsp-12",
        type: "listening-gapfill",
        difficulty: "foundation",
        skillTag: "Email Username Spelling",
        audioUrl: "/audio/listening/lsp-12.mp3",
        contextTitle: "Course Reading List",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Email address:",
        beforeBlank: "m.",
        afterBlank: "@mail.co.uk",
        acceptedAnswers: ["galloway"],
        prompt: "Complete the student contact detail below.",
        transcript:
          "TUTOR: I'll email you the reading list tonight. What's the best email address for you?\nSTUDENT: It's m dot galloway at mail dot co dot uk.\nTUTOR: How do you spell galloway? One L or two?\nSTUDENT: Two. It's G-A-double L-O-W-A-Y.\nTUTOR: Lovely, I'll send that straight over.",
        evidenceQuote: "Two. It's G-A-double L-O-W-A-Y.",
        hints: [
          "Only type the missing surname part between 'm.' and '@mail.co.uk'.",
          "Remember the double L.",
        ],
        explanation:
          "The student confirms two Ls: G-A-L-L-O-W-A-Y.",
      },
      {
        id: "lsp-13",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Shortened Street Name",
        audioUrl: "/audio/listening/lsp-13.mp3",
        contextTitle: "Furniture Delivery Label",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Delivery street:",
        beforeBlank: "",
        afterBlank: "Avenue",
        acceptedAnswers: ["Thornby"],
        prompt: "Complete the delivery label below.",
        transcript:
          "DRIVER: We're scheduled to drop off your bookcase tomorrow. You're on Thornbury Avenue, right?\nRESIDENT: Close, it's actually Thornby Avenue — no U or R at the end.\nDRIVER: Mind spelling that for me so the driver doesn't get lost?\nRESIDENT: Of course. T-H-O-R-N-B-Y.\nDRIVER: T-H-O-R-N-B-Y. Thanks, I've fixed the label.",
        evidenceQuote: "Of course. T-H-O-R-N-B-Y.",
        hints: [
          "The driver says the longer name 'Thornbury'—listen for which letters the resident removes.",
        ],
        explanation:
          "The resident corrects 'Thornbury' to 'Thornby' (no U or R): T-H-O-R-N-B-Y.",
      },
      {
        id: "lsp-14",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Silent GH Spelling",
        audioUrl: "/audio/listening/lsp-14.mp3",
        contextTitle: "Medical Clinic Appointment",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Doctor:",
        beforeBlank: "Dr",
        afterBlank: "",
        acceptedAnswers: ["Houghton"],
        prompt: "Complete the appointment card below.",
        transcript:
          "NURSE: I've booked your health check with Doctor Houghton for Tuesday afternoon.\nCALLER: Sorry, how do you spell the doctor's name?\nNURSE: It's H-O-U-G-H-T-O-N.\nCALLER: H-O-U-G-H-T-O-N. Got it, thank you.",
        evidenceQuote: "It's H-O-U-G-H-T-O-N.",
        hints: [
          "British surnames with -OUGH- are not spelt phonetically—trust every letter the nurse reads.",
        ],
        explanation:
          "Both speakers confirm the spelling with silent GH: H-O-U-G-H-T-O-N.",
      },
      {
        id: "lsp-15",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Self-Corrected Digit Order",
        audioUrl: "/audio/listening/lsp-15.mp3",
        contextTitle: "Museum Membership Verification",
        wordLimit: "ONE WORD AND/OR A NUMBER",
        fieldLabel: "Membership code:",
        beforeBlank: "",
        afterBlank: "",
        acceptedAnswers: ["DF65R"],
        prompt: "Complete the membership record below.",
        transcript:
          "STAFF: Could you read me the membership code printed on the back of your card?\nMEMBER: Sure, it says D-F-5-6... oh, sorry, I read those numbers backwards! It's D-F-6-5-R.\nSTAFF: Let me repeat that — D-F-6-5-R?\nMEMBER: Yes, that's the one.",
        evidenceQuote:
          "oh, sorry, I read those numbers backwards! It's D-F-6-5-R.",
        hints: [
          "Don't stop listening after the first two numbers—the speaker catches a mistake immediately.",
        ],
        explanation:
          "The member first reads 5-6 by mistake and immediately corrects it to 6-5: DF65R.",
      },
    ],
  },
  {
    slug: "listening-sentence-completion",
    unitSlug: "listening",
    title: "Sentence Completion",
    studyTip: {
      title: "How to handle IELTS Listening Sentence & Note Completion",
      bullets: [
        "Predict the grammar of the missing word before pressing Play (singular noun, plural noun, adjective, or number).",
        "Listen for paraphrases around the gap—the speaker rarely uses the exact same phrasing as the note, but the answer word itself is spoken verbatim.",
        "Stay alert for Part 1 distractors where a speaker mentions an old number, port price, or optional item before giving the real answer.",
      ],
    },
    questions: [
      {
        id: "lsc-01",
        type: "listening-gapfill",
        difficulty: "foundation",
        skillTag: "Part 1 · Group Size Distractor",
        audioUrl: "/audio/listening/lsc-01.mp3",
        contextTitle: "Harbourside Kayaking Club",
        wordLimit: "ONE WORD AND/OR A NUMBER",
        fieldLabel: "Taster session",
        beforeBlank: "Groups are kept small, with a maximum of",
        afterBlank: "participants per instructor.",
        acceptedAnswers: ["6", "six"],
        prompt: "Complete the notes below.",
        transcript:
          "CALLER: Hi, I'm interested in your Saturday taster session. How big are the groups usually? Around ten people?\nINSTRUCTOR: Oh no, nothing that crowded. We used to take eight beginners at a time, but this season we've kept groups even smaller—a maximum of six people per instructor, so everyone gets proper coaching on the water.\nCALLER: That sounds much better, thanks.",
        evidenceQuote: "a maximum of six people per instructor",
        hints: [
          "Ignore 'ten' (the caller's guess) and 'eight' (the old limit).",
          "Listen for what the club caps groups at 'this season'.",
        ],
        explanation:
          "The instructor rejects ten and notes that eight was the old limit before confirming the current maximum of 6 (six) people per instructor.",
      },
      {
        id: "lsc-02",
        type: "listening-gapfill",
        difficulty: "foundation",
        skillTag: "Part 1 · Item Exclusion Trap",
        audioUrl: "/audio/listening/lsc-02.mp3",
        contextTitle: "Evening Pottery Workshops",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "What to bring",
        beforeBlank: "Students should bring an old shirt and a",
        afterBlank: "for drying their hands.",
        acceptedAnswers: ["towel"],
        prompt: "Complete the notes below.",
        transcript:
          "STUDENT: Is there anything I need to pack for the first evening workshop? Should I buy clay or an apron beforehand?\nCOORDINATOR: All the clay, tools, and heavy canvas aprons are included in the fee. Just wear an old shirt you don't mind getting dusty, and bring a towel from home to dry your hands—the studio paper dispensers always run out halfway through.",
        evidenceQuote: "bring a towel from home to dry your hands",
        hints: [
          "Clay, tools, and aprons are already provided—listen for the item to bring from home.",
        ],
        explanation:
          "The coordinator explains that clay and aprons are included, and asks students to wear an old shirt and bring a towel.",
      },
      {
        id: "lsc-03",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Part 1 · Conditional Price",
        audioUrl: "/audio/listening/lsc-03.mp3",
        contextTitle: "North Coast Ferry Crossing",
        wordLimit: "ONE WORD AND/OR A NUMBER",
        fieldLabel: "Fares & booking",
        beforeBlank: "A return ticket for two adults with a car costs £",
        afterBlank: "if booked online.",
        acceptedAnswers: ["145"],
        prompt: "Complete the notes below.",
        transcript:
          "TRAVELLER: Could you tell me the return fare for two adults travelling with a standard car in July?\nAGENT: Sure. If you pay at the harbour on the day of departure, the standard return fare is one hundred and seventy pounds. However, if you book online at least a week ahead, it drops to one hundred and forty-five pounds.\nTRAVELLER: Great, I'll definitely reserve it online then.",
        evidenceQuote:
          "if you book online at least a week ahead, it drops to one hundred and forty-five pounds.",
        hints: [
          "£170 is the harbour walk-up price—listen for the discounted online price.",
        ],
        explanation:
          "£170 applies only when paying at the harbour; booking online reduces the fare to £145.",
      },
      {
        id: "lsc-04",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Part 1 · Included Item",
        audioUrl: "/audio/listening/lsc-04.mp3",
        contextTitle: "City Botanical Conservatory",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Workshop fee",
        beforeBlank: "All participants receive a useful",
        afterBlank: "at the end of the session.",
        acceptedAnswers: ["handbook"],
        prompt: "Complete the notes below.",
        transcript:
          "VISITOR: Does the fee for the weekend conservatory workshop cover refreshments, or do we get any study notes to take away?\nGUIDE: Coffee and tea are available at the cafe next door for a small charge, though not included in the ticket. What is included, though, is a really useful handbook at the end of the session covering seasonal pruning and indoor plant care.",
        evidenceQuote:
          "What is included, though, is a really useful handbook at the end of the session",
        hints: [
          "Refreshments are NOT included—listen after 'What is included, though...'.",
        ],
        explanation:
          "The guide rules out coffee and tea, then states that a useful handbook is included at the end of the session.",
      },
      {
        id: "lsc-05",
        type: "listening-gapfill",
        difficulty: "foundation",
        skillTag: "Part 1 · Policy Condition",
        audioUrl: "/audio/listening/lsc-05.mp3",
        contextTitle: "Highland Bike Rentals",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Cancellation policy",
        beforeBlank: "Customers receive a full",
        afterBlank: "if they cancel at least seven days ahead.",
        acceptedAnswers: ["refund"],
        prompt: "Complete the notes below.",
        transcript:
          "CUSTOMER: One last thing—what happens if the weather turns awful and we have to cancel our electric bike booking?\nSTAFF: If you cancel with only forty-eight hours' notice, we can only offer credit towards another date. But as long as you let us know at least seven days in advance, you'll receive a full refund straight back to your card.",
        evidenceQuote:
          "as long as you let us know at least seven days in advance, you'll receive a full refund",
        hints: [
          "'Credit' applies only to 48 hours' notice—listen for the 7-day policy.",
        ],
        explanation:
          "Cancelling at least seven days in advance entitles customers to a full refund rather than date credit.",
      },
      {
        id: "lsc-06",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Part 1 · Survey Opinion",
        audioUrl: "/audio/listening/lsc-06.mp3",
        contextTitle: "Riverside Market Visitor Survey",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Opinions on the market hall",
        beforeBlank: "The shopper thinks there are too many stalls selling",
        afterBlank: "in the covered hall.",
        acceptedAnswers: ["jewellery", "jewelry"],
        prompt: "Complete the survey notes below.",
        transcript:
          "INTERVIEWER: Overall, how do you feel about the variety of stalls inside the covered market hall these days?\nSHOPPER: The fresh bakeries and cheese counters are fantastic, and the staff are always welcoming. My only complaint is that there are far too many stalls selling jewellery now—I'd much rather see a second-hand bookshop or a hardware stall instead.",
        evidenceQuote:
          "My only complaint is that there are far too many stalls selling jewellery now",
        hints: [
          "Skip what the shopper likes (bakeries and cheese) and wait for 'My only complaint is...'.",
        ],
        explanation:
          "The shopper complains that there are far too many stalls selling jewellery (both UK 'jewellery' and US 'jewelry' are accepted).",
      },
      {
        id: "lsc-07",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Part 4 · Synonym Paraphrase",
        audioUrl: "/audio/listening/lsc-07.mp3",
        contextTitle: "Biochar and Soil Restoration",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Key benefits",
        beforeBlank: "Porous charcoal particles help dry farmland retain",
        afterBlank: "during summer droughts.",
        acceptedAnswers: ["moisture"],
        prompt: "Complete the lecture notes below.",
        transcript:
          "LECTURER: Agronomists have long studied biochar—a fine charcoal produced by heating agricultural waste in low-oxygen kilns. Because each tiny grain is riddled with microscopic pores, mixing biochar into sandy farmland dramatically improves the soil's ability to hold onto moisture, helping young crops survive prolonged summer droughts without extra irrigation.",
        evidenceQuote:
          "dramatically improves the soil's ability to hold onto moisture",
        hints: [
          "'Hold onto' in the lecture paraphrases 'retain' in the note.",
        ],
        explanation:
          "The lecturer says biochar improves the soil's ability to 'hold onto moisture' ('retain' = 'hold onto').",
      },
      {
        id: "lsc-08",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Part 4 · Cause & Threat",
        audioUrl: "/audio/listening/lsc-08.mp3",
        contextTitle: "Commercial Banana Cultivation",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Vulnerability to disease",
        beforeBlank:
          "Lack of genetic diversity means entire plantations can be wiped out by a single",
        afterBlank: ".",
        acceptedAnswers: ["fungus"],
        prompt: "Complete the lecture notes below.",
        transcript:
          "LECTURER: Almost every banana sold in international supermarkets today belongs to a single cloned variety called the Cavendish. While cloning guarantees uniform size and taste, it eliminates genetic diversity completely. As a result, a single aggressive fungus spreading through the soil can wipe out entire plantations across a whole region.",
        evidenceQuote:
          "a single aggressive fungus spreading through the soil can wipe out entire plantations",
        hints: [
          "The gap needs a singular noun right after 'a single'—listen for what spreads through the soil.",
        ],
        explanation:
          "The lecturer warns that without genetic diversity, a single aggressive fungus can wipe out entire plantations.",
      },
      {
        id: "lsc-09",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Part 4 · Comparative Adjective",
        audioUrl: "/audio/listening/lsc-09.mp3",
        contextTitle: "Biodegradable Seaweed Packaging",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Practical limitations",
        beforeBlank: "Seaweed film is currently less",
        afterBlank: "than conventional plastic for shipping heavy goods.",
        acceptedAnswers: ["durable"],
        prompt: "Complete the lecture notes below.",
        transcript:
          "LECTURER: Packaging films manufactured from farmed brown seaweed have attracted wide interest because they break down in ordinary home compost within weeks. Even so, laboratory stress tests reveal a key practical drawback: seaweed wraps are currently far less durable than conventional petroleum plastic, making them unsuitable for shipping heavy or sharp-edged goods.",
        evidenceQuote:
          "seaweed wraps are currently far less durable than conventional petroleum plastic",
        hints: [
          "Predict the part of speech: 'less ___ than' requires an adjective.",
        ],
        explanation:
          "The lecturer identifies the drawback directly: seaweed wraps are 'far less durable' than conventional plastic.",
      },
      {
        id: "lsc-10",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Part 4 · Clinical Evidence",
        audioUrl: "/audio/listening/lsc-10.mp3",
        contextTitle: "Daylight in Hospital Design",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Clinical findings",
        beforeBlank:
          "Hospital records confirmed that patients in sunlit wards needed less",
        afterBlank: "during recovery.",
        acceptedAnswers: ["medication"],
        prompt: "Complete the lecture notes below.",
        transcript:
          "LECTURER: Architects designing modern hospitals increasingly pay close attention to natural window light in recovery wards. In one landmark review comparing surgical patients in bright, south-facing rooms with those in shaded wards, hospital records confirmed that patients exposed to steady daylight needed significantly less medication to manage post-operative pain.",
        evidenceQuote:
          "hospital records confirmed that patients exposed to steady daylight needed significantly less medication",
        hints: [
          "Listen after 'hospital records confirmed that...' for an uncountable noun following 'less'.",
        ],
        explanation:
          "The lecturer reports that patients in sunlit wards needed significantly less medication to manage post-operative pain.",
      },
      {
        id: "lsc-11",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Part 4 · Ecological Mechanism",
        audioUrl: "/audio/listening/lsc-11.mp3",
        contextTitle: "Floating Solar Farms",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Ecological side effects",
        beforeBlank:
          "Shading reservoir surfaces reduces evaporation and limits the growth of",
        afterBlank: ".",
        acceptedAnswers: ["algae"],
        prompt: "Complete the lecture notes below.",
        transcript:
          "LECTURER: Installing solar panels on floating pontoons across drinking-water reservoirs solves two problems at once: it saves valuable farmland and keeps the panels cooler and more efficient. Ecologists have also noticed an unexpected bonus. By shading large patches of the water surface, the arrays curb evaporation and sharply restrict the growth of algae during hot summers.",
        evidenceQuote:
          "the arrays curb evaporation and sharply restrict the growth of algae",
        hints: [
          "'Curb' paraphrases 'reduces', and 'sharply restrict' paraphrases 'limits'.",
        ],
        explanation:
          "The lecturer notes that floating arrays curb evaporation and sharply restrict the growth of algae.",
      },
      {
        id: "lsc-12",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Part 4 · Solution Noun",
        audioUrl: "/audio/listening/lsc-12.mp3",
        contextTitle: "Tracking Urban Pollinators",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Citizen monitoring",
        beforeBlank: "Setting up a national",
        afterBlank: "makes it easier for ecologists to track regional bee trends.",
        acceptedAnswers: ["database"],
        prompt: "Complete the lecture notes below.",
        transcript:
          "LECTURER: Monitoring wild bee populations across an entire country is far too costly for university teams to carry out alone. Conservation agencies are therefore encouraging gardeners and hikers to photograph pollinators on their phones and upload sightings to a shared national database, making it far easier for ecologists to track regional trends over time.",
        evidenceQuote:
          "upload sightings to a shared national database, making it far easier for ecologists to track regional trends",
        hints: [
          "Listen for the singular noun immediately after 'shared national'.",
        ],
        explanation:
          "Volunteers upload sightings to a shared national database, enabling ecologists to track regional trends.",
      },
      {
        id: "lsc-13",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Part 1 · Swapped Location Trap",
        audioUrl: "/audio/listening/lsc-13.mp3",
        contextTitle: "Riverside Running Club",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Meeting point",
        beforeBlank: "On Thursday evenings, the group currently meets outside the",
        afterBlank: ".",
        acceptedAnswers: ["pavilion"],
        prompt: "Complete the club notes below.",
        transcript:
          "RUNNER: I'd love to join Thursday evening's run. Do you still gather outside the central library?\nLEADER: We used to meet at the library until last month, when the council started resurfacing the plaza. For Sunday speed sessions we're over at the athletics stadium, but on Thursday evenings we now meet outside the park pavilion.",
        evidenceQuote:
          "on Thursday evenings we now meet outside the park pavilion.",
        hints: [
          "Three places are mentioned—eliminate the old location ('used to') and the Sunday location.",
        ],
        explanation:
          "The library was the old meeting point and the stadium is only for Sunday sessions; Thursday evenings now meet outside the pavilion.",
      },
      {
        id: "lsc-14",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Part 1 · Banned vs Required Item",
        audioUrl: "/audio/listening/lsc-14.mp3",
        contextTitle: "Night Sky Stargazing Walk",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "What to bring",
        beforeBlank: "Participants are asked to bring a",
        afterBlank: "for the walk.",
        acceptedAnswers: ["blanket"],
        prompt: "Complete the event notes below.",
        transcript:
          "GUEST: For the stargazing walk on Saturday night, should I bring a bright torch or my own telescope?\nRANGER: Oh, please leave torches at home—white light ruins everyone's night vision, and we already provide binoculars and telescopes at the summit. The one item we do ask participants to bring is a warm blanket to sit on during the constellation talk.",
        evidenceQuote:
          "The one item we do ask participants to bring is a warm blanket to sit on",
        hints: [
          "Watch out: torches are discouraged and telescopes are already provided by the ranger.",
        ],
        explanation:
          "Torches are banned because they spoil night vision and telescopes are supplied; participants are asked to bring a blanket.",
      },
      {
        id: "lsc-15",
        type: "listening-gapfill",
        difficulty: "band-7",
        skillTag: "Part 1 · Free vs Discount Trap",
        audioUrl: "/audio/listening/lsc-15.mp3",
        contextTitle: "Harbour City Visitor Pass",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Free entry",
        beforeBlank: "This summer, the weekend pass includes free admission to the",
        afterBlank: ".",
        acceptedAnswers: ["observatory"],
        prompt: "Complete the visitor guide below.",
        transcript:
          "TOURIST: Does the weekend city pass still get us free admission to the aquarium? My friend used it there last year.\nCLERK: That partnership actually finished in May, so the aquarium isn't covered anymore, and the cathedral only offers a small discount rather than free entry. Instead, this summer's weekend pass includes free admission to the hillside observatory.",
        evidenceQuote:
          "this summer's weekend pass includes free admission to the hillside observatory.",
        hints: [
          "The aquarium ended in May, and the cathedral only gives a discount—listen for what is actually free.",
        ],
        explanation:
          "Neither the aquarium (expired) nor the cathedral (discount only) gives free admission; this summer's pass covers free entry to the observatory.",
      },
      {
        id: "lsc-16",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Part 1 · Outdated Schedule Trap",
        audioUrl: "/audio/listening/lsc-16.mp3",
        contextTitle: "Community Language Exchange",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Spanish conversation table",
        beforeBlank: "The intermediate Spanish group now meets every",
        afterBlank: "evening.",
        acceptedAnswers: ["Wednesday"],
        prompt: "Complete the schedule below.",
        transcript:
          "STUDENT: Hi! The poster in the window says the intermediate Spanish table runs on Tuesday evenings—is that still right?\nHOST: Ah, we really need to print new posters! We shifted the beginner Spanish table to Thursday evenings, and the intermediate group now meets every Wednesday evening instead—Tuesday is strictly French this term.",
        evidenceQuote:
          "the intermediate group now meets every Wednesday evening instead",
        hints: [
          "Three weekdays appear: match the exact level ('intermediate', not 'beginner') and language ('Spanish', not 'French').",
        ],
        explanation:
          "Tuesday is now French and Thursday is the beginner Spanish group; the intermediate Spanish group meets on Wednesday.",
      },
      {
        id: "lsc-17",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Part 4 · Rejected Causes Trap",
        audioUrl: "/audio/listening/lsc-17.mp3",
        contextTitle: "Decline of Coastal Seagrass",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Primary cause",
        beforeBlank:
          "Recent sediment tests indicate that seagrass loss in the bay is mainly driven by",
        afterBlank: ".",
        acceptedAnswers: ["runoff", "run-off"],
        prompt: "Complete the lecture notes below.",
        transcript:
          "LECTURER: Over the past decade, dense seagrass meadows along the southern bay have shrunk by nearly forty percent. Local commentators initially blamed commercial shipping wakes, while national news reports pointed straight to ocean warming. Yet five years of detailed sediment tests revealed a different culprit: agricultural runoff washing fertiliser into the estuary is the main driver choking out the seagrass.",
        evidenceQuote:
          "agricultural runoff washing fertiliser into the estuary is the main driver choking out the seagrass.",
        hints: [
          "Ignore what commentators and news reports blamed—wait for 'Yet five years of detailed sediment tests revealed...'.",
        ],
        explanation:
          "Shipping and warming were early assumptions; the sediment tests proved agricultural runoff is the main driver.",
      },
      {
        id: "lsc-18",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Part 4 · Contrasting Groups Trap",
        audioUrl: "/audio/listening/lsc-18.mp3",
        contextTitle: "Nocturnal Bird Navigation",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Young migrants",
        beforeBlank:
          "On their first autumn migration, young songbirds rely mainly on the",
        afterBlank: "to find their route.",
        acceptedAnswers: ["stars"],
        prompt: "Complete the lecture notes below.",
        transcript:
          "LECTURER: Migratory songbirds travel thousands of kilometres at night with astonishing accuracy, yet young and adult birds navigate differently. Experienced adults rely heavily on familiar visual cues such as the coastline, while tailwinds help both groups conserve energy. First-year songbirds, however, have never seen the route before—planetarium experiments show that on their first autumn journey they rely mainly on the stars.",
        evidenceQuote:
          "on their first autumn journey they rely mainly on the stars.",
        hints: [
          "'Coastline' applies to experienced adults, not first-year birds—listen after 'however'.",
        ],
        explanation:
          "Experienced adults follow the coastline and tailwinds only save energy; first-year songbirds rely mainly on the stars.",
      },
      {
        id: "lsc-19",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Part 4 · Overturned Theories Trap",
        audioUrl: "/audio/listening/lsc-19.mp3",
        contextTitle: "Bronze Age Bone Plaques",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Revised interpretation",
        beforeBlank:
          "Microscopic analysis suggests the notched bone plaques were actually used as",
        afterBlank: ".",
        acceptedAnswers: ["calendars"],
        prompt: "Complete the lecture notes below.",
        transcript:
          "LECTURER: When nineteenth-century antiquarians excavated flat, notched bone plaques across northern Europe, they confidently labelled them as personal ornaments, and a later generation of scholars speculated they were fragments of hunting weapons. High-powered microscopic analysis has overturned both claims: the grooves were cut with distinct tools at regular lunar intervals, suggesting the plaques were actually used as portable calendars.",
        evidenceQuote:
          "suggesting the plaques were actually used as portable calendars.",
        hints: [
          "Both 'ornaments' and 'weapons' are rejected—wait for what microscopic analysis overturned them with.",
        ],
        explanation:
          "Microscopic analysis overturned both earlier guesses (ornaments and weapons), pointing to portable calendars.",
      },
      {
        id: "lsc-20",
        type: "listening-gapfill",
        difficulty: "band-8-plus",
        skillTag: "Part 4 · Contrasting Materials Trap",
        audioUrl: "/audio/listening/lsc-20.mp3",
        contextTitle: "Wetland Bio-Filtration",
        wordLimit: "ONE WORD ONLY",
        fieldLabel: "Inland moss beds",
        beforeBlank:
          "Unlike coastal reeds, inland moss beds are especially effective at absorbing excess",
        afterBlank: ".",
        acceptedAnswers: ["nitrogen"],
        prompt: "Complete the lecture notes below.",
        transcript:
          "LECTURER: Constructed wetlands are increasingly used to purify polluted water naturally, though different plant beds target very different contaminants. Coastal reed beds are prized for trapping heavy metals before they reach harbour mud, and peatlands are widely studied for locking away carbon. Inland moss beds, by contrast, play a distinct chemical role: they are remarkably effective at absorbing excess nitrogen from nearby farms.",
        evidenceQuote:
          "they are remarkably effective at absorbing excess nitrogen from nearby farms.",
        hints: [
          "Metals belong to coastal reeds and carbon belongs to peatlands—listen after 'Inland moss beds, by contrast...'.",
        ],
        explanation:
          "Coastal reeds trap heavy metals and peatlands store carbon; inland moss beds specifically absorb excess nitrogen.",
      },
    ],
  },
];
