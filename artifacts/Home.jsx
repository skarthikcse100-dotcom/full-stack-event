import { Link } from 'react-router-dom'

const services = [
  {
    number: '01',
    title: 'Find your people',
    description: 'Explore a curated catalog of wedding services and keep the details you love in one place.',
    accent: 'from-rose-100 to-orange-50',
  },
  {
    number: '02',
    title: 'Bring the plan together',
    description: 'Coordinate bookings, budgets, checklists, and your event calendar without losing the little details.',
    accent: 'from-amber-100 to-rose-50',
  },
  {
    number: '03',
    title: 'Enjoy the big picture',
    description: 'Keep invoices, seating plans, and the moving parts of your celebration organized as plans take shape.',
    accent: 'from-purple-100 to-rose-50',
  },
]

const galleryCards = [
  { title: 'A garden celebration', subtitle: 'Soft florals · Golden hour', image: '/images/gallery-aisle.jpg', alt: 'Wedding aisle decorated with flowers' },
  { title: 'An evening to remember', subtitle: 'Wedding rings · Floral details', image: '/images/gallery-rings.jpg', alt: 'Wedding rings displayed among flowers' },
  { title: 'A day by the coast', subtitle: 'Ocean air · Natural details', image: '/images/home-hero.jpg', alt: 'Beachside wedding ceremony' },
]

const homeMoments = [
  { title: 'A ceremony in bloom', image: '/images/services-hero.jpg', alt: 'Floral wedding ceremony setting' },
  { title: 'A moment to cherish', image: '/images/about-wedding.jpg', alt: 'Newlyweds celebrating together' },
  { title: 'An intimate gathering', image: '/images/contact-hero.jpg', alt: 'Elegant wedding reception table setting' },
  { title: 'A walk into forever', image: '/images/packages-hero.jpg', alt: 'Couple walking together at sunset' },
]

const packages = [
  {
    name: 'The first steps',
    description: 'A calm place to start shaping your celebration.',
    features: ['Browse wedding services', 'Save booking details', 'Build your checklist'],
  },
  {
    name: 'The full picture',
    description: 'Bring your plans, people, and priorities together.',
    features: ['Track your budget and ledger', 'Manage bookings and invoices', 'Keep your event calendar close'],
    featured: true,
  },
  {
    name: 'The finishing touches',
    description: 'Stay close to the details that make the day yours.',
    features: ['Organize seating plans', 'Review your checklist', 'Keep everything in one workspace'],
  },
]

export default function Home() {
  return (
    <main>
      <section id="home" className="scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#fffaf7] via-white to-[#f9f2eb]">
        <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-rose-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              Wedding planning, beautifully organized
            </p>
            <h1 className="mt-7 max-w-xl text-5xl font-semibold leading-[0.96] tracking-[-0.04em] text-slate-900 sm:text-6xl xl:text-7xl">
              Your day, your story, <span className="font-display italic text-rose-600">beautifully planned.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              Find inspiration, coordinate the details, and bring your wedding plans together in one thoughtful space.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#services" className="rounded-full bg-gradient-to-r from-rose-600 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(190,78,81,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(190,78,81,0.35)]">
                Explore the experience
              </a>
              <Link to="/login" className="rounded-full border border-slate-200 bg-white/90 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:text-rose-700">
                Get started
              </Link>
            </div>
            <div className="mt-10 flex flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center">
              <div className="flex -space-x-2" aria-hidden="true">
                <span className="h-9 w-9 rounded-full border-2 border-white bg-rose-200" />
                <span className="h-9 w-9 rounded-full border-2 border-white bg-amber-200" />
                <span className="h-9 w-9 rounded-full border-2 border-white bg-purple-200" />
              </div>
              <span>Every detail has a place. Make it yours.</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
          <div className="float-soft absolute -left-8 top-10 h-28 w-28 rounded-full bg-rose-100 blur-2xl" />
          <div className="float-soft absolute -right-6 bottom-10 h-36 w-36 rounded-full bg-amber-100 blur-3xl" />
            <figure className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/60 p-3 shadow-[0_35px_70px_rgba(15,23,42,0.12)] backdrop-blur-sm">
              <img
                src="/images/home-hero.jpg"
                alt="Beach wedding ceremony with floral decorations"
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
                width="1600"
                height="1067"
                loading="eager"
              />
              <figcaption className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/70 bg-white/85 p-4 shadow-lg backdrop-blur sm:inset-x-8 sm:bottom-8">
                <p className="font-display text-3xl leading-none text-slate-800">The day you imagined.</p>
                <p className="mt-2 text-sm text-slate-600">A little more within reach.</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">A little less overwhelm</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Everything you need to bring it together</h2>
            <p className="mt-4 leading-7 text-slate-600">From the first idea to the final details, keep your wedding plans in one welcoming workspace.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.number} className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${service.accent} font-serif text-xl text-rose-700`}>
                  {service.number}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fffaf7] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">A celebration in moments</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Little details, lasting memories</h2>
            <p className="mt-4 leading-7 text-slate-600">Explore a few different scenes to inspire the atmosphere, setting, and feeling of your day.</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeMoments.map((moment) => (
              <figure key={moment.title} className="group overflow-hidden rounded-[1.75rem] border border-white bg-white shadow-[0_18px_38px_rgba(15,23,42,0.07)]">
                <img
                  src={moment.image}
                  alt={moment.alt}
                  className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="px-5 py-4 font-medium text-slate-800">{moment.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="scroll-mt-24 bg-rose-50/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">A little inspiration</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Picture your kind of day</h2>
            </div>
            <p className="max-w-md leading-7 text-slate-600">A few starting points for a celebration that feels like you.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {galleryCards.map((card) => (
              <article key={card.title} className="group">
                <div className="relative flex aspect-[4/5] items-end overflow-hidden rounded-3xl bg-slate-100 p-6">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
                  <div className="relative text-white">
                    <p className="text-xl font-semibold">{card.title}</p>
                    <p className="mt-1 text-sm text-white/90">{card.subtitle}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Your planning toolkit</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Choose what to focus on first</h2>
            <p className="mt-4 leading-7 text-slate-600">These planning collections are a simple way to explore what you can organize in your workspace.</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {packages.map((item) => (
              <article key={item.name} className={`rounded-3xl border p-7 ${item.featured ? 'border-rose-300 bg-rose-50/70 shadow-lg shadow-rose-100' : 'border-slate-200 bg-white'}`}>
                {item.featured && <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-600">The complete workspace</p>}
                <h3 className="mt-2 text-xl font-semibold text-slate-900">{item.name}</h3>
                <p className="mt-3 min-h-14 leading-6 text-slate-600">{item.description}</p>
                <ul className="mt-6 space-y-3">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="mt-0.5 text-rose-600" aria-hidden="true">✓</span>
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

      <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Why couples choose us</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">A planning experience built to feel calm</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { title: 'Keep your priorities visible', text: 'Favorite vendors, budgets, and decision points stay in one place so nothing important gets buried.' },
              { title: 'Plan with flexibility', text: 'Move from inspiration to execution without losing the details that make the celebration feel personal.' },
              { title: 'Stay prepared together', text: 'Shared timelines and checklists help you and your partner stay aligned as the day gets closer.' },
            ].map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-lg text-rose-700">✦</div>
                <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Planning timeline</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">From inspiration to the big day</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { step: '01', title: 'Dream and shortlist', text: 'Capture styles, venue ideas, and the services that feel right for your celebration.' },
              { step: '02', title: 'Plan and organize', text: 'Create a booking list, checklists, budget notes, and reminders that keep momentum going.' },
              { step: '03', title: 'Celebrate with confidence', text: 'Stay prepared for the final weeks and keep every decision easy to revisit when needed.' },
            ].map((item) => (
              <article key={item.step} className="rounded-3xl border border-rose-100 bg-rose-50/60 p-7">
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">{item.step}</span>
                <h3 className="mt-4 text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-rose-50/50 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Signature moments</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Design a celebration that feels personal from the first idea to the final toast.</h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-600">Whether you are curating your venue, styling your table details, or tracking service reminders, the platform keeps everything thoughtfully connected for the moments that matter most.</p>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_24px_50px_rgba(15,23,42,0.08)]">
              <img src="/images/about-ceremony.jpg" alt="Bride and groom holding hands in a wedding ceremony" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { title: 'Mood boards', text: 'Save inspiration for florals, styling, décor, and color moments in one shared place.' },
              { title: 'Guest experience', text: 'Keep invitations, RSVPs, seating plans, and welcoming details easy to follow.' },
              { title: 'Day-of details', text: 'Track timelines, vendor coordination, and refresh reminders as the event approaches.' },
            ].map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-rose-700 via-rose-600 to-orange-500 px-7 py-12 text-white sm:px-12 sm:py-16">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-100">One lovely step at a time</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Ready to make room for the magic?</h2>
              <p className="mt-4 leading-7 text-rose-50">Sign in to start organizing your wedding plans and bring all the little details together.</p>
            </div>
            <Link to="/login" className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-rose-700 transition hover:-translate-y-0.5 hover:bg-rose-50">
              Get started
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-rose-100 bg-white px-4 py-6 text-center text-sm text-slate-500">
        <p>EverAfter <span aria-hidden="true">·</span> Thoughtful planning for your once-in-a-lifetime day.</p>
      </footer>
    </main>
  )
}
