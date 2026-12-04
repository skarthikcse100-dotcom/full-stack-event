import { Link } from 'react-router-dom'

function PublicHero({ eyebrow, title, description, image, alt }) {
  return (
    <section className="bg-gradient-to-br from-[#fffaf7] via-white to-[#f4ebdf] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-rose-600">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[0.95] tracking-[-0.04em] text-slate-900 sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">{description}</p>
          <Link to="/login" className="mt-7 inline-flex rounded-full bg-gradient-to-r from-rose-600 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(190,78,81,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(190,78,81,0.35)]">
            Start planning
          </Link>
        </div>
        <div className="relative">
          <div className="float-soft absolute -left-6 top-6 h-24 w-24 rounded-full bg-rose-100 blur-2xl" />
          <div className="float-soft absolute -right-4 bottom-8 h-28 w-28 rounded-full bg-amber-100 blur-2xl" />
          <img
            src={image}
            alt={alt}
            className="relative h-72 w-full rounded-[2rem] border border-white/80 object-cover shadow-[0_30px_65px_rgba(15,23,42,0.12)] sm:h-96"
            width="1400"
            height="1000"
            loading="eager"
          />
        </div>
      </div>
    </section>
  )
}

function PageSectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      <p className="mt-4 leading-7 text-slate-600">{description}</p>
    </div>
  )
}

const serviceOptions = [
  {
    name: 'Decor',
    description: 'Floral mandap and stage styling, entrance decor, reception backdrops, and table details.',
    detail: 'Create a consistent look from the ceremony entrance to the reception.',
  },
  {
    name: 'Catering',
    description: 'Welcome drinks, menu planning, per-plate catering, and live food counters.',
    detail: 'Keep menu choices and guest requirements organized with your event plan.',
  },
  {
    name: 'Photography',
    description: 'Traditional photography, edited albums, wedding films, teasers, and highlights.',
    detail: 'Plan the coverage and memories you want captured across your celebration.',
  },
  {
    name: 'Event safety',
    description: 'Event-day CCTV coverage and optional aerial surveillance for outdoor events.',
    detail: 'Review event coverage options with vendors in the service catalog.',
  },
  {
    name: 'Invitations',
    description: 'Printed invitation sets and digital invitation pages with RSVP and event details.',
    detail: 'Keep invitation choices and guest responses connected to your plans.',
  },
  {
    name: 'Venue & logistics',
    description: 'Venue selection, guest transport, setup coordination, and event-day schedules.',
    detail: 'Bring the location and practical details together for a smooth celebration.',
  },
]

export function ServicesPage() {
  return (
    <main>
      <PublicHero
        eyebrow="Wedding services"
        title="Find the right people for your celebration."
        description="Explore decor, catering, photography, event-safety, and invitation services, then keep the details together with your wedding plans."
        image="/images/services-hero.jpg"
        alt="Outdoor Indian wedding mandap decorated with red flowers"
      />
      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <PageSectionHeading
            eyebrow="Explore the catalog"
            title="Services for the details that matter"
            description="Review service options and coordinate the pieces of your event in one place."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {serviceOptions.map((service, index) => (
              <article key={service.name} className="rounded-[1.75rem] border border-slate-200 bg-white/90 p-7 shadow-[0_14px_30px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_rgba(15,23,42,0.08)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 to-amber-50 font-display text-2xl text-rose-700">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-5 text-xl font-semibold text-slate-900">{service.name}</h2>
                <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-6 text-slate-500">{service.detail}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/login" className="inline-flex rounded-full border border-rose-200 px-6 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-50">
              View services in the catalog
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-rose-50/60 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <PageSectionHeading
            eyebrow="How it works"
            title="A simple service planning flow"
            description="Keep the important pieces easy to compare, review, and revisit as your plans develop."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { title: 'Discover', text: 'Browse service categories and shortlist the providers or ideas that match your day.' },
              { title: 'Compare', text: 'Review details, notes, and budget considerations so you can decide with confidence.' },
              { title: 'Coordinate', text: 'Keep bookings and service needs connected to the rest of your wedding workspace.' },
            ].map((item) => (
              <article key={item.title} className="rounded-[1.75rem] border border-rose-100 bg-white/90 p-7 shadow-[0_14px_30px_rgba(15,23,42,0.04)]">
                <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-3">
            {[{ title: 'Floral styling', image: '/images/gallery-aisle.jpg', text: 'Soft floral arrangements, aisle details, mandap framing, and layered textures for a romantic ceremony.' }, { title: 'Culinary experience', image: '/images/gallery-table.jpg', text: 'Dinner styling, welcome counters, menu flow, and guest-friendly service ideas for your reception.' }, { title: 'Photography story', image: '/images/gallery-rings.jpg', text: 'Candid moments, retrospectives, and couple portraits with a natural, emotional finish.' }].map((card) => (
              <article key={card.title} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_18px_38px_rgba(15,23,42,0.06)]">
                <img src={card.image} alt={card.title} className="h-64 w-full object-cover" loading="lazy" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{card.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_22px_52px_rgba(15,23,42,0.08)]">
              <img src="/images/about-ceremony.jpg" alt="Floral wedding ceremony arch and aisle" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Planning support</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Every service can be matched to a feeling, a moment, and a timeline.</h2>
              <p className="mt-4 leading-7 text-slate-600">From decor to event safety, each category is designed to fit into the larger planning rhythm of your celebration. Curate service ideas, compare needs, and keep each booking aligned with your day-of vision.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fffaf7] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <PageSectionHeading
            eyebrow="The finishing details"
            title="Thoughtful services shape the whole celebration"
            description="Bring the atmosphere, guest experience, and personal moments together with services that reflect your plans."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Reception styling',
                image: '/images/contact-hero.jpg',
                alt: 'Wedding reception table arrangement',
                text: 'Coordinate table settings, lighting, and the details that make guests feel welcomed.',
              },
              {
                title: 'Personal moments',
                image: '/images/about-wedding.jpg',
                alt: 'Newlyweds celebrating their wedding',
                text: 'Plan photography and keepsakes around the meaningful moments you want to remember.',
              },
              {
                title: 'Ceremony atmosphere',
                image: '/images/packages-hero.jpg',
                alt: 'Couple walking together at sunset',
                text: 'Bring your setting and service choices together for a celebration that feels like you.',
              },
            ].map((item) => (
              <article key={item.title} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_18px_38px_rgba(15,23,42,0.06)]">
                <img src={item.image} alt={item.alt} className="h-64 w-full object-cover" loading="lazy" decoding="async" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


    </main>
  )
}

const galleryItems = [
  {
    title: 'The wedding day',
    detail: 'A moment shared together',
    image: '/images/gallery-aisle.jpg',
    alt: 'Wedding aisle decorated with flowers',
  },
  {
    title: 'The ceremony setting',
    detail: 'Floral details and an outdoor aisle',
    image: '/images/gallery-rings.jpg',
    alt: 'Wedding ring displayed with flowers',
  },
  {
    title: 'Planning together',
    detail: 'Ideas take shape one detail at a time',
    image: '/images/gallery-table.jpg',
    alt: 'Wedding table set with glassware and decorations',
  },
]

export function GalleryPage() {
  return (
    <main>
      <PublicHero
        eyebrow="Wedding gallery"
        title="Ideas and moments to make the day your own."
        description="Browse a small collection of wedding and planning inspiration as you shape the look and feel of your celebration."
        image="/images/gallery-hero.jpg"
        alt="Bride and groom holding hands during their wedding"
      />
      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <PageSectionHeading
            eyebrow="A little inspiration"
            title="Moments, settings, and details"
            description="Use these sample images as inspiration; replace them with your own event gallery whenever you are ready."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <figure key={item.title} className="group overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_38px_rgba(15,23,42,0.06)]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
                  width="1200"
                  height="1500"
                  loading="eager"
                  decoding="async"
                />
                <figcaption className="p-5">
                  <h2 className="font-semibold text-slate-900">{item.title}</h2>
                  <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-rose-50/60 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <PageSectionHeading
            eyebrow="Style ideas"
            title="A few directions for your celebration"
            description="Bring together colors, textures, and details that feel reflective of your style and story."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { title: 'Garden romance', text: 'Soft flowers, neutral linens, and warm candlelight for a natural, elegant mood.' },
              { title: 'Modern minimal', text: 'Clean lines, subtle decor, and a simple palette that lets the atmosphere stand out.' },
              { title: 'Celebration by the coast', text: 'Light fabrics, ocean tones, and coastal details that feel relaxed and timeless.' },
            ].map((item) => (
              <article key={item.title} className="rounded-[1.75rem] border border-rose-100 bg-white/90 p-7 shadow-[0_14px_30px_rgba(15,23,42,0.04)]">
                <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Mood story</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">A gallery can capture the mood long before the celebration begins.</h2>
              <p className="mt-4 leading-7 text-slate-600">Use these visual cues to guide flowers, objects, décor, color combinations, and venue styling. It becomes easier to decide what feels true to your story and what should be simplified for a calmer, more cohesive experience.</p>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_22px_52px_rgba(15,23,42,0.08)]">
              <img src="/images/gallery-rings.jpg" alt="Wedding rings and floral details" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

const planningPackages = [
  {
    name: 'The first steps',
    intro: 'Start with the essentials and shape your early plans.',
    features: ['Browse wedding services', 'Save booking details', 'Build a planning checklist'],
  },
  {
    name: 'The full picture',
    intro: 'Keep bookings, priorities, and schedules connected.',
    features: ['Track your budget and ledger', 'Manage bookings and invoices', 'Keep an event calendar'],
    featured: true,
  },
  {
    name: 'The finishing touches',
    intro: 'Keep the final event details close as the day approaches.',
    features: ['Organize seating plans', 'Review your checklist', 'Keep event details together'],
  },
]

export function PackagesPage() {
  return (
    <main>
      <PublicHero
        eyebrow="Planning packages"
        title="Choose a planning path that fits your day."
        description="Explore planning toolsets for getting started, organizing the big picture, and keeping track of the finishing touches."
        image="/images/packages-hero.jpg"
        alt="Couple walking together on a beach at sunset"
      />
      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <PageSectionHeading
            eyebrow="Your planning toolkit"
            title="A useful place for every detail"
            description="These are planning collections, not priced service offers. Sign in to explore the tools available in your workspace."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {planningPackages.map((item) => (
              <article key={item.name} className={`rounded-[1.75rem] border p-7 ${item.featured ? 'border-rose-300 bg-rose-50/70 shadow-[0_18px_38px_rgba(190,78,81,0.08)]' : 'border-slate-200 bg-white/90 shadow-[0_14px_30px_rgba(15,23,42,0.04)]'}`}>
                {item.featured && <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-600">Complete planning</p>}
                <h2 className="mt-2 text-xl font-semibold text-slate-900">{item.name}</h2>
                <p className="mt-3 min-h-14 leading-6 text-slate-600">{item.intro}</p>
                <ul className="mt-6 space-y-3">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm text-slate-700">
                      <span className="text-rose-600" aria-hidden="true">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/login" className={`mt-8 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold transition ${item.featured ? 'bg-rose-600 text-white hover:bg-rose-700' : 'border border-slate-200 text-slate-700 hover:border-rose-200 hover:text-rose-700'}`}>
                  Explore the workspace
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <PageSectionHeading
            eyebrow="Built for each stage"
            title="Different support for different moments"
            description="Whether you are beginning, organizing, or in your final countdown, you can adjust how you plan."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { title: 'Early planning', text: 'Set priorities, save services, and begin a comfortable checklist that feels easy to maintain.' },
              { title: 'Middle planning', text: 'Track bookings, budget updates, and practical decisions while your timeline becomes clearer.' },
              { title: 'Final countdown', text: 'Review your day flow, seating, and details that need to be ready before the celebration starts.' },
            ].map((item) => (
              <article key={item.title} className="rounded-[1.75rem] border border-slate-200 bg-white/90 p-7 shadow-[0_14px_30px_rgba(15,23,42,0.04)]">
                <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Planning checklist</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">A strong plan is simply a clearer way to enjoy the experience.</h2>
              <p className="mt-4 leading-7 text-slate-600">From first inspiration to final details, a good planning rhythm helps avoid avoidable last-minute stress. Keep key priorities visible, revisit decisions when needed, and make room for the joyful parts of the celebration.</p>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_22px_52px_rgba(15,23,42,0.08)]">
              <img src="/images/about-team-1.jpg" alt="Couple planning their wedding journey" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export function ContactPage() {
  return (
    <main>
      <PublicHero
        eyebrow="Contact and quotes"
        title="Let's bring your wedding plans together."
        description="Start planning by exploring available services and organizing your event details in the EverAfter workspace."
        image="/images/contact-hero.jpg"
        alt="Wedding reception tables arranged for guests"
      />
      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <article className="rounded-[1.75rem] border border-rose-100 bg-white/90 p-7 shadow-[0_14px_30px_rgba(15,23,42,0.04)] sm:p-9">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Get a quote</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">Begin with the services you need</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Sign in to explore the service catalog, review vendor options, and organize booking details for your celebration.
            </p>
            <Link to="/login" className="mt-7 inline-flex rounded-full bg-gradient-to-r from-rose-600 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(190,78,81,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(190,78,81,0.35)]">
              Sign in to get started
            </Link>
          </article>
          <article className="rounded-[1.75rem] bg-rose-50/80 p-7 shadow-[0_14px_30px_rgba(15,23,42,0.04)] sm:p-9">
            <h2 className="text-xl font-semibold text-slate-900">What to have ready</h2>
            <ul className="mt-5 space-y-4 text-sm leading-6 text-slate-600">
              <li><span className="font-semibold text-slate-800">Event date:</span> your preferred date or date range.</li>
              <li><span className="font-semibold text-slate-800">Guest estimate:</span> an approximate number of attendees.</li>
              <li><span className="font-semibold text-slate-800">Services:</span> decor, catering, photography, invitations, or event safety.</li>
              <li><span className="font-semibold text-slate-800">Budget:</span> a comfortable estimate to help guide your planning.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <PageSectionHeading
            eyebrow="Support"
            title="Helpful ways to get in touch"
            description="Whether you want to ask a quick question or start a full planning conversation, there are simple ways to begin."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { title: 'Email us', text: 'hello@everafter.example.com' },
              { title: 'Call us', text: '+91 98765 43210' },
              { title: 'Office hours', text: 'Mon - Sat · 9:00 AM to 7:00 PM' },
            ].map((item) => (
              <article key={item.title} className="rounded-[1.75rem] border border-slate-200 bg-white/90 p-7 shadow-[0_14px_30px_rgba(15,23,42,0.04)]">
                <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Fast start</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Start with the essentials and build your wedding plan with clarity.</h2>
              <p className="mt-4 leading-7 text-slate-600">Share your date, guest range, and service priorities, then let the planning workspace help you organize every decision in a calm and simple way. It’s the easiest place to turn ideas into action.</p>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_22px_52px_rgba(15,23,42,0.08)]">
              <img src="/images/about-team-3.jpg" alt="Elegant wedding dinner table setup" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
