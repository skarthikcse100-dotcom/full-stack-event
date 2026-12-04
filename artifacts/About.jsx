import { Link } from 'react-router-dom'

const teamSlots = [
  { number: '01', image: '/images/about-team-1.jpg', alt: 'Illustrative planning meeting with two colleagues' },
  { number: '02', image: '/images/about-team-2.jpg', alt: 'Illustrative colleagues working together' },
  { number: '03', image: '/images/about-team-3.jpg', alt: 'Illustrative team meeting around a table' },
]
const certificateSlots = ['01', '02']

const articles = [
  {
    category: 'Planning',
    title: 'A calmer way to start wedding planning',
    description: 'Begin with your priorities, set a comfortable budget, and keep the next steps somewhere everyone can find them.',
  },
  {
    category: 'Organization',
    title: 'Keep your wedding details in one place',
    description: 'A shared checklist, calendar, and booking overview can make it easier to stay on top of changing plans.',
  },
  {
    category: 'Your celebration',
    title: 'Make a seating plan that feels like you',
    description: 'Think about the conversations and connections you would love to see around the table.',
  },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 leading-7 text-slate-600">{description}</p>}
    </div>
  )
}

export default function About() {
  return (
    <main>
      <section className="bg-gradient-to-br from-[#fffaf7] via-white to-[#f5ecdf] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">About EverAfter</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[0.95] tracking-[-0.04em] text-slate-900 sm:text-6xl">
              Thoughtful tools for the day you have been dreaming of.
            </h1>
            <p className="mt-5 max-w-xl leading-7 text-slate-600">
              EverAfter brings wedding service discovery and planning essentials together, helping couples keep bookings, budgets, schedules, and details organized.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-600">
              <span className="rounded-full border border-rose-200 bg-white/80 px-4 py-2">Elegant coordination</span>
              <span className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2">Thoughtful planning</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-6 top-8 h-24 w-24 rounded-full bg-rose-100 blur-2xl" />
            <div className="absolute -right-4 bottom-8 h-24 w-24 rounded-full bg-amber-100 blur-2xl" />
            <img
              src="/images/about-wedding.jpg"
              alt="A couple celebrating their wedding with a bouquet"
              className="relative h-72 w-full rounded-[2rem] border border-white/80 object-cover shadow-[0_30px_65px_rgba(15,23,42,0.12)] sm:h-96"
              width="1600"
              height="1067"
              loading="eager"
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-rose-100 bg-white p-7 shadow-sm sm:p-9">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Our story</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">A simpler place to bring plans together</h2>
            <p className="mt-4 leading-7 text-slate-600">
              EverAfter is designed around one idea: wedding planning feels more manageable when the important details have a home. Discover services, manage bookings, and keep budgets, checklists, invoices, calendars, and seating plans together.
            </p>
            <div className="mt-6 rounded-2xl bg-rose-50 p-5">
              <p className="text-sm font-semibold text-rose-800">Company origin and milestones</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Add your founding story, the year your company began, and milestones here.
              </p>
            </div>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-9">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Company details</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">Wedding event management</h2>
            <dl className="mt-6 divide-y divide-slate-200">
              <div className="py-4">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">What we do</dt>
                <dd className="mt-1 text-slate-700">Wedding services, bookings, and event planning tools</dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Company location</dt>
                <dd className="mt-1 text-slate-700">Add your business address or service area</dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Contact details</dt>
                <dd className="mt-1 text-slate-700">Add your official phone number and email address</dd>
              </div>
            </dl>
          </article>
        </div>
      </section>

      <section className="bg-rose-50/60 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The people behind it"
            title="Meet our team"
            description="These sample photos are illustrative. Replace them with your own team portraits, names, and roles."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teamSlots.map((slot) => (
              <article key={slot.number} className="overflow-hidden rounded-3xl border border-rose-100 bg-white p-4 shadow-sm">
                <img
                  src={slot.image}
                  alt={slot.alt}
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                  width="1200"
                  height="800"
                  loading="eager"
                  decoding="async"
                />
                <div className="px-2 pb-2 pt-4">
                  <h3 className="font-semibold text-slate-900">Team member {slot.number}</h3>
                  <p className="mt-1 text-sm text-slate-500">Add name and role</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why we do this"
            title="A wedding planning experience designed around calm and clarity"
            description="We believe thoughtful planning helps couples enjoy the process as much as the celebration itself."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { title: 'Clarity in the details', text: 'From venue planning to guest experience, every decision feels easier when the information is accessible in one place.' },
              { title: 'Support from start to finish', text: 'Whether you are exploring service ideas or finalizing final checks, a clear planning flow keeps momentum moving.' },
              { title: 'A day that feels personal', text: 'The more organized your details are, the more space you have to enjoy the heartfelt moments that matter most.' },
            ].map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-rose-50/60 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_22px_52px_rgba(15,23,42,0.08)]">
              <img src="/images/about-team-1.jpg" alt="Team planning together" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Our approach</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">We make the planning journey feel more natural and less overwhelming.</h2>
              <p className="mt-4 leading-7 text-slate-600">Every detail is treated as part of a bigger story: the guest flow, the service coordination, the emotional rhythm of the day, and the comfort of knowing nothing is missed. We design the experience to help couples move through decisions with confidence.</p>
            </div>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { title: 'Thoughtful planning', text: 'We help simplify the decisions that matter most while keeping the emotional side of the celebration front and center.' },
              { title: 'Clear communication', text: 'A shared overview keeps service details, timelines, and responsibilities visible for everyone involved.' },
              { title: 'Built for real life', text: 'The experience is designed to adapt to changing plans without creating stress or confusion.' },
            ].map((item) => (
              <article key={item.title} className="rounded-3xl border border-rose-100 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Kind words"
            title="Customer experiences"
            description="Share approved feedback from your customers here. Their real words help future couples get to know your company."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {['Customer story 01', 'Customer story 02', 'Customer story 03'].map((story) => (
              <article key={story} className="rounded-3xl border border-slate-200 bg-white p-7">
                <p className="font-serif text-4xl text-rose-300" aria-hidden="true">“</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">Add an approved customer testimonial here.</p>
                <p className="mt-6 text-sm font-semibold text-slate-800">{story}</p>
                <p className="mt-1 text-xs text-slate-500">Add customer name or event details</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-rose-50/60 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Credentials"
            title="Certificates and recognition"
            description="Add your company's valid certificates, awards, or professional memberships. Replace each placeholder with verified details."
          />
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            {certificateSlots.map((certificate) => (
              <article key={certificate} className="flex min-h-48 items-center gap-5 rounded-3xl border border-dashed border-rose-300 bg-white p-6">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-600" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 3.75h8.5L19 8.25v12H6zM14 3.75v4.5h5M9 13h7M9 16.5h5" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-rose-600">Certificate {certificate}</p>
                  <h3 className="mt-1 font-semibold text-slate-900">Add certificate name</h3>
                  <p className="mt-1 text-sm text-slate-500">Add issuing organization and year</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="From our journal"
            title="Articles and planning ideas"
            description="Helpful reads to make wedding planning feel a little easier."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {articles.map((article) => (
              <article key={article.title} className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-600">{article.category}</p>
                <h3 className="mt-4 text-xl font-semibold leading-snug text-slate-900">{article.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{article.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-3xl bg-gradient-to-r from-rose-700 to-orange-500 p-8 text-white sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold">Let's plan something meaningful.</h2>
            <p className="mt-2 text-sm text-rose-50">Sign in to explore the EverAfter planning workspace.</p>
          </div>
          <Link to="/login" className="inline-flex shrink-0 justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-50">
            Get started
          </Link>
        </div>
      </section>
    </main>
  )
}
