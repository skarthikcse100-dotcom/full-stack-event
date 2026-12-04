import { Link } from 'react-router-dom'

const footerLinks = [
  { label: 'Home', to: '/#home' },
  { label: 'About', to: '/about-us' },
  { label: 'Services', to: '/wedding-services' },
  { label: 'Gallery', to: '/wedding-gallery' },
  { label: 'Packages', to: '/planning-packages' },
  { label: 'Contact', to: '/contact-us' },
]

export default function Footer() {
  return (
    <footer className="relative mt-12 overflow-hidden rounded-[2rem] bg-gradient-to-br from-rose-950 via-rose-900 to-amber-900 text-rose-50 shadow-[0_20px_50px_rgba(159,79,82,0.18)]">
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-amber-300/10 blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-48 w-48 rounded-full bg-rose-300/10 blur-2xl" aria-hidden="true" />
      <div className="relative grid gap-8 px-6 py-9 sm:px-8 md:grid-cols-[1fr_auto] md:items-center lg:px-10">
        <div>
          <Link to="/#home" className="font-display text-4xl leading-none text-white">
            EverAfter
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-rose-100/80">
            Thoughtful planning for the moments you will treasure forever.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3 md:max-w-md md:justify-end">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm font-medium text-rose-100/85 transition hover:text-amber-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="relative border-t border-white/15 px-6 py-4 text-center text-xs text-rose-100/70 sm:px-8 md:flex md:items-center md:justify-between md:text-left lg:px-10">
        <span>Made with love for your happily ever after.</span>
        <span className="mt-2 block md:mt-0">&copy; {new Date().getFullYear()} EverAfter. All rights reserved.</span>
      </div>
    </footer>
  )
}
