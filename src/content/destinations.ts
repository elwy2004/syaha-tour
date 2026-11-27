import type { PhotoKey } from './photos'

export type Highlight = { title: string; text: string; photo: PhotoKey }

export type Destination = {
  slug: 'cairo' | 'luxor' | 'aswan'
  name: string
  index: string
  region: string
  kicker: string
  summary: string
  intro: string[]
  hero: PhotoKey
  cardPhoto: PhotoKey
  highlights: Highlight[]
  /** Experience slugs that belong to this destination */
  experiences: string[]
  seo: { title: string; description: string }
}

export const destinations: Destination[] = [
  {
    slug: 'cairo',
    name: 'Cairo',
    index: '01',
    region: 'Giza · Memphis · Saqqara',
    kicker: 'Where the story begins',
    summary:
      'The Pyramids of Giza, the Sphinx and the ancient capitals of Memphis and Saqqara, with the energy of a great city all around them.',
    intro: [
      'The Pyramids of Giza are the best-known symbols of Egypt. Today they stand at the edge of the desert, yet when they were built they rose close to the banks of the Nile, and how such enormous structures were raised without machine power is still debated.',
      'A few kilometres south lie Memphis, the first capital of a unified Egypt, and the royal necropolis of Saqqara, home to the Step Pyramid of Djoser. Together they tell the earliest chapters of a story that runs the length of the river.',
    ],
    hero: 'giza-pyramids',
    cardPhoto: 'giza-camels',
    highlights: [
      {
        title: 'The Pyramids of Giza',
        text: 'The last surviving wonder of the ancient world, best seen slowly, from the plateau and from the desert beyond.',
        photo: 'giza-pyramids',
      },
      {
        title: 'The Great Sphinx',
        text: 'The guardian of the Giza plateau, carved from the living rock with the Pyramid of Khafre rising behind it.',
        photo: 'sphinx',
      },
      {
        title: 'Saqqara',
        text: 'The Step Pyramid of Djoser, the earliest of Egypt’s great stone monuments, set in a vast royal necropolis.',
        photo: 'saqqara',
      },
      {
        title: 'Memphis',
        text: 'The first capital of ancient Egypt, where the alabaster sphinx still rests among the palms.',
        photo: 'memphis',
      },
    ],
    experiences: ['cairo-private-giza-memphis-saqqara', 'cairo-pyramids-gem', 'historic-cairo', 'old-cairo-museums', 'saqqara-memphis-dahshur', 'coptic-cairo-half-day', 'cairo-nile-evening'],
    seo: {
      title: 'Cairo Tours: Giza Pyramids, Sphinx, Memphis & Saqqara',
      description:
        'Explore Cairo with Syaha Tour: a private all-inclusive day at the Giza Pyramids, the Sphinx, Memphis and Saqqara, with lunch and camels.',
    },
  },
  {
    slug: 'luxor',
    name: 'Luxor',
    index: '02',
    region: 'Karnak · Luxor Temple · West Bank',
    kicker: 'The temples of Upper Egypt',
    summary:
      'Monumental temples on both banks of the Nile, from the great complex of Karnak to the terraces of Hatshepsut.',
    intro: [
      'The temples along the Nile were built on a scale that is still hard to comprehend. The greatest of them all is the vast temple complex of Karnak in Luxor, a forest of columns built and rebuilt over two thousand years.',
      'Across the river, the West Bank holds the Theban necropolis and the terraced temple of Queen Hatshepsut, set against the cliffs of the desert.',
    ],
    hero: 'luxor-temple',
    cardPhoto: 'karnak',
    highlights: [
      {
        title: 'Karnak',
        text: 'The largest temple complex of ancient Egypt, with its great hypostyle hall of 134 papyrus columns.',
        photo: 'karnak',
      },
      {
        title: 'Luxor Temple',
        text: 'A temple in the heart of the modern city, at its most atmospheric as the evening light turns the stone gold.',
        photo: 'luxor-temple',
      },
      {
        title: 'Temple of Hatshepsut',
        text: 'The mortuary temple of Egypt’s great female pharaoh, rising in terraces beneath the Theban cliffs.',
        photo: 'hatshepsut',
      },
      {
        title: 'Valley of the Kings',
        text: 'The royal necropolis of the New Kingdom, its tombs painted with the journey of the sun through the night.',
        photo: 'kv-tomb',
      },
    ],
    experiences: ['luxor-three-days', 'luxor-temples-on-request'],
    seo: {
      title: 'Luxor: Karnak, Luxor Temple & the West Bank',
      description:
        'Discover Luxor with Syaha Tour: Karnak, Luxor Temple and the temples of the West Bank, arranged around your own plans.',
    },
  },
  {
    slug: 'aswan',
    name: 'Aswan',
    index: '03',
    region: 'Philae · Abu Simbel · Nubia',
    kicker: 'Where the Nile slows down',
    summary:
      'Nubian culture, Philae Temple, granite islands and feluccas: the gentlest, most beautiful stretch of the Nile.',
    intro: [
      'Aswan lies around 900 kilometres south of Cairo, and it has a great deal to offer: temples, history, outdoor activities, eco-friendly sightseeing, or simply relaxing aboard a felucca. It is a family-friendly destination, rich in history, culture and art.',
      'From here, guided tours reach some of the most significant sites in Egypt, including Philae Temple, the temples of Abu Simbel, Edfu and Kom Ombo, and the Aswan High Dam. Along the way there is time for traditional Nubian culture, cuisine and customs, and all tours are led by experienced local guides.',
    ],
    hero: 'aswan-aerial',
    cardPhoto: 'aswan-felucca-nobles',
    highlights: [
      {
        title: 'Philae Temple',
        text: 'Built to honour the goddess Isis, and the last temple built in the classical Egyptian style. Visit by day, or return at night for the sound and light show.',
        photo: 'philae',
      },
      {
        title: 'Abu Simbel',
        text: 'Ramses II’s temple to the sun gods. On two days each year the first rays of the morning sun reach deep inside to light the inner shrine.',
        photo: 'abu-simbel',
      },
      {
        title: 'Nubian villages',
        text: 'Brightly painted villages on the west bank, home to a people with their own languages and traditions, ideal for a half-day visit.',
        photo: 'nubian-house',
      },
      {
        title: 'Felucca sailing',
        text: 'Drift between the granite islands under a cotton sail, the way the river has been travelled for centuries.',
        photo: 'aswan-west-bank',
      },
    ],
    experiences: [
      'aswan-nubia-seven-days',
      'abu-simbel',
      'philae-temple',
      'nubian-village',
      'edfu-kom-ombo',
      'felucca-sailing',
      'nubian-lunch-mango',
      'aswan-desert-safari',
      'aswan-sandboarding',
    ],
    seo: {
      title: 'Aswan Tours & Excursions: Philae, Abu Simbel & Nubian Villages',
      description:
        'Aswan tours and excursions with experienced local guides: Philae Temple, Abu Simbel, Edfu and Kom Ombo, the High Dam, Nubian villages and felucca sailing.',
    },
  },
]

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug)
