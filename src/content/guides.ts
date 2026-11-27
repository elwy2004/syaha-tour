import type { PhotoKey } from './photos'

/**
 * Destination field guides, adapted from Syaha Tour's own planning guides
 * (Cairo & Giza illustrated guide, Luxor tourism guide, Aswan 7-day guide).
 * Visit times are the guides' own estimates; nothing here is a price or a
 * booking guarantee.
 */

export type GuideSite = { name: string; text: string; time?: string }

export type GuideArea = {
  name: string
  kicker: string
  photo: PhotoKey
  sites: GuideSite[]
}

export type Guide = {
  title: string
  lede: string
  areas: GuideArea[]
  /** Who it suits: optional ways to shape a visit */
  byTraveller?: { who: string; plan: string }[]
  practical: { title: string; text: string }[]
  /** Programme experiences built from this guide */
  programmes: string[]
}

export const guides: Record<'cairo' | 'luxor' | 'aswan', Guide> = {
  cairo: {
    title: 'Cairo & Giza, area by area',
    lede: 'Pyramids, museums, Islamic and Coptic Cairo, and the older pyramid fields to the south, grouped so that each day stays in one part of the city.',
    areas: [
      {
        name: 'The Pyramids & ancient Giza',
        kicker: 'Giza Plateau',
        photo: 'sphinx',
        sites: [
          { name: 'The Great Pyramid of Khufu', text: 'Built around the 26th century BC and the tallest structure made by people for thousands of years. The interior can be entered with a separate ticket.' },
          { name: 'Pyramids of Khafre & Menkaure', text: 'Khafre still keeps part of its original casing near the summit; Menkaure, the smallest of the three, is surrounded by satellite pyramids and temple remains.' },
          { name: 'The Great Sphinx', text: 'A lion’s body with a human head, carved beside the causeway to Khafre’s pyramid.' },
          { name: 'The panoramic viewpoint', text: 'The classic wide view of all three pyramids together, and the best place for photographs of the plateau.' },
        ],
      },
      {
        name: 'Museums & Egyptian history',
        kicker: 'Giza · Tahrir · Fustat',
        photo: 'grand-egyptian-museum',
        sites: [
          { name: 'Grand Egyptian Museum', text: 'A major museum of ancient Egyptian civilisation near the pyramids, with monumental galleries and the Tutankhamun collection. Tickets are timed.' },
          { name: 'The Egyptian Museum, Tahrir', text: 'The historic museum on Tahrir Square, with statues, jewellery and papyri from every period.' },
          { name: 'National Museum of Egyptian Civilization', text: 'The story of Egypt across the ages, and the Royal Mummies Hall.' },
          { name: 'Museum of Islamic Art', text: 'Ceramics, metalwork, woodwork, textiles and manuscripts from across the Islamic world.' },
        ],
      },
      {
        name: 'Islamic & historic Cairo',
        kicker: 'The medieval city',
        photo: 'khan-el-khalili',
        sites: [
          { name: 'The Citadel & Mosque of Muhammad Ali', text: 'A fortress begun under Salah al-Din in the 12th century, with Ottoman domes and wide views over the city.' },
          { name: 'Sultan Hassan & Al-Rifa’i', text: 'A monumental Mamluk mosque and madrasa beside the later, richly decorated Al-Rifa’i Mosque.' },
          { name: 'Al-Muizz Street', text: 'Mosques, madrasas, gates and old houses from several Islamic periods, best explored on foot with a guide.' },
          { name: 'Khan el-Khalili', text: 'The great bazaar: lamps, crafts, jewellery and old cafés in a maze of lanes.' },
        ],
      },
      {
        name: 'Coptic Cairo & Old Cairo',
        kicker: 'Babylon Fortress',
        photo: 'hanging-church',
        sites: [
          { name: 'The Hanging Church', text: 'Built above a gatehouse of the Roman Babylon Fortress, with icons and a carved wooden interior.' },
          { name: 'Ben Ezra Synagogue', text: 'A historic synagogue known for the Cairo Geniza documents. Access arrangements vary.' },
          { name: 'Abdeen & Manial palaces', text: 'Royal palaces of modern Egypt; Manial blends Egyptian, Ottoman, Persian and European styles among its gardens.' },
        ],
      },
      {
        name: 'Day trips south of the city',
        kicker: 'Saqqara · Memphis · Dahshur',
        photo: 'dahshur',
        sites: [
          { name: 'Saqqara', text: 'The Step Pyramid of Djoser, one of the earliest large stone monuments in Egypt.', time: 'Full day with Memphis & Dahshur' },
          { name: 'Memphis', text: 'The open-air museum of Egypt’s first capital, with its colossal statue of Ramses II and alabaster sphinx.' },
          { name: 'Dahshur', text: 'The Bent Pyramid and the Red Pyramid, where pyramid building was perfected before Giza.' },
          { name: 'A felucca on the Nile', text: 'An unhurried sail through the heart of Cairo, at its best towards sunset.' },
        ],
      },
    ],
    practical: [
      { title: 'One area a day', text: 'Giza, historic Cairo and Old Cairo sit far apart in city traffic, so each day is planned around one of them.' },
      { title: 'Allow a full day for Saqqara', text: 'Saqqara, Memphis and Dahshur are separate sites outside central Cairo, best combined into one day with private transport.' },
      { title: 'Special tickets', text: 'The Great Pyramid interior and some museum halls need their own tickets, which are checked before they are promised.' },
      { title: 'Clear inclusions', text: 'Every quote states whether tickets, lunch, drinks, boat rides and tips are included.' },
    ],
    programmes: ['cairo-pyramids-gem', 'historic-cairo', 'old-cairo-museums', 'saqqara-memphis-dahshur', 'coptic-cairo-half-day', 'cairo-nile-evening', 'cairo-private-giza-memphis-saqqara'],
  },

  luxor: {
    title: 'Luxor, bank by bank',
    lede: 'Temples and museums on the East Bank, mortuary temples and royal tombs on the West Bank, and lesser-known sites for travellers who want to go further.',
    areas: [
      {
        name: 'East Bank: temples & museums',
        kicker: 'The living city',
        photo: 'avenue-sphinxes',
        sites: [
          { name: 'Karnak Temple Complex', text: 'The Great Hypostyle Hall, the Sacred Lake, obelisks and the Open-Air Museum. A sound and light show may run in the evening.', time: '2–3 hours' },
          { name: 'Luxor Temple', text: 'Colossal statues of Ramses II, colonnades and the Abu Haggag Mosque within the precinct. Beautiful in the evening.', time: '1–1.5 hours' },
          { name: 'Avenue of Sphinxes', text: 'The ceremonial road between Karnak and Luxor Temple, lined with sphinxes and ram-headed statues.' },
          { name: 'Luxor Museum', text: 'A small, beautifully presented collection of finds from ancient Thebes.', time: '1–1.5 hours' },
          { name: 'Mummification Museum', text: 'How the ancient Egyptians prepared the dead for eternity: materials, tools and beliefs.', time: '45–75 min' },
        ],
      },
      {
        name: 'West Bank: mortuary temples',
        kicker: 'Across the river',
        photo: 'medinet-habu',
        sites: [
          { name: 'Temple of Hatshepsut', text: 'The terraced temple at Deir el-Bahari, set against the cliffs.', time: '1.5–2 hours' },
          { name: 'Colossi of Memnon', text: 'Two giant seated statues from the temple of Amenhotep III.', time: '15–30 min' },
          { name: 'Medinet Habu', text: 'The temple of Ramesses III, with great gateways and some of the finest reliefs in Egypt.', time: '1–1.5 hours' },
          { name: 'The Ramesseum', text: 'The mortuary temple of Ramesses II, with fallen colossi and historical reliefs.', time: '45–75 min' },
          { name: 'Deir el-Medina', text: 'The village and painted tombs of the artisans who built the royal tombs.', time: '1–1.5 hours' },
        ],
      },
      {
        name: 'The royal valleys',
        kicker: 'Kings & queens',
        photo: 'kv-tomb',
        sites: [
          { name: 'Valley of the Kings', text: 'The New Kingdom royal necropolis. The standard ticket covers a selection of tombs; Tutankhamun (KV62), Seti I (KV17) and Ramesses VI (KV9) need their own.', time: '2–3 hours' },
          { name: 'Notable royal tombs', text: 'Ramesses III, Ramesses IV, Merenptah, Amenhotep II, Thutmose III and Horemheb, depending on which are open on the day.' },
          { name: 'Valley of the Queens', text: 'Tombs of queens and royal children, including the vividly painted tomb of Nefertari (QV66), visited on a special ticket.', time: '1–2 hours' },
        ],
      },
      {
        name: 'Nobles’ tombs & quieter sites',
        kicker: 'For the curious',
        photo: 'colossi-memnon',
        sites: [
          { name: 'Tombs of the Nobles', text: 'Scenes of farming, crafts and daily life in the tombs of officials and scribes: Nakht, Mennah, Rekhmire, Ramose and Sennedjem.', time: 'Half a day' },
          { name: 'Asasif, Khokha & Dra’ Abu el-Naga', text: 'Wider necropolis areas for specialist, tomb-focused journeys.' },
          { name: 'Dendera', text: 'The remarkably preserved temple of Hathor, north of Luxor in Qena, as a separate day trip.' },
          { name: 'Esna, Tod & Armant', text: 'The Temple of Khnum at Esna and smaller temple sites south of Luxor, as specialist excursions.' },
        ],
      },
    ],
    byTraveller: [
      { who: 'First visit', plan: 'Karnak, Luxor Temple, the Valley of the Kings, Hatshepsut’s temple and the Colossi of Memnon.' },
      { who: 'Tomb enthusiasts', plan: 'The Valley of the Kings with special tombs, the Valley of the Queens and selected Nobles’ tombs.' },
      { who: 'Museum lovers', plan: 'Luxor Museum and the Mummification Museum, alongside guided temple visits.' },
      { who: 'Families & slower travellers', plan: 'Fewer tombs, more rest, and close attention to walking distances and drop-off points.' },
      { who: 'Specialists', plan: 'Deir el-Medina, Asasif, Dra’ Abu el-Naga, Khokha, Tod, Armant, Dendera and Esna.' },
    ],
    practical: [
      { title: 'Two banks, two days', text: 'Karnak and Luxor Temple are about 2.5 km apart on the East Bank. The West Bank is reached by bridge or boat, and the route is planned to avoid doubling back.' },
      { title: 'Tombs', text: 'Comfortable shoes, water, steps, narrow passages and heat. Open tombs rotate for conservation, so the selection is confirmed close to the date.' },
      { title: 'Hot-air balloons', text: 'Possible at dawn, but always subject to weather, permits and the operator. Never promised before it is confirmed.' },
      { title: 'Guides & photography', text: 'Qualified guides in your language. Photography rules and charges differ from site to site.' },
    ],
    programmes: ['luxor-three-days', 'luxor-temples-on-request'],
  },

  aswan: {
    title: 'Aswan & Nubia, area by area',
    lede: 'The city and its islands, the Nubian west bank, the great temples to the south, and the road north to Kom Ombo and Edfu.',
    areas: [
      {
        name: 'In the city',
        kicker: 'Aswan',
        photo: 'unfinished-obelisk',
        sites: [
          { name: 'Philae Temple', text: 'The temple of Isis on Agilkia Island, reached by boat.', time: '2–3 hours' },
          { name: 'The Unfinished Obelisk', text: 'An obelisk still lying in its granite quarry, showing exactly how the ancients cut stone.', time: '45–60 min' },
          { name: 'The High Dam', text: 'The great modern engineering landmark south of the city.', time: '30–60 min' },
          { name: 'Nubian Museum', text: 'The history, archaeology and culture of Nubia.', time: '1.5–2 hours' },
          { name: 'Elephantine & the Nilometer', text: 'The island’s ancient remains, its Nilometer and the Aswan Museum.' },
          { name: 'Kitchener’s Island', text: 'The botanical garden, reached by boat.', time: '1–2 hours' },
          { name: 'The old souq & the Corniche', text: 'Shopping, cafés and an evening walk along the river.', time: '1–2 hours' },
        ],
      },
      {
        name: 'The west bank, desert & villages',
        kicker: 'Nubia',
        photo: 'nubian-village',
        sites: [
          { name: 'Tombs of the Nobles & Qubbet el-Hawa', text: 'Rock-cut tombs high above the river, with a climb and wide Nile views.' },
          { name: 'Monastery of St Simeon', text: 'A historic Coptic monastery in the desert, reached by boat and then on foot or by local transport.' },
          { name: 'Mausoleum of the Aga Khan', text: 'Seen from the river and the surrounding hills.' },
          { name: 'Gharb Soheil', text: 'A colourful Nubian village of painted houses and crafts, with optional Nubian hospitality.', time: '2–3 hours' },
          { name: 'Felucca between the islands', text: 'The islands and the sunset from the water.', time: '1–2 hours' },
          { name: 'Desert safari', text: 'The golden dunes and open desert that begin just beyond the west bank.' },
          { name: 'Sandboarding', text: 'Ride down the west bank dunes, with the Nile and the islands below.' },
        ],
      },
      {
        name: 'South of Aswan',
        kicker: 'Abu Simbel & Lake Nasser',
        photo: 'abu-simbel-detail',
        sites: [
          { name: 'Abu Simbel', text: 'The Great Temple of Ramses II and the Temple of Nefertari, as a full day from Aswan.', time: 'About 10–12 hours' },
          { name: 'Kalabsha', text: 'A temple moved to New Kalabsha to save it from the waters of Lake Nasser.' },
          { name: 'Beit el-Wali', text: 'A small rock-cut temple of Ramses II, visited when access can be arranged.' },
          { name: 'The Lake Nasser temples', text: 'Amada, Wadi el-Sebua, Dakka and Maharraqa, usually reached by boat on a specially organised trip.' },
        ],
      },
      {
        name: 'North of Aswan',
        kicker: 'On the road to Luxor',
        photo: 'edfu',
        sites: [
          { name: 'Kom Ombo', text: 'A rare double temple on a bend of the river, with the Crocodile Museum beside it.' },
          { name: 'Edfu', text: 'The Temple of Horus, one of the best preserved in Egypt, usually combined with the journey to Luxor.' },
        ],
      },
    ],
    practical: [
      { title: 'Car and boat', text: 'A private vehicle for the sites on land, and a boat for Philae, the islands and the Nubian villages.' },
      { title: 'Abu Simbel', text: 'Around 280–300 km each way from Aswan. The departure time is set by the transport arrangements on the day.' },
      { title: 'Lake Nasser', text: 'The remote temples depend on a boat programme and site access, so they are never sold as an ordinary day trip.' },
      { title: 'Heat & walking', text: 'Climbs, heat and water are discussed in advance, especially for older travellers and anyone with limited mobility.' },
    ],
    programmes: ['aswan-nubia-seven-days', 'abu-simbel', 'philae-temple', 'nubian-village', 'aswan-desert-safari', 'aswan-sandboarding'],
  },
}
