import type { Question } from "@/types";

export const readingExtraByLesson: Record<string, Question[]> = {
  "tfng-factual-traps": [
    {
      id: "tfng-09",
      type: "tfng",
      mode: "tfng",
      difficulty: "foundation",
      skillTag: "Synonym Paraphrase",
      passageTitle: "How Migratory Birds Sense Magnetic Fields",
      passage:
        "European robins navigate thousands of kilometres at night even when thick clouds hide the stars. Biologists found that a light-sensitive protein inside the birds' retinas reacts to Earth's magnetic field, effectively allowing them to perceive subtle directional patterns overlaid on their normal vision.",
      evidenceQuote:
        "a light-sensitive protein inside the birds' retinas reacts to Earth's magnetic field, effectively allowing them to perceive subtle directional patterns overlaid on their normal vision.",
      prompt:
        "European robins possess a visual mechanism that helps them detect Earth's magnetic field.",
      answer: "TRUE",
      hints: [
        "Look at where the light-sensitive protein is located ('inside the birds' retinas').",
      ],
      explanation:
        "TRUE. Because the magnetic-sensing protein sits inside the retinas and overlays directional patterns on normal vision, it is a visual mechanism.",
    },
    {
      id: "tfng-10",
      type: "tfng",
      mode: "tfng",
      difficulty: "foundation",
      skillTag: "Direct Contradiction",
      passageTitle: "The Invention of Standardized Shipping Containers",
      passage:
        "Before steel intermodal containers gained widespread use in the 1960s, dockworkers spent days loading sacks, barrels, and wooden crates by hand onto cargo ships. Although Malcolm McLean patented his container system in 1956, major ports initially resisted adopting it because shipping unions feared steep job losses and port authorities faced huge crane-upgrade costs.",
      evidenceQuote:
        "major ports initially resisted adopting it because shipping unions feared steep job losses and port authorities faced huge crane-upgrade costs.",
      prompt:
        "Major ports welcomed McLean's shipping container system immediately after it was patented in 1956.",
      answer: "FALSE",
      hints: [
        "Check the clause starting with 'major ports initially...' in the second sentence.",
      ],
      explanation:
        "FALSE. The passage directly contradicts 'welcomed immediately', stating that major ports initially resisted adopting the system.",
    },
    {
      id: "tfng-11",
      type: "tfng",
      mode: "tfng",
      difficulty: "band-7",
      skillTag: "Unmentioned Comparison",
      passageTitle: "Biochar in Arid Soil Restoration",
      passage:
        "Biochar is a porous form of charcoal created by heating agricultural waste such as rice husks in a low-oxygen kiln. When mixed into sandy soils, its microscopic pores trap water and nutrients that would otherwise wash away during heavy rain, while locking carbon underground for centuries.",
      evidenceQuote:
        "Biochar is a porous form of charcoal created by heating agricultural waste such as rice husks in a low-oxygen kiln.",
      prompt:
        "Biochar produced from rice husks retains more moisture than biochar made from timber offcuts.",
      answer: "NOT GIVEN",
      hints: [
        "Check whether timber offcuts are ever mentioned or compared with rice husks.",
      ],
      explanation:
        "NOT GIVEN. Rice husks are given as one example of agricultural waste, but no comparison with timber offcuts appears anywhere in the passage.",
    },
    {
      id: "tfng-12",
      type: "tfng",
      mode: "tfng",
      difficulty: "band-7",
      skillTag: "Scope & Quantifier",
      passageTitle: "Underground Ice Caves in Desert Regions",
      passage:
        "Certain volcanic lava tubes in arid parts of New Mexico stay below freezing year-round even when summer air outside exceeds 35 degrees Celsius. Because cold, dense winter air sinks into the downward-sloping caves and becomes trapped beneath insulating basalt rock, meltwater refreezes into permanent ice sheets.",
      evidenceQuote:
        "Certain volcanic lava tubes in arid parts of New Mexico stay below freezing year-round",
      prompt:
        "Every volcanic cave in New Mexico contains permanent ice sheets throughout the summer.",
      answer: "FALSE",
      hints: [
        "Compare the opening word 'Certain' in the passage with 'Every' in the statement.",
      ],
      explanation:
        "FALSE. The text says only 'Certain volcanic lava tubes' stay frozen—specifically downward-sloping ones that trap cold winter air—not every volcanic cave.",
    },
    {
      id: "tfng-13",
      type: "tfng",
      mode: "tfng",
      difficulty: "band-7",
      skillTag: "Paraphrased Fact",
      passageTitle: "Silent Flight of Owls",
      passage:
        "Unlike falcons or pigeons, whose stiff wing feathers create audible turbulence in flight, owls hunt in near-total silence. Serrated comb-like edges along the front of an owl's primary feathers break rushing air into tiny micro-currents, while velvety down across the upper wing surface muffles remaining sound waves.",
      evidenceQuote:
        "Serrated comb-like edges along the front of an owl's primary feathers break rushing air into tiny micro-currents",
      prompt:
        "The shape of the front edge of an owl's wing feathers helps reduce air noise during flight.",
      answer: "TRUE",
      hints: [
        "'Serrated comb-like edges along the front' matches 'The shape of the front edge'.",
      ],
      explanation:
        "TRUE. The passage explains that serrated comb-like edges on the front of the primary feathers break up rushing air to allow near-silent flight.",
    },
    {
      id: "tfng-14",
      type: "tfng",
      mode: "tfng",
      difficulty: "band-8-plus",
      skillTag: "Unstated Reason",
      passageTitle: "Ancient Andean Suspension Bridges",
      passage:
        "Long before steel cables reached South America, Inca communities spanned steep mountain gorges using thick suspension bridges braided entirely from tough mountain grass. Because natural fibres rot within a year in damp canyon air, neighbouring villages gathered annually to weave replacement cables and rebuild the crossing in just three days.",
      evidenceQuote:
        "neighbouring villages gathered annually to weave replacement cables and rebuild the crossing in just three days.",
      prompt:
        "Villagers were paid in silver coins by Inca officials for helping rebuild the grass bridges each year.",
      answer: "NOT GIVEN",
      hints: [
        "Does the passage mention payment, silver coins, or Inca officials?",
      ],
      explanation:
        "NOT GIVEN. The text notes that neighbouring villages gathered annually to rebuild the bridge, but gives no information about whether they were paid.",
    },
    {
      id: "tfng-15",
      type: "tfng",
      mode: "tfng",
      difficulty: "band-8-plus",
      skillTag: "Cause Contradiction",
      passageTitle: "Why Old Paperback Books Turn Yellow",
      passage:
        "Cheap wood-pulp paper produced in the nineteenth and twentieth centuries contains high levels of lignin, a natural polymer that keeps tree trunks rigid. When exposed to oxygen and ultraviolet sunlight, lignin oxidises into dark chromophore molecules, turning crisp white pages brittle and brownish-yellow within a few decades.",
      evidenceQuote:
        "When exposed to oxygen and ultraviolet sunlight, lignin oxidises into dark chromophore molecules, turning crisp white pages brittle and brownish-yellow within a few decades.",
      prompt:
        "Yellowing in old paperback books occurs only when pages are damaged by moisture.",
      answer: "FALSE",
      hints: [
        "Look at what triggers lignin oxidation according to the second sentence.",
      ],
      explanation:
        "FALSE. The passage attributes yellowing to lignin reacting with oxygen and ultraviolet sunlight, contradicting the claim that it occurs 'only' due to moisture.",
    },
    {
      id: "tfng-16",
      type: "tfng",
      mode: "tfng",
      difficulty: "band-8-plus",
      skillTag: "Paraphrased Limitation",
      passageTitle: "Thermal Imaging in Wildlife Conservation",
      passage:
        "Drones equipped with infrared cameras allow ecologists to count nocturnal mammals without shining bright spotlights that disturb animal behaviour. Even so, thick tropical forest canopies often block heat signatures from reaching aerial sensors, forcing field teams in rainforests to supplement drone flights with ground camera traps.",
      evidenceQuote:
        "thick tropical forest canopies often block heat signatures from reaching aerial sensors, forcing field teams in rainforests to supplement drone flights with ground camera traps.",
      prompt:
        "Dense tree cover in rainforests limits the effectiveness of infrared drone surveys.",
      answer: "TRUE",
      hints: [
        "'Dense tree cover' paraphrases 'thick tropical forest canopies'.",
      ],
      explanation:
        "TRUE. The passage states that thick canopies block heat signatures from reaching aerial sensors, requiring ground camera traps as backup.",
    },
  ],
  "ynng-writer-views": [
    {
      id: "ynng-07",
      type: "tfng",
      mode: "ynng",
      difficulty: "foundation",
      skillTag: "Writer's Stance",
      passageTitle: "Handwriting in the Digital Classroom",
      passage:
        "Typing lecture notes on a laptop is undeniably faster than writing by hand, allowing students to capture almost every word a lecturer speaks. Yet speed is precisely the problem: verbatim transcription bypasses deep mental processing, whereas slower handwriting compels learners to summarise ideas in their own words and retain them far longer.",
      evidenceQuote:
        "verbatim transcription bypasses deep mental processing, whereas slower handwriting compels learners to summarise ideas in their own words and retain them far longer.",
      prompt:
        "The writer believes writing notes by hand helps students remember information better than typing word-for-word.",
      answer: "YES",
      hints: [
        "Compare the writer's verdict on typing speed vs. slower handwriting.",
      ],
      explanation:
        "YES. The writer argues that slower handwriting forces students to summarise ideas and 'retain them far longer' than fast verbatim typing.",
    },
    {
      id: "ynng-08",
      type: "tfng",
      mode: "ynng",
      difficulty: "foundation",
      skillTag: "Rejecting a Common Assumption",
      passageTitle: "Do Wider Highways Solve Congestion?",
      passage:
        "Whenever commuter traffic slows to a crawl, politicians almost reflexively promise to widen ring roads by adding extra lanes. Decades of transport research demonstrate, however, that new lanes merely encourage more drivers to take trips during peak hours, restoring the exact same gridlock within a few years.",
      evidenceQuote:
        "new lanes merely encourage more drivers to take trips during peak hours, restoring the exact same gridlock within a few years.",
      prompt:
        "The writer thinks adding more highway lanes is an effective long-term solution to traffic jams.",
      answer: "NO",
      hints: [
        "Look at what the writer says happens 'within a few years' after adding new lanes.",
      ],
      explanation:
        "NO. The writer directly opposes widening highways as a long-term fix, noting it simply attracts more drivers and restores the same gridlock.",
    },
    {
      id: "ynng-09",
      type: "tfng",
      mode: "ynng",
      difficulty: "band-7",
      skillTag: "Unstated Opinion",
      passageTitle: "Open-Source Textbook Movements",
      passage:
        "Commercial university textbooks have climbed in price far faster than general inflation, prompting faculty coalitions to publish peer-reviewed editions freely online. Although students welcome saving hundreds of dollars each semester, maintaining and updating open textbooks still requires institutional grants rather than unpaid volunteer labour.",
      evidenceQuote:
        "maintaining and updating open textbooks still requires institutional grants rather than unpaid volunteer labour.",
      prompt:
        "The writer believes commercial textbook publishers should be legally capped on how much they can charge.",
      answer: "NOT GIVEN",
      hints: [
        "Does the writer ever propose legal price caps on commercial publishers?",
      ],
      explanation:
        "NOT GIVEN. The writer notes rising commercial prices and advocates institutional funding for open textbooks, without expressing any view on legal price caps.",
    },
    {
      id: "ynng-10",
      type: "tfng",
      mode: "ynng",
      difficulty: "band-7",
      skillTag: "Conditional Support",
      passageTitle: "Tourism Taxes in Historic Cities",
      passage:
        "Critics warn that modest daily entry fees for day-trippers could turn beloved historic centres into exclusive theme parks. In my view, that fear misses the real threat: unchecked overcrowding already drives out local grocers and residents. Provided every euro collected is transparently spent on housing and preservation, visitor levies are a sensible brake.",
      evidenceQuote:
        "Provided every euro collected is transparently spent on housing and preservation, visitor levies are a sensible brake.",
      prompt:
        "The writer supports visitor fees on condition that the revenue is clearly directed toward local needs.",
      answer: "YES",
      hints: [
        "'Provided every euro collected is transparently spent on...' introduces the writer's exact condition.",
      ],
      explanation:
        "YES. The writer calls visitor levies 'a sensible brake' provided the funds are transparently invested in housing and preservation.",
    },
    {
      id: "ynng-11",
      type: "tfng",
      mode: "ynng",
      difficulty: "band-7",
      skillTag: "Dismissed Claim",
      passageTitle: "Multitasking Myth in Modern Work",
      passage:
        "Job advertisements routinely celebrate candidates who can juggle instant messages, spreadsheets, and video calls simultaneously. Cognitive neuroscience paints a much less flattering picture: human brains do not truly multitask complex work; they rapidly switch attention back and forth, leaking time and raising error rates with every jump.",
      evidenceQuote:
        "human brains do not truly multitask complex work; they rapidly switch attention back and forth, leaking time and raising error rates with every jump.",
      prompt:
        "The writer agrees with employers that multitasking makes workers more accurate and efficient.",
      answer: "NO",
      hints: [
        "Check what the writer says happens to time and error rates when switching tasks.",
      ],
      explanation:
        "NO. The writer contradicts employers' praise for multitasking, arguing it wastes time and raises error rates.",
    },
    {
      id: "ynng-12",
      type: "tfng",
      mode: "ynng",
      difficulty: "band-8-plus",
      skillTag: "Unexpressed Judgement",
      passageTitle: "Lab-Grown Leather Alternatives",
      passage:
        "Fashion houses have invested heavily in mycelium-based leather grown from fungal roots, hoping to lower the environmental footprint of livestock tanning. Early handbags made from the material have impressed designers with their supple feel, though scaling factory fermentation to match the durability of full-grain hide remains an engineering hurdle.",
      evidenceQuote:
        "scaling factory fermentation to match the durability of full-grain hide remains an engineering hurdle.",
      prompt:
        "The writer believes consumers will refuse to pay luxury prices for fungal leather products.",
      answer: "NOT GIVEN",
      hints: [
        "Does the passage mention consumer willingness to pay luxury prices?",
      ],
      explanation:
        "NOT GIVEN. The writer discusses texture and manufacturing durability, but expresses no opinion on consumer pricing attitudes.",
    },
    {
      id: "ynng-13",
      type: "tfng",
      mode: "ynng",
      difficulty: "band-8-plus",
      skillTag: "Author's Recommendation",
      passageTitle: "Designing Age-Friendly Neighbourhoods",
      passage:
        "Too many retirement developments isolate older adults on suburban fringes reachable only by car. Urban planners would serve ageing societies far better by building step-free apartments near everyday markets, benches, and frequent bus stops, enabling older residents to remain active participants in mixed-age communities.",
      evidenceQuote:
        "Urban planners would serve ageing societies far better by building step-free apartments near everyday markets, benches, and frequent bus stops",
      prompt:
        "The writer favours integrating housing for older adults into walkable, everyday neighbourhoods.",
      answer: "YES",
      hints: [
        "Look at what the writer recommends urban planners build instead of isolated suburban developments.",
      ],
      explanation:
        "YES. The writer urges planners to place step-free apartments near markets, benches, and transit inside mixed-age communities.",
    },
    {
      id: "ynng-14",
      type: "tfng",
      mode: "ynng",
      difficulty: "band-8-plus",
      skillTag: "Author's Skepticism",
      passageTitle: "Carbon Offset Credits Under Scrutiny",
      passage:
        "Airlines frequently invite passengers to neutralise flight emissions by purchasing inexpensive forest-protection credits at checkout. While funding rainforest conservation is admirable in itself, treating questionable paper offsets as equivalent to burning jet fuel dangerously delays real reductions in aviation emissions.",
      evidenceQuote:
        "treating questionable paper offsets as equivalent to burning jet fuel dangerously delays real reductions in aviation emissions.",
      prompt:
        "The writer feels airline offset schemes are a reliable substitute for cutting actual flight emissions.",
      answer: "NO",
      hints: [
        "Check the final clause describing what paper offsets actually do to real emission reductions.",
      ],
      explanation:
        "NO. The writer rejects offsets as a substitute, warning they 'dangerously delay real reductions in aviation emissions.'",
    },
    {
      id: "ynng-15",
      type: "tfng",
      mode: "ynng",
      difficulty: "band-7",
      skillTag: "Nuanced View",
      passageTitle: "Preserving Endangered Regional Dialects",
      passage:
        "Some commentators dismiss efforts to record vanishing regional dialects as nostalgic sentimentality in an interconnected economy. Yet dialects carry irreplaceable local botanical names, oral histories, and subtle social humour that standard national languages rarely capture. Allowing them to vanish silently impoverishes our collective cultural memory.",
      evidenceQuote:
        "Allowing them to vanish silently impoverishes our collective cultural memory.",
      prompt:
        "The writer believes losing regional dialects results in a genuine cultural loss.",
      answer: "YES",
      hints: [
        "Read the writer's concluding judgement ('impoverishes our collective cultural memory').",
      ],
      explanation:
        "YES. The writer explicitly rejects calling dialect preservation mere nostalgia and argues that their disappearance impoverishes cultural memory.",
    },
    {
      id: "ynng-16",
      type: "tfng",
      mode: "ynng",
      difficulty: "band-8-plus",
      skillTag: "Absent Comparison",
      passageTitle: "Community Tool Libraries",
      passage:
        "An average household power drill sits unused in a cupboard for more than ninety-nine percent of its lifespan. Neighbourhood tool libraries challenge this quiet waste by letting members borrow saws, ladders, and sewing machines for a modest annual fee, shrinking both landfill clutter and personal storage costs.",
      evidenceQuote:
        "letting members borrow saws, ladders, and sewing machines for a modest annual fee, shrinking both landfill clutter and personal storage costs.",
      prompt:
        "The writer thinks tool libraries are more popular among apartment renters than suburban homeowners.",
      answer: "NOT GIVEN",
      hints: [
        "Does the passage compare apartment renters and suburban homeowners?",
      ],
      explanation:
        "NOT GIVEN. The writer praises tool libraries for cutting waste and storage costs, without comparing who uses them more.",
    },
  ],
  "sentence-completion": [
    {
      id: "sc-07",
      type: "sentence-completion",
      difficulty: "foundation",
      skillTag: "Detail Scanning",
      passageTitle: "How Arctic Foxes Survive Winter",
      passage:
        "To conserve body heat in temperatures plunging below minus forty degrees, the Arctic fox grows a dense white coat that blends seamlessly into snowfields. Even the undersides of its paws are covered in thick fur, providing both insulation against frozen ground and extra traction on slippery ice.",
      wordLimit: "NO MORE THAN ONE WORD AND/OR A NUMBER",
      beforeBlank: "Thick fur beneath an Arctic fox's paws keeps them warm and improves",
      afterBlank: "when walking across ice.",
      acceptedAnswers: ["traction"],
      evidenceQuote:
        "providing both insulation against frozen ground and extra traction on slippery ice.",
      prompt: "Complete the sentence using the passage.",
      hints: [
        "Look at the final phrase after 'extra' in the second sentence.",
      ],
      explanation:
        "The passage states that thick fur on the paws provides insulation and extra 'traction' on slippery ice.",
    },
    {
      id: "sc-08",
      type: "sentence-completion",
      difficulty: "foundation",
      skillTag: "Historical Fact",
      passageTitle: "The Origins of Indigo Dye",
      passage:
        "Long before synthetic dyes transformed textile mills in the late 1890s, deep blue indigo pigment was extracted by fermenting leaves of the Indigofera shrub in large stone vats. Because the dried dye cakes were lightweight and resisted spoiling during ocean voyages, indigo became one of the most lucrative commodities traded from India to Europe.",
      wordLimit: "NO MORE THAN ONE WORD AND/OR A NUMBER",
      beforeBlank: "Traditional natural indigo dye was produced by fermenting the",
      afterBlank: "of the Indigofera plant.",
      acceptedAnswers: ["leaves"],
      evidenceQuote:
        "deep blue indigo pigment was extracted by fermenting leaves of the Indigofera shrub in large stone vats.",
      prompt: "Complete the sentence using the passage.",
      hints: [
        "Scan for the verb 'fermenting' in the first sentence.",
      ],
      explanation:
        "The text states that indigo pigment was extracted by fermenting 'leaves' of the Indigofera shrub.",
    },
    {
      id: "sc-09",
      type: "sentence-completion",
      difficulty: "foundation",
      skillTag: "Number & Unit",
      passageTitle: "Deep-Sea Hydrothermal Vents",
      passage:
        "Discovered along the Galápagos Rift in 1977, deep-sea hydrothermal vents release mineral-rich water heated by volcanic rock beneath the ocean floor. Although sunlight never penetrates to depths of 2,500 metres, specialised bacteria convert toxic hydrogen sulphide into nutrients that support dense colonies of giant tube worms.",
      wordLimit: "NO MORE THAN ONE WORD AND/OR A NUMBER",
      beforeBlank: "Hydrothermal vents were first discovered along the Galápagos Rift in",
      afterBlank: ".",
      acceptedAnswers: ["1977"],
      evidenceQuote: "Discovered along the Galápagos Rift in 1977,",
      prompt: "Complete the sentence using the passage.",
      hints: [
        "Look for a year at the very beginning of the passage.",
      ],
      explanation:
        "The passage opens by stating hydrothermal vents were discovered in '1977'.",
    },
    {
      id: "sc-10",
      type: "sentence-completion",
      difficulty: "band-7",
      skillTag: "Two-Word Phrase",
      passageTitle: "Passive Cooling in Persian Windcatchers",
      passage:
        "For over a thousand years, builders in arid Iranian cities such as Yazd topped houses with tall mud-brick towers known as badgirs. These windcatchers funnel prevailing breezes downward across underground water channels, cooling the air before it circulates naturally through living rooms below.",
      wordLimit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
      beforeBlank: "Traditional windcatchers direct outside breezes over subterranean",
      afterBlank: "to lower indoor air temperatures.",
      acceptedAnswers: ["water channels"],
      evidenceQuote:
        "These windcatchers funnel prevailing breezes downward across underground water channels,",
      prompt: "Complete the sentence using the passage.",
      hints: [
        "'Subterranean' paraphrases 'underground'. Look at the two words immediately following 'underground'.",
      ],
      explanation:
        "The passage explains that windcatchers funnel breezes across underground 'water channels'.",
    },
    {
      id: "sc-11",
      type: "sentence-completion",
      difficulty: "band-7",
      skillTag: "Scientific Mechanism",
      passageTitle: "Why Geckos Stick to Smooth Glass",
      passage:
        "Unlike tree frogs, which secrete sticky mucus to cling to wet leaves, geckos sprint effortlessly up dry glass panes without leaving residue. Each gecko toe carries millions of microscopic hair-like bristles that create weak intermolecular attractions with the surface, holding the lizard securely until it peels its foot away at a steep angle.",
      wordLimit: "NO MORE THAN ONE WORD AND/OR A NUMBER",
      beforeBlank: "Whereas tree frogs rely on sticky",
      afterBlank: ", geckos grip smooth surfaces using millions of microscopic bristles.",
      acceptedAnswers: ["mucus"],
      evidenceQuote:
        "Unlike tree frogs, which secrete sticky mucus to cling to wet leaves,",
      prompt: "Complete the sentence using the passage.",
      hints: [
        "Look right after 'secrete sticky' in the first sentence.",
      ],
      explanation:
        "Tree frogs secrete sticky 'mucus' to cling to wet leaves.",
    },
    {
      id: "sc-12",
      type: "sentence-completion",
      difficulty: "band-7",
      skillTag: "Process Noun",
      passageTitle: "How Cork Bark Is Harvested Sustainably",
      passage:
        "Cork oak trees native to Portugal and Spain can live for over two centuries and never need to be felled during harvest. Skilled workers carefully strip only the outer bark by hand every nine years, allowing the tree to regenerate a fresh protective layer while absorbing additional carbon dioxide during regrowth.",
      wordLimit: "NO MORE THAN ONE WORD AND/OR A NUMBER",
      beforeBlank: "Cork harvesters wait",
      afterBlank: "years between stripping successive layers of outer bark from the same tree.",
      acceptedAnswers: ["nine", "9"],
      evidenceQuote:
        "Skilled workers carefully strip only the outer bark by hand every nine years,",
      prompt: "Complete the sentence using the passage.",
      hints: [
        "Scan for how often workers strip the outer bark.",
      ],
      explanation:
        "Workers strip the outer bark every 'nine' years.",
    },
    {
      id: "sc-13",
      type: "sentence-completion",
      difficulty: "band-8-plus",
      skillTag: "Academic Noun",
      passageTitle: "Urban Light Pollution and Nocturnal Pollinators",
      passage:
        "While honeybees receive most public attention for crop pollination, nocturnal moths visit a huge variety of wildflowers and orchard blossoms after sunset. Controlled meadow experiments revealed that artificial street lighting disrupts moth foraging behaviour, reducing nighttime flower visits by more than sixty percent and lowering seed production in nearby plants.",
      wordLimit: "NO MORE THAN ONE WORD AND/OR A NUMBER",
      beforeBlank: "Artificial street lamps interfere with moth",
      afterBlank: ", causing a steep decline in nighttime flower visits.",
      acceptedAnswers: ["foraging", "behaviour", "behavior"],
      evidenceQuote:
        "artificial street lighting disrupts moth foraging behaviour, reducing nighttime flower visits by more than sixty percent",
      prompt: "Complete the sentence using the passage.",
      hints: [
        "'Interfere with' paraphrases 'disrupts'. Look right after 'disrupts moth'.",
      ],
      explanation:
        "Artificial street lighting disrupts moth 'foraging' (or 'behaviour').",
    },
    {
      id: "sc-14",
      type: "sentence-completion",
      difficulty: "band-8-plus",
      skillTag: "Two-Word Scientific Term",
      passageTitle: "Fog-Harvesting Nets in the Atacama Desert",
      passage:
        "Along the arid coast of northern Chile, rain almost never reaches the ground, yet dense banks of coastal fog roll inland from the Pacific almost every morning. Engineers erect tall vertical panels of fine plastic mesh across mountain ridges; microscopic water droplets condense on the fibres and trickle into collection troughs supplying village orchards.",
      wordLimit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
      beforeBlank: "Water collected on vertical",
      afterBlank: "panels drains into troughs to irrigate village orchards.",
      acceptedAnswers: ["plastic mesh", "mesh"],
      evidenceQuote:
        "Engineers erect tall vertical panels of fine plastic mesh across mountain ridges;",
      prompt: "Complete the sentence using the passage.",
      hints: [
        "Check what material the tall vertical panels are made of.",
      ],
      explanation:
        "The panels are constructed from fine 'plastic mesh'.",
    },
    {
      id: "sc-15",
      type: "sentence-completion",
      difficulty: "band-8-plus",
      skillTag: "Architectural Material",
      passageTitle: "Earthquake-Resilient Timber Towers",
      passage:
        "Cross-laminated timber is manufactured by gluing layers of kiln-dried softwood boards together with each layer oriented perpendicular to the next. Because the resulting panels weigh a fraction as much as reinforced concrete yet flex slightly under lateral stress, structural engineers increasingly specify engineered wood for mid-rise apartments in seismic zones.",
      wordLimit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
      beforeBlank: "Engineered timber panels are far lighter than",
      afterBlank: "and bend gently during earthquakes.",
      acceptedAnswers: ["reinforced concrete", "concrete"],
      evidenceQuote:
        "weigh a fraction as much as reinforced concrete yet flex slightly under lateral stress,",
      prompt: "Complete the sentence using the passage.",
      hints: [
        "'Far lighter than' paraphrases 'weigh a fraction as much as'.",
      ],
      explanation:
        "Cross-laminated timber panels weigh a fraction as much as 'reinforced concrete'.",
    },
  ],
  "matching-headings": [
    {
      id: "mh-07",
      type: "matching-headings",
      difficulty: "foundation",
      skillTag: "Main Idea vs. Detail",
      passageTitle: "The Revival of Floating Farms",
      paragraphLabel: "Paragraph A",
      paragraph:
        "In flood-prone river deltas across Bangladesh, farmers have revived an ancient practice of weaving dense rafts from water hyacinths, bamboo, and crop residue. Covered with rich compost, these buoyant gardens rise and fall effortlessly with monsoon floodwaters, enabling families to harvest okra, spinach, and gourds during months when dry fields lie submerged.",
      evidenceQuote:
        "these buoyant gardens rise and fall effortlessly with monsoon floodwaters, enabling families to harvest okra, spinach, and gourds during months when dry fields lie submerged.",
      prompt: "Choose the most suitable heading for Paragraph A.",
      headings: [
        { id: "i", text: "How floating gardens keep food production going during floods" },
        { id: "ii", text: "Why bamboo exports have increased in South Asia" },
        { id: "iii", text: "The nutritional value of spinach and okra" },
        { id: "iv", text: "Government dams built to control monsoon rivers" },
        { id: "v", text: "Problems caused by invasive water plants" },
      ],
      answerId: "i",
      hints: [
        "Focus on why farmers weave buoyant rafts and what they allow families to do during monsoon season.",
      ],
      explanation:
        "Heading i captures the whole paragraph: how traditional floating rafts allow farming to continue even when land is flooded.",
    },
    {
      id: "mh-08",
      type: "matching-headings",
      difficulty: "foundation",
      skillTag: "Historical Cause",
      passageTitle: "How Printing Press Type Became Uniform",
      paragraphLabel: "Paragraph B",
      paragraph:
        "During the first century of European printing, workshops cast their own metal letters with wildly differing heights and proportions, making it impossible to share type between cities. Once foundries began selling standardised lead-antimony punches cut to agreed point sizes, smaller regional printers could expand their catalogues rapidly without hiring master engravers.",
      evidenceQuote:
        "Once foundries began selling standardised lead-antimony punches cut to agreed point sizes, smaller regional printers could expand their catalogues rapidly",
      prompt: "Choose the most suitable heading for Paragraph B.",
      headings: [
        { id: "i", text: "Health hazards of melting lead in medieval cities" },
        { id: "ii", text: "How uniform type measurements accelerated the spread of printing" },
        { id: "iii", text: "Why handwritten manuscripts remained popular among scholars" },
        { id: "iv", text: "The training required to become a master engraver" },
        { id: "v", text: "Censorship laws affecting regional bookshops" },
      ],
      answerId: "ii",
      hints: [
        "Contrast the chaotic early workshops in sentence 1 with the result of standardised punches in sentence 2.",
      ],
      explanation:
        "Heading ii matches the paragraph's central cause-and-effect: standardising type measurements enabled regional printers to expand rapidly.",
    },
    {
      id: "mh-09",
      type: "matching-headings",
      difficulty: "band-7",
      skillTag: "Unexpected Discovery",
      passageTitle: "Urban Wildlife Adaptation",
      paragraphLabel: "Paragraph C",
      paragraph:
        "Ecologists long assumed that noisy, brightly lit city centres acted purely as ecological dead zones for native songbirds. Recent acoustic studies in London and Berlin revealed, however, that urban blackbirds pitch their dawn songs significantly higher than rural relatives so their calls carry clearly above low-frequency traffic rumble.",
      evidenceQuote:
        "urban blackbirds pitch their dawn songs significantly higher than rural relatives so their calls carry clearly above low-frequency traffic rumble.",
      prompt: "Choose the most suitable heading for Paragraph C.",
      headings: [
        { id: "i", text: "Why rural songbird populations are shrinking" },
        { id: "ii", text: "Evidence that city birds modify behaviour to cope with noise" },
        { id: "iii", text: "Municipal plans to restrict early-morning traffic" },
        { id: "iv", text: "Differences between London and Berlin park layouts" },
        { id: "v", text: "How artificial lighting confuses migrating flocks" },
      ],
      answerId: "ii",
      hints: [
        "Notice the 'however' shift: what surprising adaptation did researchers discover in urban blackbirds?",
      ],
      explanation:
        "Heading ii summarizes the turning point: instead of merely failing in cities, blackbirds actively alter their song pitch to be heard over traffic.",
    },
    {
      id: "mh-10",
      type: "matching-headings",
      difficulty: "band-7",
      skillTag: "Economic Trade-off",
      passageTitle: "Submarine Fibre-Optic Cables",
      paragraphLabel: "Paragraph D",
      paragraph:
        "More than ninety-five percent of intercontinental internet traffic travels not through orbiting satellites, as many people imagine, but through glass cables no thicker than a garden hose resting on the seabed. Although ocean cables deliver vastly higher bandwidth at lower latency, repairing a single snap caused by a fishing trawler requires dispatching a specialised ship for weeks.",
      evidenceQuote:
        "Although ocean cables deliver vastly higher bandwidth at lower latency, repairing a single snap caused by a fishing trawler requires dispatching a specialised ship for weeks.",
      prompt: "Choose the most suitable heading for Paragraph D.",
      headings: [
        { id: "i", text: "Why satellite internet is replacing seabed cables" },
        { id: "ii", text: "Strengths and maintenance vulnerabilities of undersea cables" },
        { id: "iii", text: "Regulations governing commercial fishing vessels" },
        { id: "iv", text: "How glass fibres are manufactured in clean rooms" },
        { id: "v", text: "Rising consumer prices for international phone calls" },
      ],
      answerId: "ii",
      hints: [
        "Look at both halves of the second sentence: huge bandwidth/low latency vs. slow, expensive ship repairs.",
      ],
      explanation:
        "Heading ii captures both sides of the paragraph: why undersea cables dominate global traffic and why repairing physical damage is difficult.",
    },
    {
      id: "mh-11",
      type: "matching-headings",
      difficulty: "band-7",
      skillTag: "Practical Solution",
      passageTitle: "Reducing Hospital Noise Levels",
      paragraphLabel: "Paragraph E",
      paragraph:
        "Restful sleep speeds post-surgical recovery, yet intensive care wards routinely register sound peaks comparable to a busy restaurant due to beeping monitors and clattering trolleys. Several Nordic hospitals have lowered ward decibels substantially by routing non-urgent alarms directly to nurses' handheld pagers and fitting doors with soft-close dampers.",
      evidenceQuote:
        "Several Nordic hospitals have lowered ward decibels substantially by routing non-urgent alarms directly to nurses' handheld pagers and fitting doors with soft-close dampers.",
      prompt: "Choose the most suitable heading for Paragraph E.",
      headings: [
        { id: "i", text: "Targeted measures that make hospital wards quieter" },
        { id: "ii", text: "How nurses train to use emergency medical monitors" },
        { id: "iii", text: "Architectural costs of building new Nordic clinics" },
        { id: "iv", text: "Why restaurant noise affects human hearing" },
        { id: "v", text: "Patient complaints about hospital meal times" },
      ],
      answerId: "i",
      hints: [
        "Focus on the concrete changes Nordic hospitals made to solve the ward noise problem.",
      ],
      explanation:
        "Heading i matches the paragraph's focus on practical steps (pager routing, soft-close dampers) that successfully lowered ward noise.",
    },
    {
      id: "mh-12",
      type: "matching-headings",
      difficulty: "band-8-plus",
      skillTag: "Scientific Caution",
      passageTitle: "Geoengineering and Stratospheric Aerosols",
      paragraphLabel: "Paragraph F",
      paragraph:
        "Inspired by temporary global cooling after major volcanic eruptions, some climate scientists have modelled injecting reflective sulphate particles into the upper atmosphere. Critics emphasise, however, that doing so would do nothing to halt ocean acidification and could unpredictably alter monsoon rainfall patterns vital to billions of farmers.",
      evidenceQuote:
        "doing so would do nothing to halt ocean acidification and could unpredictably alter monsoon rainfall patterns vital to billions of farmers.",
      prompt: "Choose the most suitable heading for Paragraph F.",
      headings: [
        { id: "i", text: "A history of twentieth-century volcanic eruptions" },
        { id: "ii", text: "Serious risks and blind spots of atmospheric cooling schemes" },
        { id: "iii", text: "How farmers adapt crops to warmer temperatures" },
        { id: "iv", text: "Why ocean acidification helps certain marine species" },
        { id: "v", text: "International agreements funding atmospheric rockets" },
      ],
      answerId: "ii",
      hints: [
        "Notice the 'however' sentence highlighting both what the scheme fails to fix (ocean acidification) and what it might disrupt (monsoons).",
      ],
      explanation:
        "Heading ii accurately captures the paragraph's core warning about unaddressed problems and unintended climate risks.",
    },
    {
      id: "mh-13",
      type: "matching-headings",
      difficulty: "band-8-plus",
      skillTag: "Cultural Preservation",
      passageTitle: "Traditional Wooden Boatbuilding in Norway",
      paragraphLabel: "Paragraph G",
      paragraph:
        "Clinker-built wooden boats—constructed from overlapping pine planks fastened with iron rivets—kept coastal Norwegian communities connected across icy fjords for a millennium. Although fibreglass hulls displaced wooden craft in commercial fishing decades ago, heritage boatyards now run paid apprenticeships so hand-shaping skills pass to a new generation.",
      evidenceQuote:
        "heritage boatyards now run paid apprenticeships so hand-shaping skills pass to a new generation.",
      prompt: "Choose the most suitable heading for Paragraph G.",
      headings: [
        { id: "i", text: "Why fibreglass boats are safer in icy fjords" },
        { id: "ii", text: "Efforts to keep an ancient maritime craft alive" },
        { id: "iii", text: "Shortages of pine timber in northern Europe" },
        { id: "iv", text: "How iron rivets were exported across Scandinavia" },
        { id: "v", text: "Declining fish stocks along the Norwegian coast" },
      ],
      answerId: "ii",
      hints: [
        "Look at the final sentence explaining what heritage boatyards are doing today.",
      ],
      explanation:
        "Heading ii summarizes the paragraph's arc: even after fibreglass took over fishing, apprenticeships are preserving traditional wooden boatbuilding.",
    },
    {
      id: "mh-14",
      type: "matching-headings",
      difficulty: "band-7",
      skillTag: "Behavioural Psychology",
      passageTitle: "Why Cafeteria Layouts Influence Diet",
      paragraphLabel: "Paragraph H",
      paragraph:
        "Public health campaigns frequently rely on calorie charts and nutritional leaflets to persuade diners to eat more vegetables, yet behaviour rarely shifts on information alone. When workplace cafeterias simply placed fresh salads at eye level near the entrance and moved desserts to a side counter, fruit and vegetable selection climbed by nearly a quarter without banning a single item.",
      evidenceQuote:
        "When workplace cafeterias simply placed fresh salads at eye level near the entrance and moved desserts to a side counter, fruit and vegetable selection climbed by nearly a quarter",
      prompt: "Choose the most suitable heading for Paragraph H.",
      headings: [
        { id: "i", text: "Why governments should ban sugary desserts at work" },
        { id: "ii", text: "Shaping healthier food choices through subtle display changes" },
        { id: "iii", text: "How nutritionists calculate daily calorie targets" },
        { id: "iv", text: "Rising ingredient costs in corporate canteens" },
        { id: "v", text: "Why employees skip lunch during busy shifts" },
      ],
      answerId: "ii",
      hints: [
        "Contrast leaflets/information with simple physical placement ('eye level near the entrance').",
      ],
      explanation:
        "Heading ii matches the core finding: small placement nudges outperform nutritional leaflets without restricting choice.",
    },
    {
      id: "mh-15",
      type: "matching-headings",
      difficulty: "band-8-plus",
      skillTag: "Resource Recycling",
      passageTitle: "Recovering Rare Metals from E-Waste",
      paragraphLabel: "Paragraph I",
      paragraph:
        "A single tonne of discarded smartphones contains far higher concentrations of gold, copper, and palladium than an equivalent tonne of raw ore hauled from an open-pit mine. Yet separating glued components safely remains labour-intensive, meaning less than a quarter of global electronic waste currently reaches certified recycling facilities.",
      evidenceQuote:
        "separating glued components safely remains labour-intensive, meaning less than a quarter of global electronic waste currently reaches certified recycling facilities.",
      prompt: "Choose the most suitable heading for Paragraph I.",
      headings: [
        { id: "i", text: "Why gold prices fluctuate in global commodity markets" },
        { id: "ii", text: "Rich metal potential held back by difficult disassembly" },
        { id: "iii", text: "How open-pit mining affects mountain rivers" },
        { id: "iv", text: "Consumer preferences for longer smartphone warranties" },
        { id: "v", text: "New battery chemistries that eliminate copper wiring" },
      ],
      answerId: "ii",
      hints: [
        "Combine both sentences: high metal concentration in old phones + glued parts keeping recycling rates low.",
      ],
      explanation:
        "Heading ii captures the exact contrast between the huge metal value inside e-waste and the practical disassembly barrier limiting recovery.",
    },
  ],
};
