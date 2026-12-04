import { useEffect } from 'react'
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom'
import Login from './LoginForm'
import Home from './Home'
import About from './About'
import { ContactPage, GalleryPage, PackagesPage, ServicesPage } from './PublicPages'
import Layout from './Layout'
import ProtectedRoute from './ProtectedRoute'
import CustomerDashboard from './Dashboard (2).jsx'
import Catalog from './Catalog'
import Booking from './Booking'
import Budget from './Budget'
import Ledger from './Ledger'
import Invoice from './Invoice'
import Checklist from './Checklist'
import CalendarPage from './Calendar'
import Seating from './Seating'
import AdminDashboard from './Dashboard (3).jsx'
import AdminUsers from './Users'
import AdminVendors from './Vendors'
import AdminServices from './Services'
import AdminBookings from './Bookings'
import AdminPayments from './Payments'
import AdminReports from './Reports'
import VendorDashboard from './Dashboard'
import VendorServices from './Services (2).jsx'
import VendorBookings from './Bookings (2).jsx'
import VendorAvailability from './Availability'
import StaffDashboard from './StaffDashboard'
import Footer from './Footer'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      target.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}

function BeforeLoginNavbar() {
  const links = [
    { label: 'Home', to: '/#home' },
    { label: 'About', to: '/about-us' },
    { label: 'Services', to: '/wedding-services' },
    { label: 'Gallery', to: '/wedding-gallery' },
    { label: 'Packages', to: '/planning-packages' },
    { label: 'Contact', to: '/contact-us' },
  ]

  return (
    <header className="sticky top-0 z-50 px-3 py-2 backdrop-blur-md">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-rose-200/80 bg-[#fffaf7]/90 px-4 py-3 shadow-[0_16px_40px_rgba(159,79,82,0.10)] backdrop-blur-xl sm:px-6 lg:px-8">
        <Link to="/#home" className="flex shrink-0 items-center gap-2 text-slate-900">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-rose-100 to-amber-50 text-rose-700 shadow-sm" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25s-7.5-4.35-7.5-10.2A4.05 4.05 0 0 1 12 7.8a4.05 4.05 0 0 1 7.5 2.25c0 5.85-7.5 10.2-7.5 10.2Z" />
            </svg>
          </span>
          <span className="font-display text-[2rem] leading-none tracking-[-0.04em] text-slate-900">EverAfter</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.label} to={link.to} className="text-sm font-medium text-slate-600 transition hover:text-rose-700">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="rounded-full bg-gradient-to-r from-rose-600 to-rose-500 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(190,78,81,0.25)] transition hover:-translate-y-0.5">
            Login
          </Link>
        </div>

        <details className="group relative md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-rose-200 bg-[#fffaf7] text-rose-800 shadow-sm [&::-webkit-details-marker]:hidden" aria-label="Open navigation menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 group-open:hidden" aria-hidden="true">
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="hidden h-5 w-5 group-open:block" aria-hidden="true">
              <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
            </svg>
          </summary>
          <div className="absolute right-0 top-12 w-64 rounded-[1.5rem] border border-rose-200/80 bg-[#fffaf7]/95 p-4 shadow-[0_24px_45px_rgba(159,79,82,0.12)] backdrop-blur">
            <div className="flex flex-col">
              {links.map((link) => (
                <Link key={link.label} to={link.to} className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-rose-50 hover:text-rose-800">
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-3 border-t border-rose-100 pt-3">
              <Link to="/login" className="block rounded-full bg-gradient-to-r from-rose-600 to-rose-500 px-3 py-2.5 text-center text-sm font-semibold text-white">
                Login
              </Link>
            </div>
          </div>
        </details>
      </nav>
    </header>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>bv
        <Route path="/" element={<><BeforeLoginNavbar /><Home /><div className="section-shell"><Footer /></div></>} />
        <Route path="/about-us" element={<><BeforeLoginNavbar /><About /><div className="section-shell"><Footer /></div></>} />
        <Route path="/wedding-services" element={<><BeforeLoginNavbar /><ServicesPage /><div className="section-shell"><Footer /></div></>} />
        <Route path="/wedding-gallery" element={<><BeforeLoginNavbar /><GalleryPage /><div className="section-shell"><Footer /></div></>} />
        <Route path="/planning-packages" element={<><BeforeLoginNavbar /><PackagesPage /><div className="section-shell"><Footer /></div></>} />
        <Route path="/contact-us" element={<><BeforeLoginNavbar /><ContactPage /><div className="section-shell"><Footer /></div></>} />
        <Route path="/login" element={<><BeforeLoginNavbar /><Login /></>} />
        <Route element={<ProtectedRoute allowedRoles={['customer']} />}>
          <Route path="/customer" element={<Layout />}>
            <Route index element={<CustomerDashboard />} />
            <Route path="catalog" element={<Catalog />} />
            <Route path="booking" element={<Booking />} />
            <Route path="budget" element={<Budget />} />
            <Route path="ledger" element={<Ledger />} />
            <Route path="invoice" element={<Invoice />} />
            <Route path="checklist" element={<Checklist />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="seating" element={<Seating />} />
          </Route>
        </Route>
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<Layout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="vendors" element={<AdminVendors />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="reports" element={<AdminReports />} />
          </Route>
        </Route>
        <Route element={<ProtectedRoute allowedRoles={['vendor']} />}>
          <Route path="/vendor" element={<Layout />}>
            <Route index element={<VendorDashboard />} />
            <Route path="services" element={<VendorServices />} />
            <Route path="bookings" element={<VendorBookings />} />
            <Route path="availability" element={<VendorAvailability />} />
          </Route>
        </Route>
        <Route element={<ProtectedRoute allowedRoles={['staff']} />}>
          <Route path="/staff" element={<Layout />}>
            <Route index element={<StaffDashboard />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  )
}
