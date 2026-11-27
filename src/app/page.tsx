import Image from 'next/image'
import Link from 'next/link'
import { Photo } from '@/components/Photo'
import { AswanStory, type StoryItem } from '@/components/AswanStory'
import { ExperienceCard } from '@/components/ExperienceCard'
import { CtaLink } from '@/components/Tracked'
import { getExperience } from '@/content/experiences'
import { anakob, mango } from '@/content/stays'
import anakobLogo from '../../public/brand/anakob-logo.png'
import mangoLogo from '../../public/brand/mango-logo.png'

const aswanStory: StoryItem[] = [
  {
    title: 'Philae Temple',
    text: 'The island temple of Isis, visited by day or by night for the sound and light show.',
    photo: 'philae-kiosk',
    href: '/experiences/philae-temple',
    label: 'Discover Philae',
  },
  {
    title: 'Abu Simbel',
    text: 'Ramses II’s temple to the sun, where twice a year the dawn reaches the inner shrine.',
    photo: 'abu-simbel-detail',
    href: '/experiences/abu-simbel',
    label: 'Discover Abu Simbel',
  },
  {
    title: 'Nubian villages',
    text: 'Painted houses on the west bank, and a culture with its own languages and traditions.',
    photo: 'nubian-house',
    href: '/experiences/nubian-village',
    label: 'Visit a village',
  },
  {
    title: 'Under sail',
    text: 'A felucca between the granite islands is the most peaceful way to see the river.',
    photo: 'aswan-cataract',
    href: '/experiences/felucca-sailing',
    label: 'Set sail',
  },
  {
    title: 'Edfu & Kom Ombo',
    text: 'Two great temples downriver, explored with experienced local guides.',
    photo: 'kom-ombo',
    href: '/experiences/edfu-kom-ombo',
    label: 'Explore the temples',
  },
  {
    title: 'Island life',
    text: 'Elephantine Island’s gardens, villages and traditional Nubian food.',
    photo: 'mango-lunch',
    href: '/stay/mango-guesthouse',
    label: 'Meet the island',
  },
]

const principles = [
  {
    title: 'Thoughtfully organised',
    text: 'We leave no stone unturned to find the right solution for you, and we know how valuable your time in Egypt is.',
  },
  {
    title: 'Personal planning',
    text: 'You are welcome to contact us at any time. Every journey starts with a conversation about what you would like to experience.',
  },
  {
    title: 'Local and cultural',
    text: 'Tours are led by experienced local guides, with time for Nubian culture, cuisine and customs along the way.',
  },
  {
    title: 'Shaped around you',
    text: 'Flexible arrangements, adapted to your pace, your interests and the people you are travelling with.',
  },
]

export default function Home() {
  const cairoTour = getExperience('cairo-private-giza-memphis-saqqara')!
  const aswanTours = ['abu-simbel', 'philae-temple', 'nubian-village', 'edfu-kom-ombo']
    .map((s) => getExperience(s)!)
    .filter(Boolean)
  const programmes = ['luxor-three-days', 'aswan-nubia-seven-days'].map((s) => getExperience(s)!)

  return (
    <>
      {/* 1 · Hero */}
      <section className="hero on-dark" aria-labelledby="hero-title">
        <Photo name="hero-felucca" sizes="100vw" frame="hero-media" preload />
        <p className="hero-caption" aria-hidden="true">
          Felucca · On the Nile
        </p>
        <div className="hero-content">
          <div className="container">
            <div className="hero-grid">
              <p className="eyebrow hero-in hero-in-1">Syaha Tour · Journeys through Egypt</p>
              <h1 id="hero-title" className="h-hero hero-title hero-in hero-in-2">
                Discover Egypt <em>beyond</em> the ordinary.
              </h1>
              <p className="lede hero-copy hero-in hero-in-3">
                From ancient wonders and timeless Nile journeys to authentic Nubian hospitality, discover Egypt
                through experiences designed to stay with you.
              </p>
              <div className="btn-row hero-in hero-in-4">
                <CtaLink href="/experiences" cta="hero_explore" className="btn btn--light">
                  Explore Our Experiences <span className="arrow" aria-hidden="true">→</span>
                </CtaLink>
                <CtaLink href="/plan" cta="hero_plan" className="btn btn--ghost-light">
                  Plan Your Journey
                </CtaLink>
              </div>
            </div>
            <div className="hero-foot hero-in hero-in-4">
              <nav className="hero-places" aria-label="Destinations">
                <Link href="/destinations/cairo">Cairo</Link>
                <Link href="/destinations/luxor">Luxor</Link>
                <Link href="/destinations/aswan">Aswan</Link>
              </nav>
              <a href="#discover" className="scroll-cue">
                Scroll to discover <span className="line" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · Discover Egypt */}
      <section id="discover" className="section bg-ivory" aria-labelledby="discover-title">
        <div className="container intro-grid">
          <div className="intro-media">
            <Photo
              name="hatshepsut-statue"
              frame="ratio-tall reveal-media"
              className="media-main"
              sizes="(max-width: 900px) 80vw, 40vw"
            />
            <Photo
              name="karnak-obelisk"
              frame="ratio-portrait reveal"
              className="media-inset"
              sizes="(max-width: 900px) 40vw, 20vw"
            />
          </div>
          <div className="intro-text stack">
            <p className="eyebrow reveal">Discover Egypt</p>
            <h2 id="discover-title" className="h-1 reveal">
              A land of stories. <em>A journey of your own.</em>
            </h2>
            <div className="body-copy reveal">
              <p>
                Egypt’s story goes back many thousands of years, to a time when pharaohs ruled and many gods were
                worshipped. Its best-known symbols are the Pyramids of Giza, yet the temples along the Nile, from
                the great complex of Karnak to Abu Simbel in the far south, were built on a scale that is just as
                hard to imagine.
              </p>
              <p>
                But Egypt is more than its monuments. It is the rhythm of the river, the colour of a Nubian
                village, a shared meal, a conversation with a local guide, and a story that helped shape our own.
              </p>
            </div>
            <ul className="themes reveal" aria-label="What Egypt offers">
              <li>History</li>
              <li>Living traditions</li>
              <li>Landscapes</li>
              <li>River journeys</li>
              <li>Food</li>
              <li>Encounters</li>
            </ul>
            <div className="reveal">
              <CtaLink href="/destinations" cta="discover_destinations" className="link-line">
                Explore Destinations <span aria-hidden="true">→</span>
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      {/* 3 · Destinations */}
      <section className="section bg-paper" aria-labelledby="dest-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">Explore our destinations</p>
              <h2 id="dest-title" className="h-1 reveal">
                Three cities. <em>One river.</em>
              </h2>
            </div>
            <p className="lede reveal">
              Follow the Nile from the pyramids of the north to the temples and islands of the south. Each
              destination has its own pace, its own light and its own stories.
            </p>
          </div>

          <Link href="/destinations/cairo" className="dest-cairo reveal" aria-labelledby="dest-cairo">
            <Photo name="giza-camels" frame="media--hover" sizes="100vw" />
            <div className="dest-overlay on-dark">
              <div>
                <p className="eyebrow">01 · Giza · Memphis · Saqqara</p>
                <p className="dest-name" id="dest-cairo">
                  Cairo
                </p>
              </div>
              <div className="dest-meta">
                <p>
                  The Pyramids of Giza, the Sphinx and the ancient capitals of Memphis and Saqqara, with the energy
                  of a great city all around them.
                </p>
                <span className="link-line">
                  Explore Cairo <span aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          </Link>

          <div className="dest-luxor">
            <div className="luxor-text stack">
              <p className="eyebrow reveal">02 · Karnak · Luxor Temple · West Bank</p>
              <p className="dest-big reveal">Luxor</p>
              <p className="lede reveal">
                Monumental temples on both banks of the Nile, from the forest of columns at Karnak to the terraces
                of Hatshepsut beneath the Theban cliffs.
              </p>
              <div className="reveal">
                <Link href="/destinations/luxor" className="link-line">
                  Explore Luxor <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <Link href="/destinations/luxor" className="luxor-media" aria-label="Explore Luxor">
              <Photo name="luxor-temple" frame="ratio-portrait media--hover reveal-media" sizes="(max-width: 900px) 86vw, 50vw" />
              <Photo name="ramses-luxor" frame="ratio-square reveal" className="media-inset" sizes="20vw" />
            </Link>
          </div>

          <Link href="/destinations/aswan" className="dest-aswan on-dark reveal" aria-labelledby="dest-aswan">
            <Photo name="aswan-felucca-nobles" frame="media--hover" className="aswan-media" sizes="(max-width: 900px) 100vw, 58vw" />
            <div className="aswan-text">
              <div className="stack-sm">
                <p className="eyebrow">03 · Philae · Abu Simbel · Nubia</p>
                <p className="dest-big" id="dest-aswan">
                  Aswan
                </p>
              </div>
              <div className="stack-sm">
                <p className="lede">
                  Nubian culture, Philae Temple, granite islands and feluccas: the gentlest, most beautiful stretch
                  of the Nile.
                </p>
                <span className="link-line">
                  Explore Aswan <span aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* 4 · Experiences */}
      <section className="section bg-ivory" aria-labelledby="exp-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">Experiences worth travelling for</p>
              <h2 id="exp-title" className="h-1 reveal">
                Moments that <em>stay with you.</em>
              </h2>
            </div>
            <div className="stack-sm reveal">
              <p className="lede">Ancient sites, guided excursions, river days and Nubian hospitality.</p>
              <CtaLink href="/experiences" cta="mosaic_all" className="link-line">
                Discover Experiences <span aria-hidden="true">→</span>
              </CtaLink>
            </div>
          </div>

          <div className="mosaic">
            <Link href="/experiences/abu-simbel" className="tile m-a reveal">
              <Photo name="abu-simbel" frame="ratio-landscape media--hover" sizes="(max-width: 900px) 100vw, 58vw" />
              <div className="tile-body">
                <div className="tile-top">
                  <h3 className="h-3">Temples &amp; ancient sites</h3>
                  <span className="caption">Abu Simbel</span>
                </div>
                <p>From the colossi of Ramses II to the island temple of Isis, the great monuments of the Nile.</p>
              </div>
            </Link>
            <Link href="/experiences/nubian-village" className="tile m-b reveal reveal-d1">
              <Photo name="nubian-village" frame="ratio-portrait media--hover" sizes="(max-width: 900px) 50vw, 33vw" />
              <div className="tile-body">
                <div className="tile-top">
                  <h3 className="h-4">Nubian villages</h3>
                  <span className="caption">Aswan</span>
                </div>
                <p>Colourful villages on the west bank and a culture all its own.</p>
              </div>
            </Link>
            <Link href="/experiences/cairo-private-giza-memphis-saqqara" className="tile m-c reveal">
              <Photo name="sphinx" frame="ratio-tall media--hover" sizes="(max-width: 900px) 50vw, 33vw" />
              <div className="tile-body">
                <div className="tile-top">
                  <h3 className="h-4">Guided excursions</h3>
                  <span className="caption">Giza</span>
                </div>
                <p>Private touring with local guides who bring each site to life.</p>
              </div>
            </Link>
            <Link href="/experiences/felucca-sailing" className="tile m-d reveal reveal-d1">
              <Photo name="felucca-sunset" frame="ratio-square media--hover" sizes="(max-width: 900px) 50vw, 25vw" />
              <div className="tile-body">
                <div className="tile-top">
                  <h3 className="h-4">Felucca sailing</h3>
                </div>
                <p>The Nile at the pace of the wind.</p>
              </div>
            </Link>
            <Link href="/experiences/nubian-lunch-mango" className="tile m-e reveal reveal-d2">
              <Photo name="nubian-food" frame="ratio-portrait media--hover" sizes="(max-width: 900px) 50vw, 25vw" />
              <div className="tile-body">
                <div className="tile-top">
                  <h3 className="h-4">Local cuisine</h3>
                </div>
                <p>Traditional Nubian food, shared around the table.</p>
              </div>
            </Link>
            <Link href="/stay/anakob" className="tile m-f reveal">
              <Photo name="anakob-breakfast" frame="ratio-cinema media--hover" sizes="(max-width: 900px) 100vw, 66vw" />
              <div className="tile-body">
                <div className="tile-top">
                  <h3 className="h-3">Boutique stays</h3>
                  <span className="caption">Anakob · Mango Guesthouse</span>
                </div>
                <p>Distinctive places to rest on and beside the Nile, each with its own Nubian character.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5 · Aswan */}
      <section className="section bg-nile on-dark aswan-story" aria-labelledby="aswan-title">
        <div className="container story-head">
          <div className="stack-sm">
            <p className="eyebrow reveal">Discover Aswan</p>
            <h2 id="aswan-title" className="h-1 reveal">
              Slow down. <em>You’re in Aswan.</em>
            </h2>
          </div>
          <div className="stack-sm reveal">
            <p className="lede">
              Discover a different rhythm of Egypt, where the Nile meets Nubian traditions, island life, ancient
              temples and unforgettable landscapes.
            </p>
            <CtaLink href="/destinations/aswan" cta="aswan_explore" className="btn btn--light">
              Explore Aswan <span className="arrow" aria-hidden="true">→</span>
            </CtaLink>
          </div>
        </div>
        <AswanStory items={aswanStory} />
      </section>

      {/* 6 · Anakob */}
      <section className="section bg-sand anakob-feature" aria-labelledby="anakob-title">
        <div className="container anakob-grid">
          <Photo
            name="anakob-bluehour"
            frame="anakob-hero-media parallax"
            sizes="100vw"
          />
          <div className="anakob-head stack">
            <div className="nubian-band reveal" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <p className="eyebrow reveal">Anakob · {anakob.descriptor}</p>
            <h2 id="anakob-title" className="h-1 reveal">
              The magic of Nubia, <em>from the Nile.</em>
            </h2>
            <Image src={anakobLogo} alt="Anakob" className="anakob-logo reveal" sizes="210px" />
          </div>
          <div className="anakob-copy stack">
            <p className="lede reveal">{anakob.intro}</p>
            <div className="btn-row reveal">
              <CtaLink href="/stay/anakob" cta="anakob_discover" className="btn">
                Discover Anakob <span className="arrow" aria-hidden="true">→</span>
              </CtaLink>
            </div>
          </div>
          <div className="anakob-details">
            <div className="d1 reveal">
              <Photo name="anakob-room" frame="ratio-portrait" sizes="(max-width: 900px) 50vw, 33vw" />
              <div className="figure-cap">
                <span>Nile-view bedrooms</span>
                <span>01</span>
              </div>
            </div>
            <div className="d2 reveal reveal-d1">
              <Photo name="anakob-sundeck" frame="ratio-portrait" sizes="(max-width: 900px) 50vw, 33vw" />
              <div className="figure-cap">
                <span>The sundeck</span>
                <span>02</span>
              </div>
            </div>
            <ul className="d3 feature-list reveal">
              {anakob.design.slice(0, 3).map((d) => (
                <li key={d.title}>
                  <strong>{d.title}</strong>
                  <span>{d.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7 · Mango Guesthouse */}
      <section className="section bg-paper mango" aria-labelledby="mango-title">
        <div className="container mango-grid">
          <div className="mango-text stack">
            <Image src={mangoLogo} alt="The Mango Guesthouse" className="mango-logo reveal" sizes="240px" />
            <p className="eyebrow reveal">{mango.location}</p>
            <h2 id="mango-title" className="h-2 reveal">
              An island welcome, <em>Nubian style.</em>
            </h2>
            <p className="lede reveal">{mango.intro}</p>
            <blockquote className="mango-quote reveal">
              <p style={{ margin: 0 }}>Local, traditional Nubian food, served in a garden on Elephantine Island.</p>
            </blockquote>
            <div className="reveal">
              <CtaLink href="/stay/mango-guesthouse" cta="mango_discover" className="link-line" style={{ color: 'var(--rose)' }}>
                Discover Mango Guesthouse <span aria-hidden="true">→</span>
              </CtaLink>
            </div>
          </div>
          <div className="mango-main">
            <Photo name="mango-facade" frame="ratio-landscape reveal-media" sizes="(max-width: 900px) 88vw, 58vw" />
            <Photo name="mango-lunch" frame="ratio-portrait reveal" className="media-inset" sizes="(max-width: 900px) 34vw, 20vw" />
          </div>
        </div>
      </section>

      {/* 8 · Featured tours */}
      <section className="section bg-ivory" aria-labelledby="tours-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">Featured tours</p>
              <h2 id="tours-title" className="h-1 reveal">
                Begin with <em>a single day.</em>
              </h2>
            </div>
            <p className="lede reveal">
              Private touring in Cairo and guided excursions from Aswan, each arranged around your dates and your
              group.
            </p>
          </div>

          <div className="tours-grid">
            <article className="tour-feature reveal">
              <Link href={`/experiences/${cairoTour.slug}`} tabIndex={-1} aria-hidden="true" className="tour-feature-media">
                <Photo name={cairoTour.photo} frame="ratio-landscape media--hover" sizes="(max-width: 900px) 100vw, 58vw" />
              </Link>
              <div className="tour-info stack">
                <ul className="tour-meta">
                  <li>Cairo</li>
                  {cairoTour.facts.slice(0, 2).map((f) => (
                    <li key={f.label}>{f.value}</li>
                  ))}
                </ul>
                <h3 className="h-3">
                  <Link href={`/experiences/${cairoTour.slug}`}>{cairoTour.title}</Link>
                </h3>
                <p>{cairoTour.summary}</p>
                <ul className="chips" aria-label="Included">
                  {cairoTour.includes.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <div className="btn-row">
                  <CtaLink href={`/experiences/${cairoTour.slug}`} cta="tour_cairo_details" className="btn">
                    View Tour Details <span className="arrow" aria-hidden="true">→</span>
                  </CtaLink>
                  <CtaLink href={`/plan?interest=${cairoTour.slug}`} cta="tour_cairo_inquire" className="link-line">
                    Ask about dates
                  </CtaLink>
                </div>
              </div>
            </article>
            {aswanTours.map((e) => (
              <ExperienceCard key={e.slug} e={e} sizes="(max-width: 560px) 100vw, (max-width: 1080px) 50vw, 25vw" />
            ))}
          </div>

          <div className="section-head programmes-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">Longer journeys</p>
              <h3 className="h-2 reveal">
                Or stay <em>a little longer.</em>
              </h3>
            </div>
            <p className="lede reveal">Suggested programmes for Luxor and Aswan, day by day, ready to be shaped around you.</p>
          </div>
          <div className="card-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))' }}>
            {programmes.map((e, i) => (
              <Link key={e.slug} href={`/experiences/${e.slug}`} className={`tile reveal${i ? ' reveal-d1' : ''}`}>
                <Photo name={e.photo} frame="ratio-wide media--hover" sizes="(max-width: 900px) 100vw, 50vw" />
                <div className="tile-body">
                  <div className="tile-top">
                    <h4 className="h-3">{e.shortTitle}</h4>
                    <span className="caption">{e.facts[0].value.replace(', suggested', '')}</span>
                  </div>
                  <p>{e.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9 · Why Syaha */}
      <section className="section bg-nile on-dark" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">Why travel with Syaha</p>
              <h2 id="why-title" className="h-1 reveal">
                Travel that feels <em>personal.</em>
              </h2>
            </div>
            <p className="lede reveal">
              We are passionate about good experiences, exceptional service and taking care of every detail, so
              that your time in Egypt is simple, seamless and yours.
            </p>
          </div>
          <div className="principles">
            {principles.map((p, i) => (
              <div key={p.title} className={`principle reveal${i ? ` reveal-d${Math.min(i, 2)}` : ''}`}>
                <span className="numeral">{['I', 'II', 'III', 'IV'][i]}</span>
                <h3 className="h-4">{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 · Invitation */}
      <section className="invitation on-dark" aria-labelledby="invite-title">
        <Photo name="nile-dusk" frame="bg parallax" sizes="100vw" />
        <div className="inner">
          <p className="eyebrow eyebrow--plain reveal">An invitation to begin</p>
          <h2 id="invite-title" className="h-hero reveal">
            Your Egyptian story <em>starts here.</em>
          </h2>
          <p className="lede reveal">
            Tell us what inspires you, and let us help you explore the possibilities for your next journey through
            Egypt.
          </p>
          <div className="reveal">
            <CtaLink href="/plan" cta="invitation_plan" className="btn btn--light">
              Start Planning Your Trip <span className="arrow" aria-hidden="true">→</span>
            </CtaLink>
          </div>
        </div>
      </section>
    </>
  )
}
