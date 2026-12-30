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
];
