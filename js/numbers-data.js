// ============================================================================
// THINK GREEN, THEN SKILL GREEN — PLANET IN ONE NUMBER (js/numbers-data.js)
// Less-talked, eye-opening statistics designed to awaken green thinking.
// HOW TO ADD / EDIT / DELETE:
//   - To add a theme: add an object to NUMBER_THEMES.
//   - To add a stat card: paste an object inside NUMBER_CARDS with matching `theme`.
//   - Each theme renders best with 7 cards in our asymmetrical Bento grid:
//       Row 1: 2 cards (wide + compact)
//       Row 2: 3 equal cards
//       Row 3: 2 balanced cards
// ============================================================================

const NUMBER_THEMES = [
  {
    id: "OCEAN",
    titlePrefix: "OCEAN IN",
    titleAccent: "ONE NUMBER",
    titleTa: "ஒற்றை எண்ணில் கடல் உண்மைகள்",
    subtitleEn: "7 single statistics that flip how we see our blue planet.",
    subtitleTa: "நீலப் பூமியைப் பார்க்கும் நம் பார்வையைப் புரட்டிப்போடும் 7 அறியப்படாத கடல் எண்கள்.",
    relatedChapter: "CH03",
    relatedChapterLabel: "CH03 · Ocean Under Stress",
    sdg: "SDG 14"
  },
  {
    id: "WATER",
    titlePrefix: "WATER IN",
    titleAccent: "ONE NUMBER",
    titleTa: "ஒற்றை எண்ணில் நீர் நெருக்கடி",
    subtitleEn: "7 hidden freshwater numbers behind every tap, plate, and shirt.",
    subtitleTa: "ஒவ்வொரு குழாய், தட்டு, ஆடைக்குப் பின்னும் ஒளிந்திருக்கும் 7 நீர் உண்மைகள்.",
    relatedChapter: "CH05",
    relatedChapterLabel: "CH05 · Water Crisis & Drought",
    sdg: "SDG 6"
  },
{
    id: "HEAT",
    titlePrefix: "GLOBAL WARMING IN",
    titleAccent: "ONE NUMBER",
    titleTa: "ஒற்றை எண்ணில் புவி வெப்பமயமாதல்",
    subtitleEn: "7 single statistics that flip how we see a warming planet.",
    subtitleTa: "சூடாகும் பூமியைப் பார்க்கும் நம் பார்வையைப் புரட்டிப்போடும் 7 அறிவியல் எண்கள்.",
    relatedChapter: "CH02",
    relatedChapterLabel: "CH02 · Global Warming & Heatwaves",
    sdg: "SDG 13"
  },
{
    id: "SOIL",
    titlePrefix: "SOIL & LIFE IN",
    titleAccent: "ONE NUMBER",
    titleTa: "ஒற்றை எண்ணில் மண்ணும் உயிர்ப்பன்மையும்",
    subtitleEn: "7 overlooked numbers from living topsoil, forests, and pollinators.",
    subtitleTa: "வளமான மேல்மண், காடுகள், மகரந்தத் தூதர்கள் சொல்லும் 7 ஆச்சரிய எண்கள்.",
    relatedChapter: "CH09",
    relatedChapterLabel: "CH09 · Nature Under Pressure",
    sdg: "SDG 15"
  },
  {
    id: "WASTE",
    titlePrefix: "WASTE IN",
    titleAccent: "ONE NUMBER",
    titleTa: "ஒற்றை எண்ணில் கழிவும் நுகர்வும்",
    subtitleEn: "7 stark numbers that expose the hidden cost of throwaway habits.",
    subtitleTa: "ஒருமுறைப் பயன்பாட்டுப் பழக்கத்தின் மறைமுக விலையைக் காட்டும் 7 எண்கள்.",
    relatedChapter: "CH11",
    relatedChapterLabel: "CH11 · Consumption & Waste",
    sdg: "SDG 12"
  },
  {
    id: "LOCAL",
    titlePrefix: "TAMIL NADU IN",
    titleAccent: "ONE NUMBER",
    titleTa: "ஒற்றை எண்ணில் தமிழ்நாடும் இயற்கையும்",
    subtitleEn: "7 local coastal, tank, and ecological numbers right around our homes.",
    subtitleTa: "நம் கடற்கரை, ஏரிகள், உள்ளூர் சூழல் குறித்து நாம் அறிய வேண்டிய 7 எண்கள்.",
    relatedChapter: "CH13",
    relatedChapterLabel: "CH13 · School-First Local Literacy",
    sdg: "SDG 11"
  }
];

const NUMBER_CARDS = [
  // ==========================================================================
  // THEME 01: OCEAN IN ONE NUMBER (7 Cards Live)
  // ==========================================================================
  {
    id: "NUM-OCEAN-01",
    theme: "OCEAN",
    stat: "91%",
    titleEn: "The Heat Sponge",
    titleTa: "வெப்பத்தைத் தாங்கும் கடல்",
    hookEn: "Industrial activity didn't just warm our air—it warmed our seas.",
    hookTa: "தொழில்மயம் நம் காற்றை மட்டும் சூடாக்கவில்லை—கடலையும் சூடாக்கியுள்ளது.",
    detailEn:
      "Over 90% of the excess heat trapped in Earth's atmosphere by human emissions is sitting inside the ocean right now. Without the seas absorbing it, continental surface temperatures would be lethal.",
    detailTa:
      "மனித செயல்பாடுகளால் பூமியில் தேங்கும் கூடுதல் வெப்பத்தில் 90 சதவீதத்திற்கும் மேல் தற்போது கடலுக்குள்ளேயே சேமிக்கப்பட்டுள்ளது. கடல் இதை உள்வாங்காமல் போயிருந்தால், நிலப்பரப்பு வெப்பம் உயிர்கள் வாழ முடியாத அளவுக்கு உயர்ந்திருக்கும்.",
    sdg: "SDG 14",
    chapter: "CH03"
  },
  {
    id: "NUM-OCEAN-02",
    theme: "OCEAN",
    stat: "~50%",
    titleEn: "The Invisible Lungs",
    titleTa: "கண்ணுக்குத் தெரியாத நுரையீரல்",
    hookEn: "Every second breath you take comes from the sea, not trees.",
    hookTa: "நாம் சுவாசிக்கும் ஒவ்வொரு இரண்டாவது மூச்சும் மரங்களில் இருந்து அல்ல—கடலிலிருந்து வருகிறது.",
    detailEn:
      "Microscopic marine algae called phytoplankton generate half of Earth's oxygen. The 'lungs of the planet' aren't rainforests alone—they are floating micro-organisms in the surface ocean.",
    detailTa:
      "ஃபைட்டோபிளாங்க்டன் என்ற நுண்ணிய கடல் பாசிகள் பூமியின் பாதி ஆக்சிஜனை உருவாக்குகின்றன. பூமியின் நுரையீரல் என்பது காடுகள் மட்டுமல்ல—கடலின் மேற்பரப்பில் மிதக்கும் இந்த நுண்ணுயிரிகளும் தான்.",
    sdg: "SDG 14",
    chapter: "CH03"
  },
  {
    id: "NUM-OCEAN-03",
    theme: "OCEAN",
    stat: "99%",
    titleEn: "The True Biosphere",
    titleTa: "உண்மையான உயிர்க்கோளம்",
    hookEn: "Earth isn't a land world with ocean—it's an ocean world with margins.",
    hookTa: "பூமி கடல் கொண்ட நில உலகம் அல்ல—சிறு கரைகளைக் கொண்ட கடல் உலகம்.",
    detailEn:
      "Because life exists 3-dimensionally throughout miles of ocean depth, 99% of all habitable space on Earth is underwater. Humans and terrestrial life survive on a tiny 1% surface crust.",
    detailTa:
      "பல மைல் ஆழம் வரை கடலில் உயிர்கள் வாழ்வதால், பூமியின் வாழத்தகுந்த இடத்தில் 99% நீருக்கடியிலேயே உள்ளது. மனிதர்களும் நில உயிர்களும் வெறும் 1% நில மேற்பரப்பிலேயே வாழ்கிறோம்.",
    sdg: "SDG 14",
    chapter: "CH03"
  },
  {
    id: "NUM-OCEAN-04",
    theme: "OCEAN",
    stat: "1,000x",
    titleEn: "Crushing Reality",
    titleTa: "ஆழ்கடல் அழுத்த அதிசயம்",
    hookEn: "At the abyssal seafloor, pressure feels like an elephant standing on your thumb.",
    hookTa: "ஆழ்கடல் தரையில் அழுத்தம் என்பது உங்கள் கட்டைவிரலில் ஒரு யானை நிற்பது போல் இருக்கும்.",
    detailEn:
      "Pressure at the deepest point reaches 1,000 atmospheres (~8 tons per sq inch). Yet deep-sea life thrives without air pockets, using fluid-filled cellular systems to resist being crushed.",
    detailTa:
      "கடலின் மிக ஆழமான பகுதியில் அழுத்தம் 1,000 மடங்கு அதிகம். ஆனாலும் காற்றுப் பைகள் இன்றி திரவம் நிறைந்த செல்களுடன் ஆழ்கடல் உயிரினங்கள் அங்கும் செழித்து வாழ்கின்றன.",
    sdg: "SDG 14",
    chapter: "CH03"
  },
  {
    id: "NUM-OCEAN-05",
    theme: "OCEAN",
    stat: "1,000 Yrs",
    titleEn: "Deep Time Travel",
    titleTa: "ஆயிரம் ஆண்டு கடல் பயணம்",
    hookEn: "A single droplet of water takes a millennium to travel the globe.",
    hookTa: "ஒரு துளி கடல் நீர் உலகின் அனைத்துக் கடல்களையும் சுற்றி வர ஆயிரம் ஆண்டுகள் ஆகும்.",
    detailEn:
      "Driven by salt and temperature, the global ocean conveyor belt loops through all four oceans. Water sinking near Greenland today won't finish its deep circuit until the 31st century.",
    detailTa:
      "உப்பு மற்றும் வெப்ப மாற்றத்தால் இயங்கும் கடல் நீரோட்டம் உலகம் முழுக்கப் பயணிக்கிறது. இன்று கிரீன்லாந்து அருகே மூழ்கும் நீர் தன் சுற்றை முடிக்க 31-ஆம் நூற்றாண்டு ஆகும்.",
    sdg: "SDG 13",
    chapter: "CH03"
  },
  {
    id: "NUM-OCEAN-06",
    theme: "OCEAN",
    stat: "< 0.05%",
    titleEn: "The Unknown Frontier",
    titleTa: "அறியப்படாத ஆழ்கடல் உலகம்",
    hookEn: "We have better optical maps of Mars than our own seabed.",
    hookTa: "நம் கடல் தரையை விடச் செவ்வாய் கிரகத்தின் வரைபடமே நம்மிடம் தெளிவாக உள்ளது.",
    detailEn:
      "Satellites use radar to give us a blurry outline, but humans have laid direct visual eyes on less than 0.05% of the ocean floor. Most of our planet's landscape remains completely unseen.",
    detailTa:
      "செயற்கைக்கோள் ரேடார் மூலம் மங்கலான வடிவம் தெரிந்தாலும், கடல் தரையில் 0.05 சதவீதத்திற்கும் குறைவான பகுதியையே மனிதர்கள் நேரில் பார்த்துள்ளனர்.",
    sdg: "SDG 14",
    chapter: "CH03"
  },
  {
    id: "NUM-OCEAN-07",
    theme: "OCEAN",
    stat: "20M Tons",
    titleEn: "Unreachable Wealth",
    titleTa: "எட்டாத கடல் செல்வம்",
    hookEn: "There is enough gold floating in the ocean to make every human rich.",
    hookTa: "கடல் நீரில் கரைந்துள்ள தங்கத்தை எடுத்தால் உலக மக்கள் அனைவருக்கும் பகிர்ந்து கொடுக்கலாம்.",
    detailEn:
      "Dissolved gold makes up just ~0.00000001% of seawater. Yet across the entire ocean, that equals ~20 million tons of solid gold—roughly 5 pounds for every person on Earth, completely unextractable.",
    detailTa:
      "கடல் நீரில் மிக நுண்ணிய அளவில் கரைந்துள்ள தங்கம் மொத்தமாக சுமார் 2 கோடி டன் ஆகும். ஆனால் அதைப் பிரித்தெடுக்க முடியாது—கடலின் உண்மைச் செல்வம் தங்கம் அல்ல, அதன் உயிர்ப்பன்மை தான்.",
    sdg: "SDG 14",
    chapter: "CH03"
  },


// ==========================================================================
  // THEME 02: WATER IN ONE NUMBER (7 Cards Live)
  // ==========================================================================
  {
    id: "NUM-WATER-01",
    theme: "WATER",
    stat: "0.006%",
    titleEn: "The Razor-Thin Ribbon",
    titleTa: "ஆறுகளின் நுண்ணிய பங்கு",
    hookEn: "Human civilization grew along rivers—yet all rivers combined hold just 0.006% of Earth's freshwater.",
    hookTa: "மனித நாகரிகங்கள் அனைத்தும் ஆறுகளைச் சுற்றியே வளர்ந்தன—ஆனால் அவை பூமியின் நன்னீரில் வெறும் 0.006% மட்டுமே.",
    detailEn:
      "Only 2.5% of Earth's water is fresh, and almost all of it is locked in ice caps (68.7%) or underground (30.1%). The flowing rivers we depend on every day make up a tiny 0.0002% of all water on the planet.",
    detailTa:
      "பூமியின் மொத்த நீரில் 2.5% மட்டுமே நன்னீர்; அதிலும் 68.7% பனிப்பாறைகளிலும் 30.1% நிலத்தடியிலும் உள்ளது. நாம் அன்றாடம் நம்பியிருக்கும் உலகின் அனைத்து ஆறுகளும் சேர்ந்து பூமியின் மொத்த நீரில் 0.0002% மட்டுமே.",
    sdg: "SDG 6",
    chapter: "CH05"
  },
  {
    id: "NUM-WATER-02",
    theme: "WATER",
    stat: "99%",
    titleEn: "The Invisible Vault",
    titleTa: "கண்ணுக்குத் தெரியாத நீர்க்களஞ்சியம்",
    hookEn: "99% of all liquid freshwater on Earth is hidden beneath our feet, not flowing on the surface.",
    hookTa: "பூமியில் திரவ நிலையில் உள்ள நன்னீரில் 99% நம் கால்களுக்குக் கீழே மறைந்துள்ளது.",
    detailEn:
      "While lakes and rivers are what we see, almost all of Earth's unfrozen freshwater sits underground in aquifers. Groundwater supplies roughly a quarter of all water withdrawn by humanity—yet we rarely notice it until wells run dry.",
    detailTa:
      "ஆறுகளும் ஏரிகளும் நம் கண்ணுக்குத் தெரிந்தாலும், உலகின் திரவ நன்னீரின் பெரும்பகுதி நிலத்தடி நீராகவே சேமிக்கப்பட்டுள்ளது. மனிதர்கள் பயன்படுத்தும் மொத்த நீரில் கால் பங்கு இந்த மறைந்திருக்கும் சேமிப்பிலிருந்தே எடுக்கப்படுகிறது.",
    sdg: "SDG 6",
    chapter: "CH05"
  },
  {
    id: "NUM-WATER-03",
    theme: "WATER",
    stat: "72%",
    titleEn: "The Water You Eat",
    titleTa: "நாம் உண்ணும் நீர்",
    hookEn: "Far more water enters your life through your dinner plate than through your drinking glass.",
    hookTa: "நாம் குடிக்கும் நீரை விட, நம் உணவுத் தட்டில் மறைந்திருக்கும் நீரே பல மடங்கு அதிகம்.",
    detailEn:
      "Agriculture accounts for 72% of all global freshwater withdrawals, dwarfing domestic and industrial use combined. Every spoonful of wasted food silently throws away the irrigation water that grew it.",
    detailTa:
      "உலகளவில் எடுக்கப்படும் மொத்த நன்னீரில் 72% விவசாயத்திற்கே செல்கிறது. வீட்டுக் குழாய்களில் நாம் சேமிக்கும் நீரைப் போலவே, உணவை வீணாக்காமல் இருப்பதும் நீரைக் காக்கும் மிகப்பெரிய செயலாகும்.",
    sdg: "SDG 6",
    chapter: "CH05"
  },
  {
    id: "NUM-WATER-04",
    theme: "WATER",
    stat: "2,700 L",
    titleEn: "The Thirsty Shirt",
    titleTa: "ஒரு சட்டையின் நீர்த்தடம்",
    hookEn: "One cotton T-shirt carries roughly as much water as a person drinks in two and a half years.",
    hookTa: "நீங்கள் அணியும் ஒரு பருத்திச் சட்டையை உருவாக்க ஒரு மனிதர் இரண்டரை ஆண்டுகள் குடிக்கும் அளவு நீர் தேவைப்படுகிறது.",
    detailEn:
      "Combining rainfall, irrigation, and the water needed to dilute dyeing pollution, a standard 250-gram cotton shirt averages ~2,700 liters of water from field to fabric. Wearing clothes longer is one of the simplest ways to save water.",
    detailTa:
      "பருத்தி விளைச்சலுக்கான மழைநீர், பாசன நீர் மற்றும் சாயக் கழிவுகளைச் சமப்படுத்தும் நீர் அனைத்தையும் சேர்த்தால், 250 கிராம் எடையுள்ள ஒரு சட்டைக்குச் சுமார் 2,700 லிட்டர் நீர் செலவாகிறது. ஒரு ஆடையை நீண்ட காலம் பயன்படுத்துவது ஆயிரக்கணக்கான லிட்டர் நீரைச் சேமிக்கும்.",
    sdg: "SDG 6",
    chapter: "CH05"
  },
  {
    id: "NUM-WATER-05",
    theme: "WATER",
    stat: "130 L",
    titleEn: "Hidden in One Cup",
    titleTa: "ஒரு கோப்பைக்குள் ஒளிந்த நீர்",
    hookEn: "Every single cup of coffee you hold hides about 130 liters of virtual water behind it.",
    hookTa: "நீங்கள் பருகும் ஒரு கோப்பை காபியின் பின்னால் 130 லிட்டர் மறைமுக நீர் உள்ளது.",
    detailEn:
      "Growing, washing, processing, and roasting just 1 kilogram of coffee beans takes roughly 18,900 liters of water. The water visibly filling your cup is less than 1% of the water required to bring it there.",
    detailTa:
      "ஒரு கிலோ வறுத்த காபிக் கொட்டையை உற்பத்தி செய்ய சுமார் 18,900 லிட்டர் நீர் தேவைப்படுகிறது. தோட்டத்திலிருந்து கோப்பை வரை செல்லும் பயணத்தில், நாம் கண்ணால் காண்பதை விட நூற்றுக்கணக்கான மடங்கு நீர் 'மறைநீராக' செலவாகிறது.",
    sdg: "SDG 6",
    chapter: "CH05"
  },
  {
    id: "NUM-WATER-06",
    theme: "WATER",
    stat: "1 in 4",
    titleEn: "The Unfilled Glass",
    titleTa: "பாதுகாப்பற்ற குடிநீர்",
    hookEn: "One in four people on Earth still lives without safely managed drinking water at home.",
    hookTa: "உலகில் நான்கு பேரில் ஒருவருக்கு இன்றும் வீட்டில் பாதுகாப்பான குடிநீர் வசதி இல்லை.",
    detailEn:
      "Roughly 2.1 billion people still lack safe, reliable drinking water on premises—including 106 million who drink directly from untreated rivers, ponds, and streams. Turning a tap and getting clean water remains a privilege, not a global given.",
    detailTa:
      "உலகளவில் 210 கோடி மக்கள் பாதுகாப்பாக நிர்வகிக்கப்படும் குடிநீர் இன்றி வாழ்கின்றனர்; அவர்களில் 10.6 கோடி மக்கள் ஆறு, குளம் போன்ற சுத்திகரிக்கப்படாத மேற்பரப்பு நீரையே நேரடியாகக் குடிக்கின்றனர்.",
    sdg: "SDG 6",
    chapter: "CH05"
  },
  {
    id: "NUM-WATER-07",
    theme: "WATER",
    stat: "44%",
    titleEn: "The Untreated Return",
    titleTa: "சுத்திகரிக்கப்படாத கழிவுநீர்",
    hookEn: "Nearly half of the world's household wastewater flows back into nature without safe treatment.",
    hookTa: "உலகின் வீட்டுக் கழிவுநீரில் ஏறக்குறைய பாதி, முறையாகச் சுத்திகரிக்கப்படாமல் மீண்டும் இயற்கையில் கலக்கிறது.",
    detailEn:
      "Around 44% of global domestic wastewater is discharged untreated or inadequately treated, carrying pathogens and nutrient pollution straight into rivers, lakes, and aquifers—shrinking the already tiny pool of clean freshwater.",
    detailTa:
      "உலகளவில் உருவாகும் வீட்டுக் கழிவுநீரில் 44% பாதுகாப்பான சுத்திகரிப்பு இன்றி ஆறுகள், ஏரிகள் மற்றும் நிலத்தில் வெளியேற்றப்படுகிறது. இது குடிநீர் ஆதாரங்களையும் நீர்வாழ் உயிரினங்களையும் நேரடியாகப் பாதிக்கிறது.",
    sdg: "SDG 6",
    chapter: "CH05"
  },



// ==========================================================================
  // THEME 03: GLOBAL WARMING IN ONE NUMBER (7 Cards Live)
  // ==========================================================================
  {
    id: "NUM-HEAT-01",
    theme: "HEAT",
    stat: "+1.5°C",
    titleEn: "The Line We Just Crossed",
    titleTa: "நாம் தாண்டிய எல்லைக்கோடு",
    hookEn: "2024 became the first calendar year in human history to clearly breach the 1.5°C warming mark.",
    hookTa: "மனித வரலாற்றில் 1.5°C வெப்ப உயர்வைத் தெளிவாகக் கடந்த முதல் ஆண்டாக 2024 பதிவானது.",
    detailEn:
      "While the long-term global average has climbed roughly 1.1°C above pre-industrial levels, 2024 pushed past the Paris Agreement's 1.5°C threshold for a full year. One year alone doesn't mean the long-term limit is permanently broken, but the safety buffer is nearly gone.",
    detailTa:
      "நீண்ட கால உலகளாவிய சராசரி வெப்பம் தொழில்மயத்திற்கு முந்தைய நிலையை விட சுமார் 1.1°C உயர்ந்துள்ள நிலையில், 2024 முழு ஆண்டும் பாரிஸ் ஒப்பந்தத்தின் 1.5°C எல்லையைத் தாண்டியது. ஒரு ஆண்டு மட்டும் நிரந்தர முறிவு அல்ல என்றாலும், நம் பாதுகாப்பு இடைவெளி ஏறக்குறைய முடிந்துவிட்டது.",
    sdg: "SDG 13",
    chapter: "CH02"
  },
  {
    id: "NUM-HEAT-02",
    theme: "HEAT",
    stat: "1850–1900",
    titleEn: "The Starting Line",
    titleTa: "அளவீட்டின் தொடக்கப் புள்ளி",
    hookEn: "Every warming headline you read is measured against a world before cars, planes, or electric grids.",
    hookTa: "நாம் படிக்கும் ஒவ்வொரு வெப்ப உயர்வுச் செய்தியும் கார், விமானம், மின்சாரம் வருவதற்கு முந்தைய உலகோடு ஒப்பிடப்படுகிறது.",
    detailEn:
      "Climate scientists anchor 'normal' to the 50-year average from 1850 to 1900—when Earth's average surface temperature sat around 13.7°C. It is the earliest period with reliable global thermometer records before industrial-scale fossil fuel burning reshaped the atmosphere.",
    detailTa:
      "பூமியின் சராசரி வெப்பநிலை சுமார் 13.7°C ஆக இருந்த 1850–1900 காலகட்டத்தையே காலநிலை அறிவியலாளர்கள் 'இயல்பு நிலை' அளவுகோலாகக் கொள்கின்றனர். பெருமளவு புதைபடிவ எரிபொருள் பயன்பாடு வளிமண்டலத்தை மாற்றுவதற்கு முந்தைய நம்பகமான வெப்பப் பதிவுகள் இக்காலகட்டத்திலேயே தொடங்குகின்றன.",
    sdg: "SDG 13",
    chapter: "CH02"
  },
  {
    id: "NUM-HEAT-03",
    theme: "HEAT",
    stat: "3x Faster",
    titleEn: "The Accelerating Clock",
    titleTa: "வேகமெடுக்கும் வெப்பக் கடிகாரம்",
    hookEn: "Earth is warming more than three times faster today than the historical average since 1850.",
    hookTa: "1850-க்குப் பிந்தைய வரலாற்றுச் சராசரியை விட இன்று பூமி மூன்று மடங்கிற்கும் அதிக வேகத்தில் சூடாகிறது.",
    detailEn:
      "From 1850 onward, global temperatures crept up by an average of 0.06°C per decade. Since 1982, that pace has surged to 0.20°C per decade—making the post-1970 climb faster than any other 50-year period in at least the last 2,000 years.",
    detailTa:
      "1850 முதல் பத்தாண்டுக்குச் சராசரியாக 0.06°C ஆக இருந்த வெப்ப உயர்வு, 1982-க்குப் பிறகு பத்தாண்டுக்கு 0.20°C ஆக வேகமெடுத்துள்ளது. கடந்த 2,000 ஆண்டுகளில் இல்லாத அளவுக்கு 1970-க்குப் பிந்தைய வெப்ப ஏற்றம் மிக விரைவாக உள்ளது.",
    sdg: "SDG 13",
    chapter: "CH02"
  },
  {
    id: "NUM-HEAT-04",
    theme: "HEAT",
    stat: "11 of 11",
    titleEn: "An Unbroken Streak",
    titleTa: "முறியாத வெப்பத் தொடர்",
    hookEn: "The last 11 years in a row have been the 11 hottest years ever recorded.",
    hookTa: "கடந்த 11 ஆண்டுகள் தொடர்ந்து வரலாற்றில் பதிவான மிக வெப்பமான 11 ஆண்டுகளாக உள்ளன.",
    detailEn:
      "Every single year from 2015 through 2025 sits at the top of the global temperature charts, led by 2024, 2023, and 2025. Even a cooling La Niña in 2025 couldn't push it out of the top three—and a record-breaking year like 2005 no longer even cracks the top 10.",
    detailTa:
      "2015 முதல் 2025 வரையிலான ஒவ்வொரு ஆண்டும் உலக வெப்பப் பட்டியலின் உச்சியில் உள்ளன; 2024, 2023, 2025 முதல் மூன்று இடங்களில் உள்ளன. 2025-இல் குளிர்விக்கும் லா நினா நிகழ்ந்தும் அது முதல் மூன்று இடங்களை விட்டு நகரவில்லை.",
    sdg: "SDG 13",
    chapter: "CH02"
  },
  {
    id: "NUM-HEAT-05",
    theme: "HEAT",
    stat: "4.8x",
    titleEn: "Once-in-a-Lifetime, Now Routine",
    titleTa: "அபூர்வம் இன்று அன்றாடம்",
    hookEn: "Extreme heatwaves that used to strike once every 50 years are now nearly 5 times more likely.",
    hookTa: "50 ஆண்டுகளுக்கு ஒருமுறை வந்த தீவிர வெப்ப அலைகள் இப்போது கிட்டத்தட்ட 5 மடங்கு அதிகம் நிகழ வாய்ப்புள்ளது.",
    detailEn:
      "Compared to the pre-industrial climate, 1-in-10-year heat extremes now occur 2.8 times more often, and rare 1-in-50-year heatwaves occur 4.8 times more often. At 1.5°C of sustained warming, those 50-year heatwaves jump to 8.6 times more frequent.",
    detailTa:
      "தொழில்மயத்திற்கு முந்தைய காலநிலையோடு ஒப்பிடுகையில், 10 ஆண்டுக்கு ஒருமுறை வரும் வெப்ப அலைகள் 2.8 மடங்கும், 50 ஆண்டுக்கு ஒருமுறை வரும் தீவிர வெப்ப அலைகள் 4.8 மடங்கும் அதிகரித்துள்ளன. நிரந்தர 1.5°C வெப்ப உயர்வில் இது 8.6 மடங்காக உயரும்.",
    sdg: "SDG 13",
    chapter: "CH02"
  },
  {
    id: "NUM-HEAT-06",
    theme: "HEAT",
    stat: "~2x",
    titleEn: "Where We Actually Live",
    titleTa: "நாம் வாழும் நிலத்தின் வெப்பம்",
    hookEn: "Global averages hide a catch: the land beneath our feet is warming nearly twice as fast as the oceans.",
    hookTa: "உலகச் சராசரி ஒரு உண்மையை மறைக்கிறது: கடலை விட நாம் வாழும் நிலப்பரப்பு கிட்டத்தட்ட இரு மடங்கு வேகமாகச் சூடாகிறது.",
    detailEn:
      "By 2011–2020, Earth's land surfaces had already warmed by 1.59°C compared to 0.88°C over the oceans. Because oceans cover most of the planet and shed heat through evaporation, the headline global average masks how much hotter life on land has actually become.",
    detailTa:
      "2011–2020 காலகட்டத்திலேயே கடல் மேற்பரப்பு 0.88°C உயர்ந்தபோது, நிலப்பரப்பு 1.59°C வரை சூடாகிவிட்டது. பூமியின் பெரும்பகுதியை கடல் ஆக்கிரமித்துள்ளதால், உலகச் சராசரி எண் நிலத்தில் நாம் உணரும் உண்மையான வெப்பத்தைக் குறைத்தே காட்டுகிறது.",
    sdg: "SDG 13",
    chapter: "CH02"
  },
  {
    id: "NUM-HEAT-07",
    theme: "HEAT",
    stat: "4x",
    titleEn: "The Polar Amplifier",
    titleTa: "துருவ வெப்பப் பெருக்கி",
    hookEn: "The Arctic isn't just warming—it's heating up nearly four times faster than the rest of the planet.",
    hookTa: "ஆர்க்டிக் பகுதி வெறுமனே சூடாகவில்லை—பூமியின் பிற பகுதிகளை விட கிட்டத்தட்ட நான்கு மடங்கு வேகமாகச் சூடாகிறது.",
    detailEn:
      "While the global average rose roughly 1.1°C, the Arctic jumped by around 3°C since 1980. As bright, reflective ice melts away, it exposes dark ocean water and land that absorb far more heat, locking the region into a fast-moving feedback loop.",
    detailTa:
      "உலகச் சராசரி சுமார் 1.1°C உயர்ந்தபோது, 1980 முதல் ஆர்க்டிக் பகுதி சுமார் 3°C உயர்ந்துள்ளது. சூரிய ஒளியைப் பிரதிபலிக்கும் வெண்பனி உருகும்போது, வெளிப்படும் கருமையான கடலும் நிலமும் அதிக வெப்பத்தை உறிஞ்சி வெப்ப உயர்வை மேலும் தூண்டுகின்றன.",
    sdg: "SDG 13",
    chapter: "CH02"
  },

// ==========================================================================
  // THEME 04: SOIL & LIFE IN ONE NUMBER (7 Cards Live)
  // ==========================================================================
  {
    id: "NUM-SOIL-01",
    theme: "SOIL",
    stat: "59%",
    titleEn: "The Hidden Majority",
    titleTa: "மறைந்திருக்கும் பெரும்பான்மை",
    hookEn: "More than half of all species on Earth don't live above ground—they live inside the soil.",
    hookTa: "பூமியின் பாதிக்கும் மேற்பட்ட உயிரினங்கள் நிலத்திற்கு மேலே அல்ல—மண்ணுக்கு உள்ளேயே வாழ்கின்றன.",
    detailEn:
      "Roughly 59% of Earth's life—including 90% of fungi, 85% of plants, and over half of all bacteria—inhabits soil, making it the single most biodiverse habitat on the planet. Dirt isn't dead matter; it is Earth's most crowded living city.",
    detailTa:
      "பூமியின் மொத்த உயிரினங்களில் சுமார் 59%—90% பூஞ்சைகள், 85% தாவரங்கள், 50%-க்கும் மேற்பட்ட பாக்டீரியாக்கள் உட்பட—மண்ணையே வாழ்விடமாகக் கொண்டுள்ளன. மண் வெறும் தூசி அல்ல; அதுவே பூமியின் மிகப்பெரிய உயிர்ப்பன்மைக் களஞ்சியம்.",
    sdg: "SDG 15",
    chapter: "CH09"
  },
  {
    id: "NUM-SOIL-02",
    theme: "SOIL",
    stat: ">8 Billion",
    titleEn: "A World in a Teaspoon",
    titleTa: "ஒரு தேக்கரண்டிக்குள் ஓர் உலகம்",
    hookEn: "A single teaspoon of healthy soil holds more living organisms than there are humans on Earth.",
    hookTa: "ஒரு தேக்கரண்டி வளமான மண்ணில், பூமியில் வாழும் மொத்த மனிதர்களை விட அதிக உயிரினங்கள் உள்ளன.",
    detailEn:
      "Billions of microscopic bacteria, fungi, protozoa, and nematodes work nonstop beneath every footstep to recycle nutrients and feed plant roots. Remarkably, science has identified only about 1% of all soil organism species so far.",
    detailTa:
      "நம் காலடியில் உள்ள ஒரு சிட்டிகை மண்ணில் கோடிக்கணக்கான நுண்ணுயிரிகள், பூஞ்சைகள் மற்றும் புழுக்கள் ஓயாமல் சத்துக்களைச் சுழற்சி செய்கின்றன. ஆச்சரியம் என்னவென்றால், மண்ணில் வாழும் உயிரினங்களில் வெறும் 1% மட்டுமே இதுவரை அறிவியலால் அடையாளம் காணப்பட்டுள்ளது.",
    sdg: "SDG 15",
    chapter: "CH09"
  },
  {
    id: "NUM-SOIL-03",
    theme: "SOIL",
    stat: "95%",
    titleEn: "The Silent Kitchen",
    titleTa: "மௌனச் சமையலறை",
    hookEn: "95% of everything on your plate is directly or indirectly grown in living soil.",
    hookTa: "நாம் உண்ணும் உணவில் 95% நேரடியாகவோ மறைமுகமாகவோ மண்ணிலிருந்தே உருவாகிறது.",
    detailEn:
      "From rice and millets to fruits, vegetables, and livestock fodder, human food security rests on a thin crust of fertile topsoil. Yet 33% of Earth's soils are already moderately to highly degraded from erosion, compaction, and chemical overuse.",
    detailTa:
      "தானியங்கள், காய்கறிகள், பழங்கள் முதல் கால்நடைத் தீவனம் வரை மனித உணவுச் சங்கிலியின் அடித்தளம் உயிருள்ள மேல்மண் தான். ஆனால் உலகின் மூன்றில் ஒரு பங்கு (33%) மண் ஏற்கனவே மிதமாகவோ தீவிரமாகவோ வளமிழந்துவிட்டது.",
    sdg: "SDG 15",
    chapter: "CH09"
  },
  {
    id: "NUM-SOIL-04",
    theme: "SOIL",
    stat: "1,000 Yrs",
    titleEn: "A Millennium for an Inch",
    titleTa: "ஒரு அங்குலத்திற்கு ஆயிரம் ஆண்டுகள்",
    hookEn: "It takes nature up to 1,000 years to create just a few centimeters of fertile topsoil.",
    hookTa: "சில சென்டிமீட்டர் வளமான மேல்மண்ணை உருவாக்க இயற்கைக்கு 1,000 ஆண்டுகள் வரை ஆகிறது.",
    detailEn:
      "On a human timescale, soil is effectively non-renewable: what exists in our lifetime is all we get. Yet globally, the equivalent of one football pitch of soil erodes every 5 seconds—washing away centuries of patient ecological work.",
    detailTa:
      "பல நூற்றாண்டுகளாகப் பாறைகள் சிதைந்து உயிர்க்கழிவுகளோடு சேர்ந்து உருவாகும் மேல்மண், மனித வாழ்நாளில் புதுப்பிக்க முடியாத வளம். ஆனால் ஒவ்வொரு 5 விநாடிக்கும் ஒரு கால்பந்து மைதான அளவு மண் அரிப்பால் இழக்கப்படுகிறது.",
    sdg: "SDG 15",
    chapter: "CH09"
  },
  {
    id: "NUM-SOIL-05",
    theme: "SOIL",
    stat: "75%",
    titleEn: "The Unpaid Workforce",
    titleTa: "ஊதியமில்லா உழைப்பாளிகள்",
    hookEn: "Three-quarters of the world's leading food crops depend on bees, butterflies, and wild pollinators.",
    hookTa: "உலகின் முக்கிய உணவுப் பயிர்களில் 75% தேனீக்கள், வண்ணத்துப்பூச்சிகள் போன்ற மகரந்தத் தூதர்களை நம்பியே உள்ளன.",
    detailEn:
      "75% of global food crop types and nearly 90% of wild flowering plants rely at least partly on animal pollination—contributing $235 to $577 billion in annual crop value. Yet over 40% of invertebrate pollinator species now face extinction.",
    detailTa:
      "உணவுப் பயிர்களில் முக்கால் பங்கும், காட்டுப் பூக்கும் தாவரங்களில் ஏறக்குறைய 90%-மும் விலங்குகளின் மகரந்தச் சேர்க்கையைச் சார்ந்துள்ளன. ஆண்டுக்கு நூற்றுக்கணக்கான பில்லியன் டாலர் மதிப்புள்ள இந்தச் சேவையைச் செய்யும் பூச்சிகளில் 40%-க்கும் மேற்பட்டவை அழிவின் விளிம்பில் உள்ளன.",
    sdg: "SDG 15",
    chapter: "CH09"
  },
  {
    id: "NUM-SOIL-06",
    theme: "SOIL",
    stat: "80%",
    titleEn: "The Green Sanctuary",
    titleTa: "பசுமைப் புகலிடம்",
    hookEn: "Forests cover just 31% of Earth's land—yet shelter the vast majority of terrestrial wildlife.",
    hookTa: "பூமியின் நிலப்பரப்பில் 31% மட்டுமே காடுகள்—ஆனால் நிலவாழ் உயிரினங்களின் பெரும்பகுதி அங்கேயே வாழ்கிறது.",
    detailEn:
      "Earth's forests provide habitat for 80% of all amphibian species, 75% of bird species, and 68% of mammal species, along with most of the planet's insects. Clearing a forest doesn't just remove trees; it dismantles an entire vertical ecosystem.",
    detailTa:
      "உலகின் 80% இருவாழ்விகள், 75% பறவை இனங்கள், 68% பாலூட்டிகள் மற்றும் பெரும்பாலான பூச்சியினங்களுக்குக் காடுகளே வாழ்விடம். ஒரு காட்டை அழிப்பது மரங்களை மட்டும் வெட்டுவதல்ல; பல்லாயிரம் உயிர்களின் கூரையைப் பறிப்பதாகும்.",
    sdg: "SDG 15",
    chapter: "CH09"
  },
  {
    id: "NUM-SOIL-07",
    theme: "SOIL",
    stat: "1.5T Tons",
    titleEn: "The Underground Carbon Vault",
    titleTa: "மறைந்திருக்கும் கார்பன் பெட்டகம்",
    hookEn: "Soil locks away more carbon than the entire atmosphere and all living plants combined.",
    hookTa: "முழு வளிமண்டலத்திலும் உலகின் அனைத்துத் தாவரங்களிலும் உள்ளதை விட அதிக கார்பனை மண் சேமித்து வைத்துள்ளது.",
    detailEn:
      "Earth's soils hold roughly 1,550 billion tonnes of organic carbon—far exceeding the atmosphere (~760 billion tonnes) and global vegetation (~560 billion tonnes) put together. Keeping topsoil covered and alive is one of nature's strongest climate brakes.",
    detailTa:
      "வளமான மண்ணில் சுமார் 1,550 பில்லியன் டன் (1.55 டிரில்லியன் டன்) இயற்கை கார்பன் சேமிக்கப்பட்டுள்ளது. மண்ணை வெறுமையாக்கி அரிப்புக்கு உள்ளாக்கும்போது, அந்தப் பெரும் கார்பன் மீண்டும் வானில் கலந்து புவி வெப்பத்தை அதிகரிக்கிறது.",
    sdg: "SDG 15",
    chapter: "CH09"
  },


// ==========================================================================
  // THEME 05: WASTE IN ONE NUMBER (7 Cards Live)
  // ==========================================================================
  {
    id: "NUM-WASTE-01",
    theme: "WASTE",
    stat: "2.1B Tons",
    titleEn: "The Rising Tide of Trash",
    titleTa: "வளரும் குப்பை மலை",
    hookEn: "Humanity generates 2.1 billion tonnes of municipal waste every year—and over a third of it is dumped or burned in the open.",
    hookTa: "ஒவ்வொரு ஆண்டும் மனிதகுலம் 210 கோடி டன் நகராட்சி கழிவுகளை உருவாக்குகிறது—அதில் மூன்றில் ஒரு பங்கிற்கு மேல் கட்டுப்பாடின்றி கொட்டப்படுகிறது.",
    detailEn:
      "Global municipal solid waste hit 2.1 billion tonnes in 2023 and is projected to surge to 3.8 billion tonnes by 2050. Roughly 38% goes uncontrolled—dumped directly into nature or openly burned—while 2.7 billion people still have no waste collection service at all.",
    detailTa:
      "2023-இல் 210 கோடி டன்னாக இருந்த உலகளாவிய நகராட்சி திடக்கழிவு, 2050-இல் 380 கோடி டன்னாக உயரும் எனக் கணிக்கப்பட்டுள்ளது. இதில் 38% கழிவுகள் திறந்தவெளியில் கொட்டப்படவோ எரிக்கப்படவோ செய்கின்றன; உலகில் 270 கோடி மக்களுக்குக் கழிவு சேகரிப்பு வசதியே இல்லை.",
    sdg: "SDG 12",
    chapter: "CH11"
  },
  {
    id: "NUM-WASTE-02",
    theme: "WASTE",
    stat: "62M Tons",
    titleEn: "The Digital Graveyard",
    titleTa: "மின்னணுக் கழிவுப் பெருவெள்ளம்",
    hookEn: "One year of global e-waste would fill 1.55 million heavy trucks—lined up bumper-to-bumper all the way around Earth's equator.",
    hookTa: "ஒரே ஆண்டில் நாம் தூக்கியெறியும் மின்னணுக் கழிவுகளை லாரிகளில் ஏற்றி வரிசையாக நிறுத்தினால், பூமியின் பூமத்திய ரேகையையே சுற்றி வரலாம்.",
    detailEn:
      "A record 62 million tonnes of electronic waste was generated in 2022, growing 5 times faster than documented recycling. Only 22.3% was formally collected and recycled—leaving tens of billions of dollars in recoverable gold, copper, and rare earth metals discarded, while meeting just 1% of global rare earth demand.",
    detailTa:
      "2022-இல் மட்டும் 6.2 கோடி டன் மின்னணுக் கழிவு (E-waste) உருவானது—இது 15.5 லட்சம் கனரக லாரிகளை நிரப்பும் அளவாகும். மறுசுழற்சியை விட 5 மடங்கு வேகமாக வளரும் இக்கழிவில் வெறும் 22.3% மட்டுமே முறையாக மறுசுழற்சி செய்யப்படுகிறது; பல பில்லியன் டாலர் மதிப்புள்ள தங்கம், தாமிரம் மற்றும் அரிய உலோகங்கள் வீணாகின்றன.",
    sdg: "SDG 12",
    chapter: "CH11"
  },
  {
    id: "NUM-WASTE-03",
    theme: "WASTE",
    stat: "9%",
    titleEn: "The Recycling Illusion",
    titleTa: "மறுசுழற்சி என்ற மாயை",
    hookEn: "Out of all the plastic waste the world throws away, only 9% is actually recycled.",
    hookTa: "நாம் பயன்படுத்தித் தூக்கியெறியும் பிளாஸ்டிக்கில் வெறும் 9% மட்டுமே உண்மையில் மறுசுழற்சி செய்யப்படுகிறது.",
    detailEn:
      "Global plastic waste more than doubled in two decades to over 350 million tonnes a year. After recycling losses, just 9% gets recycled—half is buried in landfills, nearly a fifth is burned, and 22% escapes as mismanaged litter into land and waterways.",
    detailTa:
      "இருபது ஆண்டுகளில் உலகளாவிய பிளாஸ்டிக் கழிவு இரட்டிப்பாகி 35 கோடி டன்னைத் தாண்டியுள்ளது. ஆனால் அதில் வெறும் 9% மட்டுமே மீண்டும் பயன்பாட்டிற்கு வருகிறது; பாதி அளவு குப்பைக் கிடங்குகளிலும், 22% தவறான மேலாண்மையால் இயற்கையிலும் கலந்து, மீதமுள்ளவை எரிக்கப்படுகின்றன.",
    sdg: "SDG 12",
    chapter: "CH11"
  },
  {
    id: "NUM-WASTE-04",
    theme: "WASTE",
    stat: "1 Billion",
    titleEn: "Meals Thrown Away Daily",
    titleTa: "தினசரி வீணாகும் உணவு",
    hookEn: "Households worldwide throw away over 1 billion edible meals every single day—while 783 million people go hungry.",
    hookTa: "உலகில் 78 கோடிக்கும் அதிகமானோர் பசியால் வாடும்போது, வீடுகளில் மட்டும் தினமும் 100 கோடி வேளை உணவு வீணாக்கப்படுகிறது.",
    detailEn:
      "The world wasted 1.05 billion tonnes of food in 2022—nearly one-fifth (19%) of all food available to consumers. Surprisingly, 60% of that waste happens not in restaurants or supermarkets, but inside our own home kitchens.",
    detailTa:
      "ஆண்டுக்கு 105 கோடி டன் உணவு—நுகர்வோருக்குக் கிடைக்கும் உணவில் 19%—குப்பைக்குச் செல்கிறது. ஆச்சரியம் என்னவென்றால், இதில் 60% உணவகங்களிலோ கடைகளிலோ அல்ல, நம் வீட்டுச் சமையலறைகளிலிருந்தே வீணாகிறது.",
    sdg: "SDG 12",
    chapter: "CH11"
  },
  {
    id: "NUM-WASTE-05",
    theme: "WASTE",
    stat: "1 Truck/Sec",
    titleEn: "The Throwaway Wardrobe",
    titleTa: "நொடிக்கு ஒரு லாரி ஆடை",
    hookEn: "Every single second, the equivalent of one full garbage truck of clothing is landfilled or burned.",
    hookTa: "ஒவ்வொரு நொடியும் ஒரு குப்பை லாரி நிறைய ஆடைகள் எரிக்கப்படவோ மண்ணில் புதைக்கப்படவோ செய்கின்றன.",
    detailEn:
      "Fast fashion drives an estimated 92 million tonnes of textile waste every year, while the average garment is worn 36% fewer times than two decades ago. Less than 1% of discarded textiles are ever recycled back into new clothing.",
    detailTa:
      "வேகமான ஃபேஷன் கலாச்சாரத்தால் ஆண்டுதோறும் 9.2 கோடி டன் துணிக் கழிவுகள் உருவாகின்றன; ஒரு ஆடையை அணியும் எண்ணிக்கையும் 36% குறைந்துவிட்டது. இதில் 1 சதவீதத்திற்கும் குறைவான ஆடைகளே மீண்டும் புதிய ஆடைகளாக மறுசுழற்சி செய்யப்படுகின்றன.",
    sdg: "SDG 12",
    chapter: "CH11"
  },
  {
    id: "NUM-WASTE-06",
    theme: "WASTE",
    stat: "30–40%",
    titleEn: "The Concrete Mountain",
    titleTa: "கான்கிரீட் கழிவு மலை",
    hookEn: "The world's biggest solid waste stream isn't household trash—it's the rubble left behind by building and tearing down cities.",
    hookTa: "உலகின் மிகப்பெரிய திடக்கழிவு நம் வீட்டுக் குப்பை அல்ல—கட்டிடங்கள் கட்டும்போதும் இடிக்கும்போதும் உருவாகும் கழிவுகளே.",
    detailEn:
      "Construction and demolition waste—concrete, bricks, timber, and steel—accounts for roughly 30% to 40% of all solid waste generated globally. Even though the vast majority of building debris can be reclaimed and reused, most of it is still dumped into landfills.",
    detailTa:
      "கான்கிரீட், செங்கல், மரம் உள்ளிட்ட கட்டிடக் கழிவுகள் உலகின் மொத்த திடக்கழிவில் சுமார் 30% முதல் 40% வரை பங்களிக்கின்றன. பெரும்பகுதியை மீண்டும் பயன்படுத்த முடிந்தாலும், இவை அதிகளவில் குப்பைக் கிடங்குகளிலேயே கொட்டப்படுகின்றன.",
    sdg: "SDG 12",
    chapter: "CH11"
  },
  {
    id: "NUM-WASTE-07",
    theme: "WASTE",
    stat: "6.9%",
    titleEn: "The One-Way Economy",
    titleTa: "ஒருவழிப் பாதை பொருளாதாரம்",
    hookEn: "Only 6.9% of all materials entering the global economy are recycled—over 93% are freshly extracted and eventually discarded.",
    hookTa: "உலகப் பொருளாதாரத்தில் நுழையும் மூலப்பொருட்களில் வெறும் 6.9% மட்டுமே மறுசுழற்சி செய்யப்பட்டவை—மீதம் 93% புதிதாகப் பூமியிலிருந்து எடுக்கப்படுபவை.",
    detailEn:
      "Global circularity actually shrank from 7.2% to 6.9% as raw material extraction outpaced recovery efforts. Our 'take, make, waste' model proves that recycling alone cannot solve the waste crisis—reducing consumption and designing products to last must come first.",
    detailTa:
      "உலகளாவிய சுழற்சிப் பொருளாதார விகிதம் 7.2%-லிருந்து 6.9%-ஆக மேலும் குறைந்துள்ளது. 'எடு, பயன்படுத்து, தூக்கியெறி' என்ற நுகர்வு வேகத்தை வெறும் மறுசுழற்சியால் மட்டுமே ஈடுகட்ட முடியாது; தேவையைக் குறைப்பதும் பொருட்களை நீண்ட காலம் பயன்படுத்துவதுமே உண்மையான தீர்வு.",
    sdg: "SDG 12",
    chapter: "CH11"
  },

// ==========================================================================
  // THEME 06: TAMIL NADU IN ONE NUMBER — 1,076 KM UNDER STRESS (7 Cards Live)
  // ==========================================================================
  {
    id: "NUM-LOCAL-01",
    theme: "LOCAL",
    stat: "39.2%",
    titleEn: "The Vanishing Shore",
    titleTa: "கரையும் கடற்கரை",
    hookEn: "Nearly 40% of Tamil Nadu's 1,076 km coastline is actively eroding into the Bay of Bengal.",
    hookTa: "தமிழ்நாட்டின் 1,076 கி.மீ கடற்கரையில் ஏறக்குறைய 40% பகுதி கடல் அரிப்பால் கரைந்து வருகிறது.",
    detailEn:
      "High-resolution shoreline mapping (1990–2022) reveals that 39.2% of Tamil Nadu's coast is eroding across its 14 coastal districts. Over 250 hard seawalls and groynes have been built—yet blocking natural sand drift often starves neighboring beaches and pushes erosion further down the coast.",
    detailTa:
      "1990–2022 வரையிலான துல்லியக் கடற்கரை ஆய்வின்படி, தமிழ்நாட்டின் 14 கடலோர மாவட்டங்களில் 39.2% கடற்கரை அரிப்புக்கு உள்ளாகியுள்ளது. 250-க்கும் மேற்பட்ட தடுப்புச் சுவர்கள் மற்றும் தூண்டில் வளைவுகள் கட்டப்பட்டாலும், அவை இயற்கை மணல் ஓட்டத்தைத் தடுத்து அடுத்தடுத்த கடற்கரைகளில் அரிப்பை மேலும் தீவிரப்படுத்துகின்றன.",
    sdg: "SDG 13",
    chapter: "CH13"
  },
  {
    id: "NUM-LOCAL-02",
    theme: "LOCAL",
    stat: "41.9 km²",
    titleEn: "The Missing Green Wall",
    titleTa: "குறைந்துபோன அலையாத்தி அரண்",
    hookEn: "Tamil Nadu holds 15% of India's coastline—yet less than 1% of the nation's protective mangrove cover.",
    hookTa: "இந்தியக் கடற்கரையில் 15% தமிழ்நாட்டில் உள்ளது—ஆனால் நாட்டின் அலையாத்திக் காடுகளில் 1%-க்கும் குறைவாகவே இங்கு உள்ளது.",
    detailEn:
      "According to the India State of Forest Report 2023, Tamil Nadu has just 41.91 km² of mangrove cover out of India's 4,992 km²—down from 45 km² in 2019, and a fraction of neighboring Andhra Pradesh's 421 km². Without dense mangrove shields, cyclones and storm surges strike coastal villages directly.",
    detailTa:
      "இந்திய வன நிலை அறிக்கை (ISFR 2023) படி, இந்தியாவின் 4,992 ச.கி.மீ அலையாத்திக் காடுகளில் தமிழ்நாட்டின் பங்கு வெறும் 41.91 ச.கி.மீ மட்டுமே (2019-இல் 45 ச.கி.மீ). அடர்ந்த அலையாத்தி அரண்கள் இன்றி, புயலும் கடல் சீற்றமும் கடலோர கிராமங்களை நேரடியாகத் தாக்குகின்றன.",
    sdg: "SDG 14",
    chapter: "CH13"
  },
  {
    id: "NUM-LOCAL-03",
    theme: "LOCAL",
    stat: "2 of 21",
    titleEn: "Islands Swallowed by the Sea",
    titleTa: "கடலுக்குள் மறைந்த தீவுகள்",
    hookEn: "Two of the 21 coral islands in Tamil Nadu's Gulf of Mannar have already vanished underwater—and a third has lost 85% of its land.",
    hookTa: "மன்னார் வளைகுடாவின் 21 பவளத் தீவுகளில் 2 தீவுகள் ஏற்கனவே கடலுக்குள் மூழ்கிவிட்டன—மூன்றாவது தீவு 85% நிலத்தை இழந்துவிட்டது.",
    detailEn:
      "Rapid erosion, rising seas, and degraded reefs have erased two Gulf of Mannar islands and shrunk Kariyachalli Island by 85%. Scientists warn Kariyachalli could disappear by 2036 without intervention, prompting the deployment of 8,500 artificial reef modules to break wave impact.",
    detailTa:
      "தீவிர கடல் அரிப்பு, கடல் மட்ட உயர்வு மற்றும் பவளப்பாறை சிதைவால் மன்னார் வளைகுடாவில் 2 தீவுகள் மறைந்துவிட்டன; கரியசல்லி தீவு தன் நிலப்பரப்பில் 85%-ஐ இழந்துள்ளது. பாதுகாக்காவிட்டால் 2036-க்குள் அது மறையக்கூடும் என்பதால், அலை வேகத்தைத் தடுக்க 8,500 செயற்கைப் பவளக் கூண்டுகள் நிறுவப்படுகின்றன.",
    sdg: "SDG 14",
    chapter: "CH13"
  },
  {
    id: "NUM-LOCAL-04",
    theme: "LOCAL",
    stat: "90% Lost",
    titleEn: "The Flood Sponge We Paved",
    titleTa: "அழிக்கப்பட்ட இயற்கை வடிகால்",
    hookEn: "Chennai's Pallikaranai coastal marsh—a natural sponge against monsoon floods—has shrunk by 90%.",
    hookTa: "சென்னையின் வெள்ளத்தைத் தாங்கும் இயற்கைப் பஞ்சு போன்ற பள்ளிக்கரணை சதுப்புநிலம் 90% சுருங்கிவிட்டது.",
    detailEn:
      "Encroachment, urban sprawl, and unlined garbage dumping reduced Pallikaranai from roughly 54 km² to just 5.4 km². Researchers estimate this single degraded wetland costs ₹217 crore a year in lost flood-control and ecological value, turning heavy rains into recurring urban disasters.",
    detailTa:
      "ஆக்கிரமிப்பு, நகரமயமாதல் மற்றும் குப்பைக் கொட்டலால் சுமார் 54 ச.கி.மீ பரப்பளவில் இருந்த பள்ளிக்கரணை சதுப்புநிலம் வெறும் 5.4 ச.கி.மீ ஆகக் குறைந்துள்ளது. இதன் சிதைவால் மட்டும் ஆண்டுக்கு ₹217 கோடி மதிப்புள்ள இயற்கைச் சேவைகள் இழக்கப்படுவதாக ஆராய்ச்சியாளர்கள் கணக்கிட்டுள்ளனர்.",
    sdg: "SDG 11",
    chapter: "CH13"
  },
  {
    id: "NUM-LOCAL-05",
    theme: "LOCAL",
    stat: "40%",
    titleEn: "When Wells Pull the Sea Inland",
    titleTa: "கடலை அழைக்கும் நிலத்தடி நீர்",
    hookEn: "40% of Tamil Nadu's groundwater blocks are over-exploited or critical—drawing seawater deep beneath coastal farms.",
    hookTa: "தமிழ்நாட்டின் 40% நிலத்தடி நீர் வட்டாரங்கள் அதீத சுரண்டலில் உள்ளன—இது கடல் நீரை விளைநிலங்களுக்குள் இழுக்கிறது.",
    detailEn:
      "Ten of Tamil Nadu's 38 districts pump out more groundwater than rain recharges, including coastal Chennai (122%) and deltaic Mayiladuthurai (117%). As freshwater tables drop, seawater intrudes up to 2 km inland along coastal districts, threatening to turn fertile delta lands saline.",
    detailTa:
      "மாநிலத்தின் 38 மாவட்டங்களில் 10 மாவட்டங்கள் மழைநீர் செறிவூட்டலை விட அதிகமாக நிலத்தடி நீரை எடுக்கின்றன; கடலோர சென்னை (122%) மற்றும் மயிலாடுதுறை (117%) இதில் அடங்கும். நன்னீர் மட்டம் குறையக் குறைய, கடலோர மாவட்டங்களில் சுமார் 2 கி.மீ தூரம் வரை கடல் நீர் நிலத்திற்குள் ஊடுருவி டெல்டா மண்ணை உப்பாக்குகிறது.",
    sdg: "SDG 6",
    chapter: "CH13"
  },
  {
    id: "NUM-LOCAL-06",
    theme: "LOCAL",
    stat: "139",
    titleEn: "In the Cyclone Corridor",
    titleTa: "புயல் பாதையில் தமிழ்நாடு",
    hookEn: "Tamil Nadu's coast has absorbed 139 cyclonic events since 1891—and rising seas are lifting storm surges even higher.",
    hookTa: "1891 முதல் தமிழ்நாட்டின் கடற்கரை 139 புயல் நிகழ்வுகளைச் சந்தித்துள்ளது—கடல் மட்ட உயர்வு அந்த அபாயத்தை மேலும் கூட்டுகிறது.",
    detailEn:
      "Extreme storm surges have reached up to 6.19 meters in Ramanathapuram, 4.92 m in Cuddalore, and 3.38 m in Nagapattinam. With sea levels projected to rise 20 to 30 cm by 2050, low-lying districts like Nagapattinam, Thiruvarur, Thanjavur, Cuddalore, and Chennai face worsening coastal flooding.",
    detailTa:
      "தீவிரப் புயல் சீற்றங்கள் ராமநாதபுரத்தில் 6.19 மீ, கடலூரில் 4.92 மீ, நாகப்பட்டினத்தில் 3.38 மீ உயரம் வரை பதிவாகியுள்ளன. 2050-க்குள் கடல் மட்டம் 20–30 செ.மீ உயரும் எனக் கணிக்கப்பட்டுள்ள நிலையில், தாழ்வான நாகப்பட்டினம், திருவாரூர், தஞ்சாவூர், கடலூர் மற்றும் சென்னை பகுதிகள் நிரந்தர வெள்ள அபாயத்தை எதிர்கொள்கின்றன.",
    sdg: "SDG 13",
    chapter: "CH13"
  },
  {
    id: "NUM-LOCAL-07",
    theme: "LOCAL",
    stat: "23%",
    titleEn: "Reefs Caught in Ghost Nets",
    titleTa: "வலைகளில் சிக்கும் பவளப்பாறைகள்",
    hookEn: "Warming seas and discarded fishing nets have battered the Gulf of Mannar's live coral cover down from 39% to 23%.",
    hookTa: "கடல் வெப்ப உயர்வும் கைவிடப்பட்ட மீன்பிடி வலைகளும் மன்னார் வளைகுடா பவளப்பாறைகளை 39%-லிருந்து 23% ஆகக் குறைத்துள்ளன.",
    detailEn:
      "Out of 110 km² of original reef area off Tamil Nadu's southeast coast, only about 80 km² of live coral survives. Severe heat bleaching cut coral cover sharply in 2016, while torn fishing nets continue to break 10–12% of live branching corals and 25–30% of restored reef patches.",
    detailTa:
      "தமிழ்நாட்டின் தென்கிழக்குக் கடலில் இருந்த 110 ச.கி.மீ பவளப்பாறைகளில் தற்போது சுமார் 80 ச.கி.மீ உயிருள்ள பவளப்பாறைகளே எஞ்சியுள்ளன. 2016 கடல் வெப்பப் பாதிப்பைத் தொடர்ந்து, கிழிந்த மீன்பிடி வலைகள் 10–12% கிளை பவளங்களையும், மறுசீரமைக்கப்பட்ட பாறைகளில் 25–30% பகுதியையும் சேதப்படுத்தி வருகின்றன.",
    sdg: "SDG 14",
    chapter: "CH13"
  }



  // ==========================================================================
  // READY TO ADD NEXT THEMES: Paste 7 cards each for WATER, HEAT, SOIL, WASTE, LOCAL below!
  // ==========================================================================

];
