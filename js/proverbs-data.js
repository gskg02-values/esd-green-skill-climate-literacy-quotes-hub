// ============================================================================
// THINK GREEN, THEN SKILL GREEN — 100 CLIMATE PROVERBS (js/proverbs-data.js)
// 10 Thematic Chapters x 10 Bilingual Proverbs = 100 Entries (100 Live Now!)
// HOW TO ADD / EDIT / DELETE:
//   - Chapters P01–P03 (Phrases 01–30) are pre-loaded from your draft.
//   - To add Chapter 4 (Phrases 31–40), simply paste 10 objects with `ch: "P04"`
//     at the bottom of PROVERBS_LIST — counts & progress update automatically!
// ============================================================================

const PROVERB_META = {
  targetTotal: 100,
  totalChapters: 10,
  perChapter: 10
};

const PROVERB_CHAPTERS = [
  { id: "P01", titleEn: "Global Warming", titleTa: "புவி வெப்பமயமாதல்", range: "01–10", sdg: "SDG 13" },
  { id: "P02", titleEn: "Ocean Warming", titleTa: "கடல் வெப்பமயமாதல்", range: "11–20", sdg: "SDG 14" },
  { id: "P03", titleEn: "Carbon Footprint", titleTa: "கார்பன் தடம்", range: "21–30", sdg: "SDG 13" },
  { id: "P04", titleEn: "Greenhouse Gas Emissions", titleTa: "பசுமை இல்ல வாயு வெளியேற்றம்", range: "31–40", sdg: "SDG 13" },
  { id: "P05", titleEn: "Air Pollution", titleTa: "காற்று மாசுபாடு", range: "41–50", sdg: "SDG 11" },
  { id: "P06", titleEn: "Water Pollution", titleTa: "நீர் மாசுபாடு", range: "51–60", sdg: "SDG 6" },
  { id: "P07", titleEn: "Monsoon Shifts", titleTa: "பருவமழை மாற்றங்கள்", range: "61–70", sdg: "SDG 13" },
  { id: "P08", titleEn: "Changing Weather Patterns", titleTa: "மாறும் வானிலை போக்குகள்", range: "71–80", sdg: "SDG 13" },
  { id: "P09", titleEn: "Extreme Heat", titleTa: "அதீத வெப்பம்", range: "81–90", sdg: "SDG 13" },
  { id: "P10", titleEn: "Floods & Droughts", titleTa: "வெள்ளமும் வறட்சியும்", range: "91–100", sdg: "SDG 13" }
];

const PROVERBS_LIST = [
  // ==========================================================================
  // CHAPTER 1: GLOBAL WARMING (Phrases 01–10)
  // ==========================================================================
  {
    id: "PRV-001",
    num: 1,
    ch: "P01",
    topicEn: "Global Warming",
    topicTa: "புவி வெப்பமயமாதல்",
    ta: "இன்று பூமியைச் சுட்டால், நாளை நிழலும் சுடும்.",
    translit: "Indru boomiyai suttal, naalai nizhalum sudum.",
    en: "Heat the earth today, even the shade burns tomorrow.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-002",
    num: 2,
    ch: "P01",
    topicEn: "Global Warming",
    topicTa: "புவி வெப்பமயமாதல்",
    ta: "பூமிக்கு ஒரு டிகிரி சூடு, மனிதனுக்குப் பல தலைமுறை கேடு.",
    translit: "Boomikku oru degree soodu, manidhanukku pala thalaimurai kedu.",
    en: "One degree warmer for Earth, a lifetime heavier for us.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-003",
    num: 3,
    ch: "P01",
    topicEn: "Global Warming",
    topicTa: "புவி வெப்பமயமாதல்",
    ta: "காடு அழிந்தால், நாடு வெப்பத்தில் வேகும்.",
    translit: "Kaadu azhindhaal, naadu veppaththil vegum.",
    en: "Where forests fall, the fire of heat rises.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-004",
    num: 4,
    ch: "P01",
    topicEn: "Global Warming",
    topicTa: "புவி வெப்பமயமாதல்",
    ta: "நம் பழக்கம் மாறினால், பூமி வெப்பம் ஆறும்.",
    translit: "Nam pazhakkam maarinaal, boomi veppam aarum.",
    en: "Cooler habits today keep a burning future away.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-005",
    num: 5,
    ch: "P01",
    topicEn: "Global Warming",
    topicTa: "புவி வெப்பமயமாதல்",
    ta: "மனிதன் ஆசை வெப்பமானால், பூமி கோபம் புயலாகும்.",
    translit: "Manidhan aasai veppamaanaal, boomi kobam puyalaagum.",
    en: "When human greed turns to heat, nature’s anger turns to storms.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-006",
    num: 6,
    ch: "P01",
    topicEn: "Global Warming",
    topicTa: "புவி வெப்பமயமாதல்",
    ta: "பூமிக்குக் காய்ச்சல் வந்தால், உயிர்க்குக் காவல் ஏது?",
    translit: "Boomikku kaaychal vandhaal, uyirkku kaaval yedhu?",
    en: "When the planet catches a fever, no life stays safe.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-007",
    num: 7,
    ch: "P01",
    topicEn: "Global Warming",
    topicTa: "புவி வெப்பமயமாதல்",
    ta: "இன்றைய சுகத்துக்காக, நாளைய பனிமலையைக் கரைக்காதே.",
    translit: "Indraiya sugaththukkaaga, naalaiya panimalaiyai karaikkaadhe.",
    en: "Don't melt tomorrow’s glaciers for today’s comfort.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-008",
    num: 8,
    ch: "P01",
    topicEn: "Global Warming",
    topicTa: "புவி வெப்பமயமாதல்",
    ta: "பூமி தானாகச் சூடாகவில்லை; நம் செயலே தீக்குச்சி.",
    translit: "Boomi thaanaaga soodaagavillai; nam seyale theekkuchchi.",
    en: "The Earth isn't warming itself—our daily choices strike the match.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-009",
    num: 9,
    ch: "P01",
    topicEn: "Global Warming",
    topicTa: "புவி வெப்பமயமாதல்",
    ta: "பசுமை காத்தால், வெப்பம் தோற்கும்.",
    translit: "Pasumai kaaththaal, veppam thorkum.",
    en: "Save the green, cool the scene.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-010",
    num: 10,
    ch: "P01",
    topicEn: "Global Warming",
    topicTa: "புவி வெப்பமயமாதல்",
    ta: "இந்தப் பூமி வெந்து போனால், இன்னொரு பூமி ஏது?",
    translit: "Indha boomi vendhu ponaal, innoru boomi yedhu?",
    en: "No spare planet exists once this one overheats.",
    sdg: "SDG 13"
  },

  // ==========================================================================
  // CHAPTER 2: OCEAN WARMING (Phrases 11–20)
  // ==========================================================================

  // --- 5 Punchy Two-Line Contrasts (PRV-011 to PRV-015) ---
  {
    id: "PRV-011",
    num: 11,
    ch: "P02",
    topicEn: "Ocean Warming",
    topicTa: "கடல் வெப்பமயமாதல்",
    ta: "ஆழ்கடல் சூடானால், அலைகடலும் ஆபத்தாகும்.",
    translit: "Aazhkadal soodaanaal, alaikadalum aabatthaagum.",
    en: "When the deep sea warms, every wave turns dangerous.",
    sdg: "SDG 14"
  },
  {
    id: "PRV-012",
    num: 12,
    ch: "P02",
    topicEn: "Ocean Warming",
    topicTa: "கடல் வெப்பமயமாதல்",
    ta: "கடலுக்கு ஒரு டிகிரி வெப்பம், மீனவனுக்குப் பல நாள் துன்பம்.",
    translit: "Kadalukku oru degree veppam, meenavanukku pala naal thunbam.",
    en: "One degree of ocean heat means endless fisher hardship.",
    sdg: "SDG 14"
  },
  {
    id: "PRV-013",
    num: 13,
    ch: "P02",
    topicEn: "Ocean Warming",
    topicTa: "கடல் வெப்பமயமாதல்",
    ta: "நீலக் கடல் வெந்தால், நிலத்தின் குளிரும் தீரும்.",
    translit: "Neelak kadal vendhaal, nilatthin kulirum theerum.",
    en: "Heat the blue sea, and the land loses cool.",
    sdg: "SDG 14"
  },
  {
    id: "PRV-014",
    num: 14,
    ch: "P02",
    topicEn: "Ocean Warming",
    topicTa: "கடல் வெப்பமயமாதல்",
    ta: "கடல் உள்வாங்கும் வெப்பம், கரைக்குத் திரும்பும் புயலாகும்.",
    translit: "Kadal ulvaangum veppam, karaikkuth thirumbum puyalaagum.",
    en: "Heat absorbed by the sea returns to shore as storms.",
    sdg: "SDG 14"
  },
  {
    id: "PRV-015",
    num: 15,
    ch: "P02",
    topicEn: "Ocean Warming",
    topicTa: "கடல் வெப்பமயமாதல்",
    ta: "பவளக் காடு வெளுத்தால், கடல் வளம் சுருங்கும்.",
    translit: "Pavalak kaadu velutthaal, kadal valam surungum.",
    en: "When coral gardens bleach white, ocean wealth shrinks away.",
    sdg: "SDG 14"
  },

  // --- 5 Sharper Rhetorical Warnings (PRV-016 to PRV-020) ---
  {
    id: "PRV-016",
    num: 16,
    ch: "P02",
    topicEn: "Ocean Warming",
    topicTa: "கடல் வெப்பமயமாதல்",
    ta: "பூமியின் குளிர்சாதனமான கடலே கொதித்தால், உயிர்கள் எங்கே ஒதுங்கும்?",
    translit: "Boomiyin kulirsaadhanamaana kadale kodhitthaal, uyirgal enge odhungum?",
    en: "If Earth’s cooling ocean boils, where will life take shelter?",
    sdg: "SDG 14"
  },
  {
    id: "PRV-017",
    num: 17,
    ch: "P02",
    topicEn: "Ocean Warming",
    topicTa: "கடல் வெப்பமயமாதல்",
    ta: "மீன்கள் வாழும் கடலை வெந்நீராக்கினால், நாளை வலைக்கு என்ன மிஞ்சும்?",
    translit: "Meengal vaazhum kadalai venneeraakkinaal, naalai valaikku enna minjum?",
    en: "Boil the sea of fish, and what fills tomorrow’s nets?",
    sdg: "SDG 14"
  },
  {
    id: "PRV-018",
    num: 18,
    ch: "P02",
    topicEn: "Ocean Warming",
    topicTa: "கடல் வெப்பமயமாதல்",
    ta: "கடல் தன் பொறுமையை இழந்தால், கரை ஊர்களுக்குக் காவல் ஏது?",
    translit: "Kadal than porumaiyai izhandhaal, karai oorgalukkuk kaaval yedhu?",
    en: "If the ocean loses its patience, what protects coastal towns?",
    sdg: "SDG 14"
  },
  {
    id: "PRV-019",
    num: 19,
    ch: "P02",
    topicEn: "Ocean Warming",
    topicTa: "கடல் வெப்பமயமாதல்",
    ta: "நம் புகைக் கரியைக் கடல் எத்தனை காலம் விழுங்கும்?",
    translit: "Nam pugaik kariyaik kadal etthanai kaalam vizhungum?",
    en: "How long can the ocean keep swallowing our carbon heat?",
    sdg: "SDG 14"
  },
  {
    id: "PRV-020",
    num: 20,
    ch: "P02",
    topicEn: "Ocean Warming",
    topicTa: "கடல் வெப்பமயமாதல்",
    ta: "கொதிக்கும் கடலைக் குளிர வைக்க, நம் செயலை மாற்ற வேண்டாமா?",
    translit: "Kodhikkum kadalaik kulira vaikka, nam seyalai maatra vendaamaa?",
    en: "To cool a warming sea, shouldn’t we change our ways?",
    sdg: "SDG 14"
  },

// ==========================================================================
  // CHAPTER 3: CARBON FOOTPRINT (Phrases 21–30)
  // ==========================================================================

  // --- 5 Punchy Two-Line Contrasts (PRV-021 to PRV-025) ---
  {
    id: "PRV-021",
    num: 21,
    ch: "P03",
    topicEn: "Carbon Footprint",
    topicTa: "கார்பன் தடம்",
    ta: "மண் தடம் மழையில் கரையும்; கரித் தடம் வானில் தங்கும்.",
    translit: "Mann thadam mazhaiyil karaiyum; karith thadam vaanil thangum.",
    en: "Footprints in sand wash away; carbon footprints stay in the sky.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-022",
    num: 22,
    ch: "P03",
    topicEn: "Carbon Footprint",
    topicTa: "கார்பன் தடம்",
    ta: "நம் நடை குறைந்தால், பூமியின் சுமை குறையும்.",
    translit: "Nam nadai kuraindhaal, boomiyin sumai kuraiyum.",
    en: "Walk a little more, and the planet carries less.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-023",
    num: 23,
    ch: "P03",
    topicEn: "Carbon Footprint",
    topicTa: "கார்பன் தடம்",
    ta: "இன்றைய ஆடம்பரப் பயணம், நாளைய காற்றின் கடன்.",
    translit: "Indraiya aadambarap payanam, naalaiya kaatrin kadan.",
    en: "Today’s luxury ride becomes tomorrow’s carbon debt.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-024",
    num: 24,
    ch: "P03",
    topicEn: "Carbon Footprint",
    topicTa: "கார்பன் தடம்",
    ta: "மின்சாரம் மிச்சமானால், கரித் தடம் சுருங்கும்.",
    translit: "Minsaaram michamaanaal, karith thadam surungum.",
    en: "Save a spark of power, shrink your carbon mark.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-025",
    num: 25,
    ch: "P03",
    topicEn: "Carbon Footprint",
    topicTa: "கார்பன் தடம்",
    ta: "கரித் தடம் அழிக்க, பசுமை மரம் நடு.",
    translit: "Karith thadam azhikka, pasumai maram nadu.",
    en: "Plant a green tree to erase a carbon footprint.",
    sdg: "SDG 13"
  },

  // --- 5 Sharper Rhetorical Warnings (PRV-026 to PRV-030) ---
  {
    id: "PRV-026",
    num: 26,
    ch: "P03",
    topicEn: "Carbon Footprint",
    topicTa: "கார்பன் தடம்",
    ta: "கண் தெரியாத கரித் தடத்தால் பூமியை எத்தனை நாள் அழுத்துவாய்?",
    translit: "Kann theriyaadha karith thadatthaal boomiyai etthanai naal azhutthuvaay?",
    en: "How long will we crush the Earth with invisible footprints?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-027",
    num: 27,
    ch: "P03",
    topicEn: "Carbon Footprint",
    topicTa: "கார்பன் தடம்",
    ta: "தேவைக்கு மேல் எரித்தால், பூமிக்கு மூச்சு விட இடம் ஏது?",
    translit: "Thevaikku mel eritthaal, boomikku moochu vida idam yedhu?",
    en: "Burn more than you need, and where does Earth breathe?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-028",
    num: 28,
    ch: "P03",
    topicEn: "Carbon Footprint",
    topicTa: "கார்பன் தடம்",
    ta: "நம் ஒவ்வொரு வாங்குதலும் வானில் புகை எழுதினால், நாளை என்ன மிஞ்சும்?",
    translit: "Nam ovvoru vaangudhalum vaanil pugai ezhudhinaal, naalai enna minjum?",
    en: "If every purchase writes smoke in the sky, what survives?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-029",
    num: 29,
    ch: "P03",
    topicEn: "Carbon Footprint",
    topicTa: "கார்பன் தடம்",
    ta: "சிறிய அடிச்சுவடு தானே என்று அலட்சியம் செய்தால், மலை போல் குவியாதா?",
    translit: "Siriya adichuvadu thaane endru alatchiyam seydhaal, malai pol kuviyaadhaa?",
    en: "Ignore small carbon steps today, won't they pile into mountains?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-030",
    num: 30,
    ch: "P03",
    topicEn: "Carbon Footprint",
    topicTa: "கார்பன் தடம்",
    ta: "பூமியில் நம் தடம் பசுமையாய் இருக்க வேண்டுமா, கரியாய் இருக்க வேண்டுமா?",
    translit: "Boomiyil nam thadam pasumaiyaay irukka vendumaa, kariyaay irukka vendumaa?",
    en: "Should our mark on Earth stay green or turn black?",
    sdg: "SDG 13"
  },


// ==========================================================================
  // CHAPTER 4: GREENHOUSE GAS EMISSIONS (Phrases 31–40)
  // ==========================================================================

  // --- 5 Punchy Two-Line Contrasts with Heavy Rhyme & Green Thinking (PRV-031 to PRV-035) ---
  {
    id: "PRV-031",
    num: 31,
    ch: "P04",
    topicEn: "Greenhouse Gas Emissions",
    topicTa: "பசுமை இல்ல வாயு வெளியேற்றம்",
    ta: "கரிப் புகை வானில் கூடு கட்டும்; பசுமைச் செயல் சூடு வெட்டும்.",
    translit: "Karip pugai vaanil koodu kattum; pasumaich seyal soodu vettum.",
    en: "Carbon smoke builds a heat trap; green action cuts it down.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-032",
    num: 32,
    ch: "P04",
    topicEn: "Greenhouse Gas Emissions",
    topicTa: "பசுமை இல்ல வாயு வெளியேற்றம்",
    ta: "கரி எரித்தால் காற்று வேகும்; கதிர் பிடித்தால் பூமி வாழும்.",
    translit: "Kari eritthaal kaatru vegum; kadhir piditthaal boomi vaazhum.",
    en: "Burn fossil fuel, air scorches; harvest sunlight, Earth thrives.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-033",
    num: 33,
    ch: "P04",
    topicEn: "Greenhouse Gas Emissions",
    topicTa: "பசுமை இல்ல வாயு வெளியேற்றம்",
    ta: "நச்சு வாயு வானில் திரை போடும்; நட்ட மரம் அதைத் துடைத்துப் போடும்.",
    translit: "Nachu vaayu vaanil thirai podum; natta maram adhaith thudaitthup podum.",
    en: "Toxic gases draw a heat curtain; planted trees wipe it clean.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-034",
    num: 34,
    ch: "P04",
    topicEn: "Greenhouse Gas Emissions",
    topicTa: "பசுமை இல்ல வாயு வெளியேற்றம்",
    ta: "புகை வண்டி ஓடினால் வெப்பம் ஏறும்; மிதிவண்டி ஓடினால் பூமி ஆறும்.",
    translit: "Pugai vandi odinaal veppam erum; midhivandi odinaal boomi aarum.",
    en: "Engines roaring push heat higher; pedals spinning cool Earth down.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-035",
    num: 35,
    ch: "P04",
    topicEn: "Greenhouse Gas Emissions",
    topicTa: "பசுமை இல்ல வாயு வெளியேற்றம்",
    ta: "வெப்ப வாயு பூமியைச் சிறை பிடிக்கும்; பசுமை அறிவு விடுதலை கொடுக்கும்.",
    translit: "Veppa vaayu boomiyai sirai pidikkum; pasumai arivu vidudhalai kodukkum.",
    en: "Greenhouse gases trap Earth in prison; green wisdom sets it free.",
    sdg: "SDG 13"
  },

  // --- 5 Sharper Rhetorical Warnings (PRV-036 to PRV-040) ---
  {
    id: "PRV-036",
    num: 36,
    ch: "P04",
    topicEn: "Greenhouse Gas Emissions",
    topicTa: "பசுமை இல்ல வாயு வெளியேற்றம்",
    ta: "பூமியைப் புகைக் கூண்டில் அடைத்தால், உயிர்கள் எங்கே மூச்சு விடும்?",
    translit: "Boomiyaip pugaik koondil adaitthaal, uyirgal enge moochu vidum?",
    en: "Lock Earth inside a smoke cage, and where will life breathe?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-037",
    num: 37,
    ch: "P04",
    topicEn: "Greenhouse Gas Emissions",
    topicTa: "பசுமை இல்ல வாயு வெளியேற்றம்",
    ta: "ஆலைப் புகை வானை மறைத்தால், பகலிலும் வெளிச்சம் ஏது?",
    translit: "Aalaip pugai vaanai maraitthaal, pagalilum velicham yedhu?",
    en: "When factory smoke blots out the sky, what light remains?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-038",
    num: 38,
    ch: "P04",
    topicEn: "Greenhouse Gas Emissions",
    topicTa: "பசுமை இல்ல வாயு வெளியேற்றம்",
    ta: "கண்ணுக்குத் தெரியாத விஷ வாயுவை எத்தனை காலம் காற்றில் கலப்போம்?",
    translit: "Kannukkuth theriyaadha visha vaayuvai etthanai kaalam kaatril kalappom?",
    en: "How long will we keep mixing invisible poison into our air?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-039",
    num: 39,
    ch: "P04",
    topicEn: "Greenhouse Gas Emissions",
    topicTa: "பசுமை இல்ல வாயு வெளியேற்றம்",
    ta: "இன்றைய வசதிக்காக வானை நஞ்சாக்கினால், நாளைய தலைமுறை எங்கே வாழும்?",
    translit: "Indraiya vasadhikkaaga vaanai nanjaakkinaal, naalaiya thalaimurai enge vaazhum?",
    en: "Poison the sky for today's comfort, and where will children live?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-040",
    num: 40,
    ch: "P04",
    topicEn: "Greenhouse Gas Emissions",
    topicTa: "பசுமை இல்ல வாயு வெளியேற்றம்",
    ta: "புகை கக்கும் பழக்கத்தை நிறுத்தாவிட்டால், பூமியின் வெப்பம் எப்படி ஆறும்?",
    translit: "Pugai kakkum pazhakkatthai nirutthaavittaal, boomiyin veppam eppadi aarum?",
    en: "Unless we stop our smoking habits, how will Earth ever cool?",
    sdg: "SDG 13"
  },

// ==========================================================================
  // CHAPTER 5: AIR POLLUTION (Phrases 41–50)
  // ==========================================================================

  // --- 5 Punchy Two-Line Contrasts with Heavy Rhyme & Green Thinking (PRV-041 to PRV-045) ---
  {
    id: "PRV-041",
    num: 41,
    ch: "P05",
    topicEn: "Air Pollution",
    topicTa: "காற்று மாசுபாடு",
    ta: "புகை கக்கும் வண்டி மூச்சை அடைக்கும்; பசுமைச் செடி காற்றைத் துடைக்கும்.",
    translit: "Pugai kakkum vandi moochai adaikkum; pasumaich sedi kaatraith thudaikkum.",
    en: "Smoky engines choke our breath; green plants wipe air clean.",
    sdg: "SDG 11"
  },
  {
    id: "PRV-042",
    num: 42,
    ch: "P05",
    topicEn: "Air Pollution",
    topicTa: "காற்று மாசுபாடு",
    ta: "கரிப் புகை கலந்தால் காற்று நஞ்சாகும்; மரக் கிளை அசைந்தால் மூச்சு அமுதாகும்.",
    translit: "Karip pugai kalandhaal kaatru nanjaagum; marak kilai asaindhaal moochu amudhaagum.",
    en: "Mix smoke, air turns toxic; sway trees, breath turns nectar.",
    sdg: "SDG 11"
  },
  {
    id: "PRV-043",
    num: 43,
    ch: "P05",
    topicEn: "Air Pollution",
    topicTa: "காற்று மாசுபாடு",
    ta: "இயந்திரப் புகை நுரையீரலைச் சுடும்; இலைகளின் காற்று உயிரைத் தொடும்.",
    translit: "Iyandhirap pugai nuraiyeeralai sudum; ilaigalin kaatru uyiraith thodum.",
    en: "Machine smoke scorches the lungs; leaf-filtered breeze heals life.",
    sdg: "SDG 11"
  },
  {
    id: "PRV-044",
    num: 44,
    ch: "P05",
    topicEn: "Air Pollution",
    topicTa: "காற்று மாசுபாடு",
    ta: "பட்டாசுப் புகை பகலை மறைக்கும்; பசுமைப் பழக்கம் காற்றைக் காக்கும்.",
    translit: "Pattaasup pugai pagalai maraikkum; pasumaip pazhakkam kaatraik kaakkum.",
    en: "Firecracker smoke hides the day; green habits guard the air.",
    sdg: "SDG 11"
  },
  {
    id: "PRV-045",
    num: 45,
    ch: "P05",
    topicEn: "Air Pollution",
    topicTa: "காற்று மாசுபாடு",
    ta: "நச்சுப் புகை வானை மூடும்; நட்ட மரம் காற்றை மீட்கும்.",
    translit: "Nachup pugai vaanai moodum; natta maram kaatrai meetkum.",
    en: "Toxic smoke veils the sky; planted trees rescue the breeze.",
    sdg: "SDG 11"
  },

  // --- 5 Sharper Rhetorical Warnings (PRV-046 to PRV-050) ---
  {
    id: "PRV-046",
    num: 46,
    ch: "P05",
    topicEn: "Air Pollution",
    topicTa: "காற்று மாசுபாடு",
    ta: "சுவாசிக்கும் காற்றையே விஷமாக்கினால், உயிர் வாழ வேறு வழி ஏது?",
    translit: "Suvaasikkum kaatraiye vishamaakkinaal, uyir vaazha veru vazhi yedhu?",
    en: "Poison the very air we breathe, and what path remains?",
    sdg: "SDG 11"
  },
  {
    id: "PRV-047",
    num: 47,
    ch: "P05",
    topicEn: "Air Pollution",
    topicTa: "காற்று மாசுபாடு",
    ta: "பணம் சேர்க்கக் காற்றை மாசுபடுத்தினால், மூச்சு வாங்க என்ன கொடுப்பாய்?",
    translit: "Panam serkkak kaatrai maasupadutthinaal, moochu vaanga enna koduppaay?",
    en: "Pollute the air to pile up wealth, what buys breath?",
    sdg: "SDG 11"
  },
  {
    id: "PRV-048",
    num: 48,
    ch: "P05",
    topicEn: "Air Pollution",
    topicTa: "காற்று மாசுபாடு",
    ta: "முகக்கவசம் அணிந்து எத்தனை காலம் புகை நகரில் நடப்போம்?",
    translit: "Mugakkavasam anindhu etthanai kaalam pugai nagaril nadappom?",
    en: "How long will we walk through smoky cities behind masks?",
    sdg: "SDG 11"
  },
  {
    id: "PRV-049",
    num: 49,
    ch: "P05",
    topicEn: "Air Pollution",
    topicTa: "காற்று மாசுபாடு",
    ta: "குழந்தைகள் சுவாசிக்கும் காற்றில் கரி கலப்பது நியாயமா?",
    translit: "Kuzhandhaigal suvaasikkum kaatril kari kalappadhu niyaayamaa?",
    en: "Is it fair to mix soot into the air children breathe?",
    sdg: "SDG 11"
  },
  {
    id: "PRV-050",
    num: 50,
    ch: "P05",
    topicEn: "Air Pollution",
    topicTa: "காற்று மாசுபாடு",
    ta: "காற்றின் தூய்மையை இன்று காக்காவிட்டால், நாளை ஒரு மூச்சுக்கும் ஏங்க மாட்டோமா?",
    translit: "Kaatrin thooymaiyai indru kaakkaavittaal, naalai oru moochukkum enga maattomaa?",
    en: "Fail to guard clean air today, won't we gasp tomorrow?",
    sdg: "SDG 11"
  },


// ==========================================================================
  // CHAPTER 6: WATER POLLUTION (Phrases 51–60)
  // ==========================================================================

  // --- 5 Punchy Two-Line Contrasts with Heavy Rhyme & Green Thinking (PRV-051 to PRV-055) ---
  {
    id: "PRV-051",
    num: 51,
    ch: "P06",
    topicEn: "Water Pollution",
    topicTa: "நீர் மாசுபாடு",
    ta: "ஆற்றில் குப்பை கொட்டினால் நீர் நஞ்சாகும்; பசுமை காத்தால் குளம் அமுதாகும்.",
    translit: "Aatril kuppai kottinaal neer nanjaagum; pasumai kaatthaal kulam amudhaagum.",
    en: "Dump waste in rivers, water turns toxic; protect greenery, ponds stay nectar.",
    sdg: "SDG 6"
  },
  {
    id: "PRV-052",
    num: 52,
    ch: "P06",
    topicEn: "Water Pollution",
    topicTa: "நீர் மாசுபாடு",
    ta: "ஆலைக் கழிவு கலந்தால் மீன் மடியும்; தூய நீர் ஓடினால் உயிர் செழிக்கும்.",
    translit: "Aalaik kazhivu kalandhaal meen madiyum; thooya neer odinaal uyir sezhikkum.",
    en: "Mix factory waste, fish perish; flow clean water, life flourishes.",
    sdg: "SDG 6"
  },
  {
    id: "PRV-053",
    num: 53,
    ch: "P06",
    topicEn: "Water Pollution",
    topicTa: "நீர் மாசுபாடு",
    ta: "நெகிழி குளத்தில் விழுந்தால் நீரூற்று அடங்கும்; பசுமைப் பழக்கம் வளர்ந்தால் நீர்வளம் பெருகும்.",
    translit: "Negizhi kulatthil vizhundhaal neeroortru adangum; pasumaip pazhakkam valarndhaal neervalam perugum.",
    en: "Drop plastic in ponds, springs choke; grow green habits, water thrives.",
    sdg: "SDG 6"
  },
  {
    id: "PRV-054",
    num: 54,
    ch: "P06",
    topicEn: "Water Pollution",
    topicTa: "நீர் மாசுபாடு",
    ta: "விஷம் கலந்தால் ஊற்று நீர் கெடும்; பசுமை காத்தால் கிணற்று நீர் சுரக்கும்.",
    translit: "Visham kalandhaal oortru neer kedum; pasumai kaatthaal kinatru neer surakkum.",
    en: "Mix poison, groundwater spoils; guard greenery, pure wellsprings rise.",
    sdg: "SDG 6"
  },
  {
    id: "PRV-055",
    num: 55,
    ch: "P06",
    topicEn: "Water Pollution",
    topicTa: "நீர் மாசுபாடு",
    ta: "அழுக்கு நீர் நோய் விதைக்கும்; தூய நீர் நலம் கொடுக்கும்.",
    translit: "Azhukku neer noy vidhaikkum; thooya neer nalam kodukkum.",
    en: "Polluted water sows sickness; pure water harvests health.",
    sdg: "SDG 6"
  },

  // --- 5 Sharper Rhetorical Warnings (PRV-056 to PRV-060) ---
  {
    id: "PRV-056",
    num: 56,
    ch: "P06",
    topicEn: "Water Pollution",
    topicTa: "நீர் மாசுபாடு",
    ta: "தாகம் தீர்க்கும் நதியையே நஞ்சாக்கினால், உயிர் வாழ எங்கே நீர் தேடுவாய்?",
    translit: "Thaagam theerkkum nadhiyaiye nanjaakkinaal, uyir vaazha enge neer theduvaay?",
    en: "Poison the very river that quenches thirst, where else will you seek water?",
    sdg: "SDG 6"
  },
  {
    id: "PRV-057",
    num: 57,
    ch: "P06",
    topicEn: "Water Pollution",
    topicTa: "நீர் மாசுபாடு",
    ta: "கழிவுகளை ஆற்றில் கொட்டிவிட்டு, புனித நீர் என்று வணங்குவது நியாயமா?",
    translit: "Kazhivugalai aatril kottivittu, punidha neer endru vananguvadhu niyaayamaa?",
    en: "Dumping waste into rivers while calling their waters sacred—is that fair?",
    sdg: "SDG 6"
  },
  {
    id: "PRV-058",
    num: 58,
    ch: "P06",
    topicEn: "Water Pollution",
    topicTa: "நீர் மாசுபாடு",
    ta: "குளமும் ஏரியும் சாக்கடையானால், நாளைய தலைமுறைக்குக் குடிநீர் ஏது?",
    translit: "Kulamum yeriyum saakkadaiyaanaal, naalaiya thalaimuraikkuk kudineer yedhu?",
    en: "When ponds and lakes turn into sewers, what drinking water awaits tomorrow?",
    sdg: "SDG 6"
  },
  {
    id: "PRV-059",
    num: 59,
    ch: "P06",
    topicEn: "Water Pollution",
    topicTa: "நீர் மாசுபாடு",
    ta: "நெகிழியும் நஞ்சும் கலந்த நீரை மீன்கள் எத்தனை காலம் தாங்கும்?",
    translit: "Negizhiyum nanjum kalandha neerai meengal etthanai kaalam thaangum?",
    en: "How long can fish survive in waters choked with plastic and poison?",
    sdg: "SDG 6"
  },
  {
    id: "PRV-060",
    num: 60,
    ch: "P06",
    topicEn: "Water Pollution",
    topicTa: "நீர் மாசுபாடு",
    ta: "நீரின் தூய்மையை இன்று காக்காவிட்டால், நாளை பணத்தைக் கரைத்தா குடிப்போம்?",
    translit: "Neerin thooymaiyai indru kaakkaavittaal, naalai panatthaik karaitthaa kudippom?",
    en: "Fail to protect clean water today, will we dissolve money to drink tomorrow?",
    sdg: "SDG 6"
  },

// ==========================================================================
  // CHAPTER 7: MONSOON SHIFTS (Phrases 61–70)
  // ==========================================================================

  // --- 5 Punchy Two-Line Contrasts with Heavy Rhyme & Green Thinking (PRV-061 to PRV-065) ---
  {
    id: "PRV-061",
    num: 61,
    ch: "P07",
    topicEn: "Monsoon Shifts",
    topicTa: "பருவமழை மாற்றங்கள்",
    ta: "பசுமை குறைந்தால் பருவமழை விலகும்; மரங்கள் வளர்ந்தால் மேகம் இறங்கும்.",
    translit: "Pasumai kuraindhaal paruvamazhai vilagum; marangal valarndhaal megam irangum.",
    en: "Lose greenery, monsoons drift away; grow trees, rain clouds descend.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-062",
    num: 62,
    ch: "P07",
    topicEn: "Monsoon Shifts",
    topicTa: "பருவமழை மாற்றங்கள்",
    ta: "காலம் தவறிப் பெய்தால் பயிர் சாயும்; பருவம் அறிந்து பெய்தால் பயிர் வாழும்.",
    translit: "Kaalam thavarip peydhaal payir saayum; paruvam arindhu peydhaal paar vaazhum.",
    en: "Unseasonal rain fells the crops; timely monsoon feeds the world.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-063",
    num: 63,
    ch: "P07",
    topicEn: "Monsoon Shifts",
    topicTa: "பருவமழை மாற்றங்கள்",
    ta: "புகை வானை மறைத்தால் மழை திசை மாறும்; பசுமை பூமியைக் காத்தால் பருவம் சீராகும்.",
    translit: "Pugai vaanai maraitthaal mazhai dhisai maarum; pasumai boomiyaik kaatthaal paruvam seeraagum.",
    en: "Smoke clouds the sky and shifts the rain; greenery restores the seasons.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-064",
    num: 64,
    ch: "P07",
    topicEn: "Monsoon Shifts",
    topicTa: "பருவமழை மாற்றங்கள்",
    ta: "வெப்பம் ஏறினால் மழை நேரம் மாறும்; பசுமை சேர்ந்தால் பருவம் நேராகும்.",
    translit: "Veppam erinaal mazhai neram maarum; pasumai serndhaal paruvam neraagum.",
    en: "Rising heat scrambles rain schedules; growing greenery aligns the seasons.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-065",
    num: 65,
    ch: "P07",
    topicEn: "Monsoon Shifts",
    topicTa: "பருவமழை மாற்றங்கள்",
    ta: "இயற்கையை மதித்தால் மழை தவறாது; பேராசை கொண்டால் பருவம் நிலைக்காது.",
    translit: "Iyarkaiyai madhitthaal mazhai thavaraadhu; peraasai kondaal paruvam nilaikkaadhu.",
    en: "Respect nature, and rains never fail; choose greed, and seasons falter.",
    sdg: "SDG 13"
  },

  // --- 5 Sharper Rhetorical Warnings (PRV-066 to PRV-070) ---
  {
    id: "PRV-066",
    num: 66,
    ch: "P07",
    topicEn: "Monsoon Shifts",
    topicTa: "பருவமழை மாற்றங்கள்",
    ta: "பருவமழை தன் காலத்தை மறந்தால், உழவன் எதை நம்பி விதைப்பான்?",
    translit: "Paruvamazhai than kaalatthai marandhaal, uzhavan edhai nambi vidhaippaan?",
    en: "If the monsoon forgets its calendar, what hope guides the farmer’s seeds?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-067",
    num: 67,
    ch: "P07",
    topicEn: "Monsoon Shifts",
    topicTa: "பருவமழை மாற்றங்கள்",
    ta: "கோடையில் கொட்டி மழைக்காலத்தில் காய்ந்தால், அது இயற்கையின் எச்சரிக்கை இல்லையா?",
    translit: "Kodaiyil kotti mazhaikkaalatthil kaayndhaal, adhu iyarkaiyin echcharikkai illaiyaa?",
    en: "Downpours in summer and dryness in monsoon—isn’t that nature’s warning?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-068",
    num: 68,
    ch: "P07",
    topicEn: "Monsoon Shifts",
    topicTa: "பருவமழை மாற்றங்கள்",
    ta: "மேகத்தை அழைக்கும் மரங்களை வெட்டிவிட்டு, வானத்தைக் குறை சொல்வது நியாயமா?",
    translit: "Megatthai azhaikkum marangalai vettivittu, vaanatthaik kurai solvadhu niyaayamaa?",
    en: "Is it fair to blame the sky after felling trees that call the clouds?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-069",
    num: 69,
    ch: "P07",
    topicEn: "Monsoon Shifts",
    topicTa: "பருவமழை மாற்றங்கள்",
    ta: "பருவத்தின் சுழற்சி தடம் புரண்டால், நம் பசியாற்ற உணவு எங்கிருந்து வரும்?",
    translit: "Paruvatthin suzharchi thadam purandaal, nam pasiyaatra unavu engirundhu varum?",
    en: "If seasonal cycles derail, where will food come from to feed us?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-070",
    num: 70,
    ch: "P07",
    topicEn: "Monsoon Shifts",
    topicTa: "பருவமழை மாற்றங்கள்",
    ta: "பூமியின் வெப்பத்தை இன்று குறைக்காவிட்டால், பருவமழை மீண்டும் பழையபடி திரும்புமா?",
    translit: "Boomiyin veppatthai indru kuraikkaavittaal, paruvamazhai meendum pazhaiyabadi thirumbumaa?",
    en: "Unless we cool the Earth today, will monsoons ever return on time?",
    sdg: "SDG 13"
  },

// ==========================================================================
  // CHAPTER 8: CHANGING WEATHER PATTERNS (Phrases 71–80)
  // ==========================================================================

  // --- 5 Punchy Two-Line Contrasts with Heavy Rhyme & Green Thinking (PRV-071 to PRV-075) ---
  {
    id: "PRV-071",
    num: 71,
    ch: "P08",
    topicEn: "Changing Weather Patterns",
    topicTa: "மாறும் வானிலை போக்குகள்",
    ta: "மரம் வெட்டினால் வானிலை தடுமாறும்; மரம் நட்டால் இயற்கை சீராகும்.",
    translit: "Maram vettinaal vaanilai thadumaarum; maram nattaal iyarkai seeraagum.",
    en: "Cut trees and the weather stumbles; plant trees and nature steadies.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-072",
    num: 72,
    ch: "P08",
    topicEn: "Changing Weather Patterns",
    topicTa: "மாறும் வானிலை போக்குகள்",
    ta: "புகை ஏறினால் வானிலை தடம் புரளும்; பசுமை சேர்ந்தால் பருவம் நலம் பெறும்.",
    translit: "Pugai erinaal vaanilai thadam puralum; pasumai serndhaal paruvam nalam perum.",
    en: "Rise in smoke derails the weather; rise in green heals the climate.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-073",
    num: 73,
    ch: "P08",
    topicEn: "Changing Weather Patterns",
    topicTa: "மாறும் வானிலை போக்குகள்",
    ta: "காலை வெயிலும் மாலைப் புயலும் மிரட்டும்; பசுமைப் பழக்கம் பூமியைத் திருத்தும்.",
    translit: "Kaalai veyilum maalaip puyalum mirattum; pasumaip pazhakkam boomiyaith thirutthum.",
    en: "Morning sun and evening storms rattle us; green habits steady the Earth.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-074",
    num: 74,
    ch: "P08",
    topicEn: "Changing Weather Patterns",
    topicTa: "மாறும் வானிலை போக்குகள்",
    ta: "இயற்கை விதி மீறினால் வானிலை குழம்பும்; பசுமை வழி நடந்தால் பூமி திரும்பும்.",
    translit: "Iyarkai vidhi meerinaal vaanilai kuzhambum; pasumai vazhi nadandhaal boomi thirumbum.",
    en: "Break nature's laws and weather confuses; walk green paths and Earth recovers.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-075",
    num: 75,
    ch: "P08",
    topicEn: "Changing Weather Patterns",
    topicTa: "மாறும் வானிலை போக்குகள்",
    ta: "கான்கிரீட் காட்டில் வானிலை சீறும்; பசுமைத் தோட்டத்தில் தென்றல் வீசும்.",
    translit: "Kaankreet kaattil vaanilai seerum; pasumaith thottatthil thendral veesum.",
    en: "In concrete jungles, weather rages; in green gardens, cool breezes blow.",
    sdg: "SDG 13"
  },

  // --- 5 Sharper Rhetorical Warnings (PRV-076 to PRV-080) ---
  {
    id: "PRV-076",
    num: 76,
    ch: "P08",
    topicEn: "Changing Weather Patterns",
    topicTa: "மாறும் வானிலை போக்குகள்",
    ta: "ஒரே நாளில் கோடையும் மழையும் மாறினால், பூமியின் குழப்பம் புரியவில்லையா?",
    translit: "Ore naalil kodaiyum mazhaiyum maarinaal, boomiyin kuzhappam puriyavillaiyaa?",
    en: "When summer and rain trade places in a single day, don't you see Earth's distress?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-077",
    num: 77,
    ch: "P08",
    topicEn: "Changing Weather Patterns",
    topicTa: "மாறும் வானிலை போக்குகள்",
    ta: "கணிக்க முடியாத வானிலைக்கு நடுவே, நாளைய பயிரை எப்படி நம்புவோம்?",
    translit: "Kanikka mudiyaadha vaanilaikku naduve, naalaiya payirai eppadi nambuvom?",
    en: "Amid unpredictable weather swings, how do we trust tomorrow's harvest?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-078",
    num: 78,
    ch: "P08",
    topicEn: "Changing Weather Patterns",
    topicTa: "மாறும் வானிலை போக்குகள்",
    ta: "பூமியின் சமநிலையைச் சிதைத்துவிட்டு, அமைதியான வானிலையை எதிர்பார்ப்பது நியாயமா?",
    translit: "Boomiyin samanilaiyaich sidhaitthuvittu, amaidhiyaana vaanilaiyai edhirpaarppadhu niyaayamaa?",
    en: "After shattering Earth's balance, is it fair to expect calm skies?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-079",
    num: 79,
    ch: "P08",
    topicEn: "Changing Weather Patterns",
    topicTa: "மாறும் வானிலை போக்குகள்",
    ta: "திடீர் புயலும் திடீர் வெயிலும் எச்சரித்தும், நம் பழக்கம் ஏன் மாறவில்லை?",
    translit: "Thideer puyalum thideer veyilum echcharitthum, nam pazhakkam yen maaravillai?",
    en: "Even as sudden storms and sudden heat warn us, why haven't our habits changed?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-080",
    num: 80,
    ch: "P08",
    topicEn: "Changing Weather Patterns",
    topicTa: "மாறும் வானிலை போக்குகள்",
    ta: "வானிலை தன் நிதானத்தை இழந்தால், மனிதன் எங்கே பாதுகாப்பாய் வாழ்வான்?",
    translit: "Vaanilai than nidhaanatthai izhandhaal, manidhan enge paadhugaappaay vaazhvaan?",
    en: "If the weather loses its steadiness, where can humanity live in safety?",
    sdg: "SDG 13"
  },


// ==========================================================================
  // CHAPTER 9: EXTREME HEAT (Phrases 81–90)
  // ==========================================================================

  // --- 5 Punchy Two-Line Contrasts with Heavy Rhyme & Green Thinking (PRV-081 to PRV-085) ---
  {
    id: "PRV-081",
    num: 81,
    ch: "P09",
    topicEn: "Extreme Heat",
    topicTa: "அதீத வெப்பம்",
    ta: "மரத்தை வெட்டினால் வெயில் சுடும்; மண்ணில் நட்டால் நிழல் தரும்.",
    translit: "Maratthai vettinaal veyil sudum; mannil nattaal nizhal tharum.",
    en: "Fell a tree, the sun scorches; plant one, cool shade shelters.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-082",
    num: 82,
    ch: "P09",
    topicEn: "Extreme Heat",
    topicTa: "அதீத வெப்பம்",
    ta: "தார்ச் சாலை அனல் கக்கும்; பசுமைச் சோலை குளிர் கொடுக்கும்.",
    translit: "Thaarch saalai anal kakkum; pasumaich solai kulir kodukkum.",
    en: "Tar roads breathe blazing heat; green groves gift cool relief.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-083",
    num: 83,
    ch: "P09",
    topicEn: "Extreme Heat",
    topicTa: "அதீத வெப்பம்",
    ta: "இயந்திரக் குளிர் வெளியில் அனல் விடும்; இயற்கைப் பசுமை பூமிக்கே நிழல் தரும்.",
    translit: "Iyandhirak kulir veliyil anal vidum; iyarkaip pasumai boomikke nizhal tharum.",
    en: "Machine cooling heats the outdoors; green nature cools the Earth.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-084",
    num: 84,
    ch: "P09",
    topicEn: "Extreme Heat",
    topicTa: "அதீத வெப்பம்",
    ta: "கரி எரித்தால் கோடை தீயாகும்; செடி வளர்த்தால் தென்றல் தாலாட்டும்.",
    translit: "Kari eritthaal kodai theeyaagum; sedi valartthaal thendral thaalaattum.",
    en: "Burn carbon, summer turns to fire; grow green, breezes soothe.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-085",
    num: 85,
    ch: "P09",
    topicEn: "Extreme Heat",
    topicTa: "அதீத வெப்பம்",
    ta: "மொட்டை மாடி வெப்பம் சேர்க்கும்; பசுமைத் தோட்டம் குளிர்ச்சி காக்கும்.",
    translit: "Mottai maadi veppam serkkum; pasumaith thottam kulirchi kaakkum.",
    en: "Bare roofs trap scorching heat; green gardens guard cool air.",
    sdg: "SDG 13"
  },

  // --- 5 Sharper Rhetorical Warnings (PRV-086 to PRV-090) ---
  {
    id: "PRV-086",
    num: 86,
    ch: "P09",
    topicEn: "Extreme Heat",
    topicTa: "அதீத வெப்பம்",
    ta: "பகல் வெயிலில் பறவை கூட மயங்கி விழுந்தால், மனிதன் எங்கே ஒளிவான்?",
    translit: "Pagal veyilil paravai kooda mayangi vizhundhaal, manidhan enge olivaan?",
    en: "When birds faint in midday heat, where will humans hide?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-087",
    num: 87,
    ch: "P09",
    topicEn: "Extreme Heat",
    topicTa: "அதீத வெப்பம்",
    ta: "நிழல் தரும் மரங்களை அழித்துவிட்டு, வெப்ப அலைக்கு அஞ்சுவதில் பயன் ஏது?",
    translit: "Nizhal tharum marangalai azhitthuvittu, veppa alaikku anjuvadhil payan yedhu?",
    en: "Why fear heatwaves after felling the trees that gave shade?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-088",
    num: 88,
    ch: "P09",
    topicEn: "Extreme Heat",
    topicTa: "அதீத வெப்பம்",
    ta: "மண் தரையைக் கான்கிரீட்டால் மூடினால், பூமியின் சூடு எப்படித் தணியும்?",
    translit: "Mann tharaiyaik kaankreettaal moodinaal, boomiyin soodu eppadith thaniyum?",
    en: "Seal the soil in concrete, how will Earth ever cool?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-089",
    num: 89,
    ch: "P09",
    topicEn: "Extreme Heat",
    topicTa: "அதீத வெப்பம்",
    ta: "கோடை வெப்பம் உயிரைக் குடிக்கும் முன், பசுமை விதைக்க வேண்டாமா?",
    translit: "Kodai veppam uyiraik kudikkum mun, pasumai vidhaikka vendaamaa?",
    en: "Before extreme heat claims lives, shouldn't we sow green seeds?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-090",
    num: 90,
    ch: "P09",
    topicEn: "Extreme Heat",
    topicTa: "அதீத வெப்பம்",
    ta: "பூமி அனல் காடாக மாறினால், பணம் கொடுத்து நிழல் வாங்க முடியுமா?",
    translit: "Boomi anal kaadaaga maarinaal, panam kodutthu nizhal vaanga mudiyumaa?",
    en: "If Earth turns to fire, can money ever buy shade?",
    sdg: "SDG 13"
  },


// ==========================================================================
  // CHAPTER 10: FLOODS & DROUGHTS (Phrases 91–100)
  // ==========================================================================

  // --- 5 Punchy Two-Line Contrasts with Heavy Rhyme & Green Thinking (PRV-091 to PRV-095) ---
  {
    id: "PRV-091",
    num: 91,
    ch: "P10",
    topicEn: "Floods & Droughts",
    topicTa: "வெள்ளமும் வறட்சியும்",
    ta: "ஏரியை அழித்தால் வெள்ளம் பெருகும்; மரத்தை வளர்த்தால் வறட்சி விலகும்.",
    translit: "Eriyai azhitthaal vellam perugum; maratthai valartthaal varatchi vilagum.",
    en: "Destroy lakes and floods surge; grow trees and droughts fade.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-092",
    num: 92,
    ch: "P10",
    topicEn: "Floods & Droughts",
    topicTa: "வெள்ளமும் வறட்சியும்",
    ta: "நீர் வழி அடைத்தால் வெள்ளம் சீறும்; பசுமை காத்தால் வறட்சி ஆறும்.",
    translit: "Neer vazhi adaitthaal vellam seerum; pasumai kaatthaal varatchi aarum.",
    en: "Block water's path, floods rage; guard greenery, droughts ease.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-093",
    num: 93,
    ch: "P10",
    topicEn: "Floods & Droughts",
    topicTa: "வெள்ளமும் வறட்சியும்",
    ta: "மழைநீரைச் சேமித்தால் வறட்சி தோற்கும்; பசுமை வேர் பிடித்தால் வெள்ளம் நிற்கும்.",
    translit: "Mazhaineeraich semitthaal varatchi thorkum; pasumai ver piditthaal vellam nirkum.",
    en: "Harvest rain and drought loses; anchor roots and floods stop.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-094",
    num: 94,
    ch: "P10",
    topicEn: "Floods & Droughts",
    topicTa: "வெள்ளமும் வறட்சியும்",
    ta: "மலைக் காடு அழிந்தால் வெள்ளம் பாயும்; பசுமை காடு வளர்ந்தால் வறட்சி சாயும்.",
    translit: "Malaik kaadu azhindhaal vellam paayum; pasumai kaadu valarndhaal varatchi saayum.",
    en: "Clear hill forests, floods rush; grow green forests, droughts fall.",
    sdg: "SDG 13"
  },
  {
    id: "PRV-095",
    num: 95,
    ch: "P10",
    topicEn: "Floods & Droughts",
    topicTa: "வெள்ளமும் வறட்சியும்",
    ta: "இயற்கையைச் சிதைத்தால் வெள்ளமும் வறட்சியும்; பசுமையை விதைத்தால் வளமும் மகிழ்ச்சியும்.",
    translit: "Iyarkaiyaich sidhaitthaal vellamum varatchiyum; pasumaiyai vidhaitthaal valamum magizhchiyum.",
    en: "Harm nature, reap floods and drought; sow green, reap abundance.",
    sdg: "SDG 13"
  },

  // --- 5 Sharper Rhetorical Warnings (PRV-096 to PRV-100) ---
  {
    id: "PRV-096",
    num: 96,
    ch: "P10",
    topicEn: "Floods & Droughts",
    topicTa: "வெள்ளமும் வறட்சியும்",
    ta: "ஏரி குளங்களை ஆக்கிரமித்துவிட்டு, வெள்ளத்திற்கும் வறட்சிக்கும் அழுவதில் அர்த்தம் ஏது?",
    translit: "Eri kulangalai aakkiramitthuvittu, vellatthirkum varatchikkum azhuvadhil arttham yedhu?",
    en: "Encroach on lakes, then why cry over floods and drought?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-097",
    num: 97,
    ch: "P10",
    topicEn: "Floods & Droughts",
    topicTa: "வெள்ளமும் வறட்சியும்",
    ta: "மழைக்கால வெள்ளத்தைச் சேமிக்க மறந்தால், கோடை வறட்சியில் தாகம் தீர்ப்பது யார்?",
    translit: "Mazhaikkaala vellatthaich semikka marandhaal, kodai varatchiyil thaagam theerppadhu yaar?",
    en: "Waste monsoon floodwaters today, who quenches summer drought thirst?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-098",
    num: 98,
    ch: "P10",
    topicEn: "Floods & Droughts",
    topicTa: "வெள்ளமும் வறட்சியும்",
    ta: "மண்ணைப் பிடிக்கும் மரங்களை வெட்டிவிட்டு, வெள்ளத்தையும் வறட்சியையும் தடுக்க முடியுமா?",
    translit: "Mannaip pidikkum marangalai vettivittu, vellatthaiyum varatchiyaiyum thadukka mudiyumaa?",
    en: "Fell soil-binding trees, can we ever stop floods or drought?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-099",
    num: 99,
    ch: "P10",
    topicEn: "Floods & Droughts",
    topicTa: "வெள்ளமும் வறட்சியும்",
    ta: "ஒரே ஊர் மழையில் மூழ்கி வெயிலில் காய்ந்தால், பூமியின் எச்சரிக்கை புரியவில்லையா?",
    translit: "Ore oor mazhaiyil moozhgi veyilil kaayndhaal, boomiyin echcharikkai puriyavillaiyaa?",
    en: "When one town drowns then parches, isn't Earth's warning clear?",
    sdg: "SDG 13"
  },
  {
    id: "PRV-100",
    num: 100,
    ch: "P10",
    topicEn: "Floods & Droughts",
    topicTa: "வெள்ளமும் வறட்சியும்",
    ta: "வெள்ளமும் வறட்சியும் மாறி மாறித் தாக்கும் முன், பசுமைச் சிந்தனைக்கு மாற வேண்டாமா?",
    translit: "Vellamum varatchiyum maari maarith thaakkum mun, pasumaich sindhanaikku maara vendaamaa?",
    en: "Before floods and droughts strike again, shouldn't we think green?",
    sdg: "SDG 13"
  }

  

];
