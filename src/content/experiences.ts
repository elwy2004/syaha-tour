import type { PhotoKey } from './photos'

export type ExperienceCategory = 'Private tour' | 'Excursion' | 'Culture' | 'On the Nile' | 'Adventure' | 'Day programme' | 'Programme'

/** A suggested day plan, taken from Syaha's own planning guides. */
export type ItineraryDay = { label: string; title: string; stops: string[] }

export type Experience = {
  slug: string
  title: string
  shortTitle: string
  destination: 'cairo' | 'luxor' | 'aswan'
  category: ExperienceCategory
  photo: PhotoKey
  gallery: PhotoKey[]
  summary: string
  body: string[]
  /** What the experience covers, taken from the source wording. */
  includes: string[]
  /**
   * Only facts confirmed on the current website. Price and duration are not
   * published, so they are never shown; the page invites an inquiry instead.
   */
  facts: { label: string; value: string }[]
  itinerary?: ItineraryDay[]
  /** Honest caveats shown beside the itinerary */
  notes?: string[]
  featured?: boolean
}

export const experiences: Experience[] = [
  {
    slug: 'cairo-private-giza-memphis-saqqara',
    title: 'Private All-Inclusive: Giza Pyramids, Sphinx, Memphis, Saqqara, Lunch & Camels',
    shortTitle: 'Giza, Memphis & Saqqara',
    destination: 'cairo',
    category: 'Private tour',
    photo: 'giza-camel',
    gallery: ['giza-pyramids', 'sphinx', 'saqqara', 'memphis'],
    summary:
      'A private, all-inclusive journey through the earliest chapters of Egypt: the Pyramids and the Sphinx, the first capital at Memphis and the Step Pyramid at Saqqara, with lunch and a camel ride.',
    body: [
      'This is the Cairo experience in a single journey. Begin on the Giza plateau with the Great Pyramids and the Sphinx, then travel south to Memphis, the first capital of a unified Egypt, and on to Saqqara, where the Step Pyramid of Djoser marks the beginning of monumental building in stone.',
      'The tour is private and all-inclusive, with lunch along the way and camels at the pyramids. Tell us your dates and group size and we will confirm timings and arrangements with you.',
    ],
    includes: ['Giza Pyramids', 'The Great Sphinx', 'Memphis', 'Saqqara', 'Lunch', 'Camels'],
    facts: [
      { label: 'Format', value: 'Private' },
      { label: 'Arrangement', value: 'All-inclusive' },
      { label: 'Destination', value: 'Cairo & Giza' },
    ],
    featured: true,
  },
  {
    slug: 'abu-simbel',
    title: 'The Temples of Abu Simbel',
    shortTitle: 'Abu Simbel',
    destination: 'aswan',
    category: 'Excursion',
    photo: 'abu-simbel',
    gallery: ['abu-simbel-detail', 'abu-simbel'],
    summary:
      'Ramses II’s monumental temple to the sun gods, with its Osiride statues and painted scenes of the battle of Kadesh.',
    body: [
      'King Ramses II built the Great Temple at Abu Simbel and dedicated it to the sun gods. Inside, Osiride statues of the king line the hall, and painted scenes show his victory at the battle of Kadesh.',
      'On two days of the year, the first rays of the morning sun travel the whole length of the temple and illuminate the inner shrine. Abu Simbel is the southernmost of the great temples, built at the edge of Nubia to impress, and to warn, all who approached.',
    ],
    includes: ['The Great Temple of Ramses II', 'Osiride statues', 'Scenes of the battle of Kadesh', 'Local guide'],
    facts: [
      { label: 'Departs from', value: 'Aswan' },
      { label: 'Guided by', value: 'Experienced local guides' },
    ],
    featured: true,
  },
  {
    slug: 'philae-temple',
    title: 'Philae Temple, by Day or by Night',
    shortTitle: 'Philae Temple',
    destination: 'aswan',
    category: 'Excursion',
    photo: 'philae',
    gallery: ['philae-kiosk', 'philae'],
    summary:
      'The island temple of Isis, the last built in the classical Egyptian style. Visit by day, or return for the evening sound and light show.',
    body: [
      'Philae Temple sits on Agilkia Island, just south of the old Aswan Dam, and was built to honour the goddess Isis. It was the last temple built in the classical Egyptian style. After the flooding of Lake Nasser, the whole complex was moved stone by stone from its original home on Philae Island to its present site.',
      'The temple can be visited twice: once by day, and again at night, when a sound and light show tells its story. Guests usually visit Philae as part of a day of sightseeing in Aswan, together with other sites such as the Aswan High Dam.',
    ],
    includes: ['Philae Temple of Isis', 'Agilkia Island', 'Day visit or evening sound and light show'],
    facts: [
      { label: 'Location', value: 'Agilkia Island, Aswan' },
      { label: 'Guided by', value: 'Experienced local guides' },
    ],
    featured: true,
  },
  {
    slug: 'nubian-village',
    title: 'A Visit to a Nubian Village',
    shortTitle: 'Nubian villages',
    destination: 'aswan',
    category: 'Culture',
    photo: 'nubian-house',
    gallery: ['nubian-village', 'nubian-house'],
    summary:
      'Colourful villages on the west bank of the Nile, home to a people with their own languages, traditions and roots reaching back to Sudan and Africa.',
    body: [
      'In the far south of Egypt, Aswan is surrounded by small islands and, on the west bank, by Nubian villages. They are a cheerful sight, painted in bright colours and home to the Nubian people, whose population does not exceed 100,000.',
      'The Nubians speak their own languages and keep traditions distinct from the rest of Egypt. Their origins go back to Africa and Sudan, from where they travelled in antiquity to farm along the Nile. A visit is perfect as a half-day in Aswan.',
    ],
    includes: ['West bank Nubian villages', 'Traditional painted architecture', 'Local culture and customs'],
    facts: [
      { label: 'Location', value: 'West bank, Aswan' },
      { label: 'Ideal as', value: 'A half-day in Aswan' },
    ],
    featured: true,
  },
  {
    slug: 'edfu-kom-ombo',
    title: 'Edfu & Kom Ombo Temples',
    shortTitle: 'Edfu & Kom Ombo',
    destination: 'aswan',
    category: 'Excursion',
    photo: 'kom-ombo',
    gallery: ['kom-ombo'],
    summary:
      'Two of the great temples between Aswan and Luxor, each with its own character, explored with an experienced local guide.',
    body: [
      'North of Aswan, the temples of Kom Ombo and Edfu are among the most significant sites in Upper Egypt. Kom Ombo stands on a bend of the Nile, while Edfu is one of the best preserved temples in the country.',
      'Both are part of Syaha Tour’s collection of Aswan tours and excursions, led by experienced local guides who bring out the history and significance of each site.',
    ],
    includes: ['Kom Ombo Temple', 'Edfu Temple', 'Local guide'],
    facts: [
      { label: 'Departs from', value: 'Aswan' },
      { label: 'Guided by', value: 'Experienced local guides' },
    ],
  },
  {
    slug: 'felucca-sailing',
    title: 'Felucca Sailing on the Nile',
    shortTitle: 'Felucca sailing',
    destination: 'aswan',
    category: 'On the Nile',
    photo: 'aswan-west-bank',
    gallery: ['felucca-sunset', 'aswan-cataract'],
    summary:
      'Slow down aboard a traditional sailing boat and drift between Aswan’s granite islands and golden desert banks.',
    body: [
      'If you are interested in temples, history and outdoor activities, Aswan has plenty to offer. But sometimes the best way to experience it is simply to relax aboard a felucca, the traditional sailing boat of the Nile.',
      'With the islands of Aswan on one side and the dunes of the west bank on the other, a felucca is the most eco-friendly, and the most peaceful, way to see the river.',
    ],
    includes: ['Traditional felucca', 'Aswan’s islands and west bank'],
    facts: [
      { label: 'Location', value: 'Aswan' },
      { label: 'Pace', value: 'Unhurried' },
    ],
  },
  {
    slug: 'nubian-lunch-mango',
    title: 'Traditional Nubian Food at Mango Guesthouse',
    shortTitle: 'Nubian cuisine',
    destination: 'aswan',
    category: 'Culture',
    photo: 'mango-lunch',
    gallery: ['mango-house', 'mango-lunch'],
    summary:
      'Local, traditional Nubian food served in the garden courtyard of Mango Guesthouse on Elephantine Island.',
    body: [
      'Some of the most memorable moments in Aswan happen around a table. At Mango Guesthouse on Elephantine Island, guests sit down together to traditional Nubian dishes in a shaded garden courtyard.',
      'It is a simple, generous way to experience Nubian hospitality, and a lovely pause between temples.',
    ],
    includes: ['Traditional Nubian food', 'Mango Guesthouse, Elephantine Island'],
    facts: [{ label: 'Location', value: 'Elephantine Island, Aswan' }],
  },
  {
    slug: 'aswan-nubia-seven-days',
    title: 'Discover Aswan & Nubia in Seven Days',
    shortTitle: 'Aswan & Nubia in 7 days',
    destination: 'aswan',
    category: 'Programme',
    photo: 'abu-simbel',
    gallery: ['nubian-village', 'unfinished-obelisk', 'edfu'],
    summary:
      'A week at Aswan’s pace: Philae and the High Dam, the museums and islands, a day in Nubia, Abu Simbel, and the temples to the south or the road north to Kom Ombo and Edfu.',
    body: [
      'Seven days is enough to see Aswan properly rather than pass through it. The week moves from the great monuments to the islands, from a Nubian village to the temples of Abu Simbel, with time on the river in between.',
      'The later days are shaped around what can be arranged for your dates: the temples of Lake Nasser where access allows, or the road north to Kom Ombo and Edfu. The price is worked out once we know your group, accommodation, transport, guiding and the sites you choose.',
    ],
    includes: ['Philae Temple', 'The High Dam', 'Unfinished Obelisk', 'Nubian Museum', 'Elephantine Island', 'Gharb Soheil', 'Abu Simbel', 'Kalabsha', 'Kom Ombo & Edfu option'],
    facts: [
      { label: 'Length', value: 'Seven days, suggested' },
      { label: 'Based in', value: 'Aswan' },
      { label: 'Format', value: 'Tailored to your group' },
    ],
    itinerary: [
      { label: 'Day 1', title: 'The High Dam, Philae & the Unfinished Obelisk', stops: ['Pick-up from your hotel or the airport', 'The High Dam', 'By boat to Philae Temple, about two hours', 'Lunch', 'The Unfinished Obelisk and the granite quarries', 'Optional evening in the old souq'] },
      { label: 'Day 2', title: 'Museums, islands & the west bank', stops: ['The Nubian Museum', 'Elephantine Island and the Nilometer', 'Lunch', 'The botanical garden on Kitchener’s Island', 'Tombs of the Nobles, if the walk suits you', 'Evening on the Corniche or a short felucca sail'] },
      { label: 'Day 3', title: 'Nubian culture & the Nile', stops: ['Gharb Soheil', 'Painted houses and local crafts', 'Optional Nubian lunch', 'A boat trip between the islands', 'Free time for photographs and shopping'] },
      { label: 'Day 4', title: 'Abu Simbel', stops: ['An early start; the departure time depends on the transport arrangements', 'The Great Temple of Ramses II and the Temple of Nefertari', 'Time for explanation and photographs', 'Return to Aswan, a long day of about 10–12 hours'] },
      { label: 'Day 5', title: 'Kalabsha & nearby Nubian temples', stops: ['The Temple of Kalabsha at New Kalabsha', 'Beit el-Wali, if access can be arranged', 'Back in Aswan by the afternoon'] },
      { label: 'Day 6', title: 'Lake Nasser, or a day in hand', stops: ['A pre-arranged trip to temples such as Amada, Wadi el-Sebua, Dakka or Maharraqa, where available', 'If not, a free day or another local excursion in Aswan'] },
      { label: 'Day 7', title: 'Kom Ombo & Edfu, or farewell', stops: ['Option A: north to Kom Ombo and Edfu, continuing to Luxor if time allows', 'Option B: a last morning in Aswan, then on to the airport or the station'] },
    ],
    notes: [
      'Opening hours, site access and transport are confirmed before anything is booked.',
      'The Lake Nasser temples usually need a boat programme and may not be possible on every date.',
      'Timings are guides, not fixed schedules.',
    ],
    featured: true,
  },
  {
    slug: 'luxor-three-days',
    title: 'Luxor in Three Days: Temples, Royal Tombs & the West Bank',
    shortTitle: 'Luxor in 3 days',
    destination: 'luxor',
    category: 'Programme',
    photo: 'kv-tomb',
    gallery: ['avenue-sphinxes', 'medinet-habu'],
    summary:
      'Three days across both banks of the Nile: Karnak and Luxor Temple, the Valley of the Kings and Hatshepsut, then Medinet Habu and the tombs of the nobles.',
    body: [
      'Luxor holds more than any single day can show. Three days lets each bank have its own time: the temples and museums of the East Bank first, then an early start in the Valley of the Kings, and a final day for the quieter mortuary temples and the painted tombs of the nobles.',
      'The programme can lean towards tombs, museums or a slower family pace, and can swap the last day for a trip to Dendera or Esna. Tell us how you like to travel and we will shape it with you.',
    ],
    includes: ['Karnak', 'Luxor Temple', 'Avenue of Sphinxes', 'Luxor Museum', 'Valley of the Kings', 'Temple of Hatshepsut', 'Colossi of Memnon', 'Medinet Habu', 'Nobles’ tombs'],
    facts: [
      { label: 'Length', value: 'Three days, suggested' },
      { label: 'Covers', value: 'East & West Bank' },
      { label: 'Format', value: 'Tailored to your group' },
    ],
    itinerary: [
      { label: 'Day 1', title: 'The East Bank', stops: ['Morning at Karnak and the Open-Air Museum', 'Lunch', 'Luxor Museum or the Mummification Museum', 'Evening at Luxor Temple and along the Avenue of Sphinxes'] },
      { label: 'Day 2', title: 'The royal tombs', stops: ['An early start in the Valley of the Kings', 'The Temple of Hatshepsut at Deir el-Bahari', 'The Colossi of Memnon', 'The Valley of the Queens, if time and energy allow'] },
      { label: 'Day 3', title: 'Mortuary temples & nobles’ tombs', stops: ['Medinet Habu', 'The Ramesseum or Deir el-Medina', 'Two or three of the Tombs of the Nobles', 'Or instead: a day trip to Dendera or Esna'] },
    ],
    notes: [
      'Some tombs need their own tickets, and the tombs open to visitors change for conservation.',
      'Opening hours and access are confirmed before your programme is finalised.',
    ],
    featured: true,
  },
  {
    slug: 'cairo-pyramids-gem',
    title: 'The Pyramids & the Grand Egyptian Museum',
    shortTitle: 'Pyramids & the GEM',
    destination: 'cairo',
    category: 'Day programme',
    photo: 'grand-egyptian-museum',
    gallery: ['giza-pyramids', 'sphinx'],
    summary:
      'A day at Giza: the pyramids and the Sphinx in the morning, then the treasures of ancient Egypt, including Tutankhamun, at the Grand Egyptian Museum.',
    body: [
      'The pyramids and the Grand Egyptian Museum sit almost side by side, which makes them a natural pair. Start on the plateau with the pyramids, the panoramic viewpoint and the Sphinx, then pause for lunch.',
      'The afternoon belongs to the museum, with its monumental galleries and the Tutankhamun collection. Museum tickets are timed, so we arrange them in advance.',
    ],
    includes: ['Giza Plateau', 'The Great Pyramid', 'Panoramic viewpoint', 'The Great Sphinx', 'Lunch break', 'Grand Egyptian Museum'],
    facts: [
      { label: 'Length', value: 'One day' },
      { label: 'Location', value: 'Giza' },
    ],
    itinerary: [
      { label: 'Morning', title: 'The Giza Plateau', stops: ['The Great Pyramid and the panoramic viewpoint', 'The Great Sphinx'] },
      { label: 'Afternoon', title: 'The Grand Egyptian Museum', stops: ['Lunch', 'Galleries of ancient Egypt and the Tutankhamun collection'] },
    ],
  },
  {
    slug: 'historic-cairo',
    title: 'Historic Cairo: the Citadel, Mosques & Khan el-Khalili',
    shortTitle: 'Historic Cairo',
    destination: 'cairo',
    category: 'Day programme',
    photo: 'khan-el-khalili',
    gallery: ['cairo-citadel', 'cairo-skyline'],
    summary:
      'A thousand years of Islamic Cairo in a day: the Citadel and Muhammad Ali Mosque, Sultan Hassan and Al-Rifa’i, Al-Muizz Street and the lanes of Khan el-Khalili.',
    body: [
      'Begin high above the city at Salah al-Din’s Citadel and the Ottoman domes of the Muhammad Ali Mosque, then descend to the great Mamluk mosque of Sultan Hassan and its neighbour, Al-Rifa’i.',
      'The afternoon is on foot along Al-Muizz Street, among madrasas, gates and old houses, ending in the bazaar of Khan el-Khalili with time for coffee and a little careful bargaining.',
    ],
    includes: ['Cairo Citadel', 'Muhammad Ali Mosque', 'Sultan Hassan & Al-Rifa’i', 'Al-Muizz Street', 'Khan el-Khalili'],
    facts: [
      { label: 'Length', value: 'One day' },
      { label: 'Location', value: 'Islamic Cairo' },
    ],
    itinerary: [
      { label: 'Morning', title: 'The Citadel', stops: ['Cairo Citadel and the Muhammad Ali Mosque', 'Sultan Hassan and Al-Rifa’i'] },
      { label: 'Afternoon', title: 'The old city on foot', stops: ['Al-Muizz Street', 'Khan el-Khalili'] },
    ],
    notes: ['Modest dress is needed in the mosques.'],
  },
  {
    slug: 'old-cairo-museums',
    title: 'Old Cairo & the Museums',
    shortTitle: 'Old Cairo & museums',
    destination: 'cairo',
    category: 'Day programme',
    photo: 'hanging-church',
    gallery: ['felucca-sunset'],
    summary:
      'The Royal Mummies at the National Museum of Egyptian Civilization, the churches of Coptic Cairo, a second great museum, and an optional felucca at sunset.',
    body: [
      'Start with the story of Egypt across the ages, and the Royal Mummies Hall, at the National Museum of Egyptian Civilization. Coptic Cairo is a short drive away, with the Hanging Church built above the gate of the Roman Babylon Fortress.',
      'In the afternoon, choose between the Egyptian Museum on Tahrir Square and the Museum of Islamic Art, then end the day on the river with a felucca if you wish.',
    ],
    includes: ['National Museum of Egyptian Civilization', 'Coptic Cairo', 'The Hanging Church', 'Egyptian Museum or Museum of Islamic Art', 'Optional felucca'],
    facts: [
      { label: 'Length', value: 'One day' },
      { label: 'Location', value: 'Old Cairo & Downtown' },
    ],
    itinerary: [
      { label: 'Morning', title: 'Civilisation & Coptic Cairo', stops: ['National Museum of Egyptian Civilization', 'Coptic Cairo and the Hanging Church'] },
      { label: 'Afternoon', title: 'Museums & the Nile', stops: ['The Egyptian Museum or the Museum of Islamic Art', 'Optional felucca on the Nile'] },
    ],
  },
  {
    slug: 'saqqara-memphis-dahshur',
    title: 'Saqqara, Memphis & Dahshur: the First Pyramids',
    shortTitle: 'Saqqara, Memphis & Dahshur',
    destination: 'cairo',
    category: 'Day programme',
    photo: 'dahshur',
    gallery: ['saqqara', 'memphis'],
    summary:
      'A day south of Cairo among the pyramids that came before Giza: the Step Pyramid at Saqqara, the open-air museum of Memphis, and the Bent and Red Pyramids at Dahshur.',
    body: [
      'Before the pyramids of Giza, Egypt’s builders were learning. This day follows that story: the Step Pyramid of Djoser at Saqqara, one of the earliest great stone monuments, then Memphis, the first capital, with its colossal statue of Ramses II.',
      'The day ends at Dahshur, where the Bent Pyramid and the Red Pyramid show pyramid building being perfected. The three are separate sites outside central Cairo, so this is planned as a full day with private transport.',
    ],
    includes: ['Step Pyramid of Djoser, Saqqara', 'Memphis Open-Air Museum', 'Bent Pyramid', 'Red Pyramid'],
    facts: [
      { label: 'Length', value: 'One full day' },
      { label: 'Location', value: 'South of Cairo' },
    ],
    itinerary: [
      { label: 'Morning', title: 'Saqqara', stops: ['The Step Pyramid of Djoser and the royal necropolis'] },
      { label: 'Midday', title: 'Memphis', stops: ['The Memphis Open-Air Museum'] },
      { label: 'Afternoon', title: 'Dahshur', stops: ['The Bent Pyramid', 'The Red Pyramid'] },
    ],
  },
  {
    slug: 'coptic-cairo-half-day',
    title: 'Coptic Cairo: a Half Day in Old Cairo',
    shortTitle: 'Coptic Cairo',
    destination: 'cairo',
    category: 'Day programme',
    photo: 'hanging-church',
    gallery: ['cairo-skyline'],
    summary:
      'A half day among the churches and lanes of Coptic Cairo, beginning at the Hanging Church above the gate of the Roman Babylon Fortress.',
    body: [
      'Old Cairo holds some of the deepest layers of the city’s history. The Hanging Church, built above a gatehouse of the Roman Babylon Fortress, is known for its icons and carved wooden interior.',
      'From there, the visit continues through the historic lanes and nearby heritage sites. It fits neatly into a morning or an afternoon, and pairs well with a museum visit.',
    ],
    includes: ['The Hanging Church', 'Historic lanes of Old Cairo', 'Nearby heritage sites'],
    facts: [
      { label: 'Length', value: 'Half a day' },
      { label: 'Location', value: 'Old Cairo' },
    ],
    itinerary: [
      { label: 'Half day', title: 'Coptic Cairo', stops: ['The Hanging Church', 'The historic lanes and nearby heritage sites'] },
    ],
    notes: ['Which buildings are open is confirmed for the day of your visit.'],
  },
  {
    slug: 'cairo-nile-evening',
    title: 'An Evening on the Nile & a Local Market',
    shortTitle: 'Nile evening & market',
    destination: 'cairo',
    category: 'On the Nile',
    photo: 'felucca-sunset',
    gallery: ['khan-el-khalili'],
    summary:
      'Cairo at its gentlest: a felucca on the Nile as the light fades, followed by the lanterns and stalls of a traditional market.',
    body: [
      'After a day of monuments, the river is the best place to slow down. A pre-arranged felucca ride shows Cairo from the water, at its most beautiful towards sunset.',
      'If timing allows, the evening continues in a traditional market, among lamps, crafts and cafés, with time to browse at your own pace.',
    ],
    includes: ['Felucca on the Nile', 'Traditional market visit'],
    facts: [
      { label: 'Length', value: 'An evening' },
      { label: 'Location', value: 'Cairo' },
    ],
    itinerary: [
      { label: 'Evening', title: 'The Nile & the market', stops: ['A pre-arranged felucca ride', 'A traditional market, if timing allows'] },
    ],
    notes: ['Departure point and duration are agreed in advance.'],
  },
  {
    slug: 'aswan-desert-safari',
    title: 'Desert Safari from Aswan',
    shortTitle: 'Desert safari',
    destination: 'aswan',
    category: 'Adventure',
    photo: 'nubian-desert-camels',
    gallery: ['aswan-dunes-nile', 'nubian-village'],
    summary:
      'Leave the river behind for the golden dunes and open desert that rise just beyond Aswan’s west bank, the landscape of ancient Nubia.',
    body: [
      'Aswan is a desert city. Across the Nile from the Corniche, the green strip of palms ends abruptly and the sand begins: tall golden dunes, wide plateaus and a silence that feels a world away from the town.',
      'A desert safari takes you out into that landscape, where the light is at its most beautiful early in the morning and towards sunset. Tell us how you would like to explore, who is travelling and when, and we will plan the route, transport and timing with you.',
    ],
    includes: ['The desert beyond Aswan’s west bank', 'Golden dunes above the Nile', 'Nubian landscapes'],
    facts: [
      { label: 'Location', value: 'West bank desert, Aswan' },
      { label: 'Arranged', value: 'On request' },
    ],
    notes: ['Route, transport and timing are agreed with you in advance, with the heat and season in mind.'],
  },
  {
    slug: 'aswan-sandboarding',
    title: 'Sandboarding on the Dunes of Aswan',
    shortTitle: 'Sandboarding',
    destination: 'aswan',
    category: 'Adventure',
    photo: 'sandboarding',
    gallery: ['aswan-dunes-nile'],
    summary:
      'Climb the golden dunes on the edge of the desert and ride back down on a board, with the Nile and the islands of Aswan below.',
    body: [
      'The dunes on Aswan’s west bank rise steeply from the river, which makes them some of the most scenic slopes anywhere for sandboarding. The climb is part of the fun; the view from the top, across the Nile to the islands, is the reward.',
      'It suits first-timers and families as well as more adventurous travellers, and pairs naturally with a desert safari or a visit to a Nubian village. Let us know your group and dates and we will arrange the details.',
    ],
    includes: ['Sandboarding on the west bank dunes', 'Views over the Nile and Aswan’s islands'],
    facts: [
      { label: 'Location', value: 'West bank dunes, Aswan' },
      { label: 'Suits', value: 'Beginners & families' },
      { label: 'Arranged', value: 'On request' },
    ],
    notes: ['Best early in the morning or late in the afternoon, when the sand is cooler.'],
  },
  {
    slug: 'luxor-temples-on-request',
    title: 'The Temples of Luxor',
    shortTitle: 'Luxor temples',
    destination: 'luxor',
    category: 'Excursion',
    photo: 'karnak',
    gallery: ['luxor-temple', 'hatshepsut', 'karnak-obelisk'],
    summary:
      'Karnak, Luxor Temple and the West Bank, arranged around your own interests and travel plans.',
    body: [
      'The temples of Luxor are among the largest ever built. From the great temple complex of Karnak to Luxor Temple in the heart of the city and the temples of the West Bank, there is more here than any single day can hold.',
      'Tell us what you would like to see and how much time you have, and we will help you plan a Luxor visit that fits your journey.',
    ],
    includes: ['Karnak', 'Luxor Temple', 'The West Bank'],
    facts: [{ label: 'Arranged', value: 'On request' }],
  },
]

export const getExperience = (slug: string) => experiences.find((e) => e.slug === slug)
export const experiencesFor = (slugs: string[]) =>
  slugs.map((s) => getExperience(s)).filter((e): e is Experience => Boolean(e))
