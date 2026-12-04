import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useApp } from './AppContext'

const navigation = {
  customer: [
    { to: '/customer', label: 'Dashboard', end: true },
    { to: '/customer/catalog', label: 'Catalog' },
    { to: '/customer/booking', label: 'Bookings' },
    { to: '/customer/budget', label: 'Budget' },
    { to: '/customer/ledger', label: 'Ledger' },
    { to: '/customer/invoice', label: 'Invoice' },
    { to: '/customer/checklist', label: 'Checklist' },
    { to: '/customer/calendar', label: 'Calendar' },
    { to: '/customer/seating', label: 'Seating Plan' }
  ],
  admin: [
    { to: '/admin', label: 'Dashboard', end: true },
    { to: '/admin/users', label: 'Users' },
    { to: '/admin/vendors', label: 'Vendors' },
    { to: '/admin/services', label: 'Catalog' },
    { to: '/admin/bookings', label: 'Bookings' },
    { to: '/admin/payments', label: 'Payments' },
    { to: '/admin/reports', label: 'Reports' }
  ],
  vendor: [
    { to: '/vendor', label: 'Dashboard', end: true },
    { to: '/vendor/services', label: 'My Services' },
    { to: '/vendor/bookings', label: 'Bookings' },
    { to: '/vendor/availability', label: 'Availability' }
  ],
  staff: [
    { to: '/staff', label: 'Dashboard', end: true }
  ]
}

export default function Layout() {
  const { currentUser, logout } = useApp()
  const navigate = useNavigate()
  const links = navigation[currentUser.role] || []

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-5 border-b border-slate-800">
          <p className="text-white font-extrabold text-lg">Wedding Manager</p>
          <p className="text-xs text-slate-400 mt-1 capitalize">{currentUser.role} portal</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                'block px-3 py-2 rounded-lg text-sm font-medium ' +
                (isActive ? 'bg-rose-600 text-white' : 'hover:bg-slate-800 hover:text-white')
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <p className="text-sm font-semibold text-white">{currentUser.name}</p>
          <p className="text-xs text-slate-400">{currentUser.email || currentUser.username}</p>
          <button
            onClick={() => { logout(); navigate('/login') }}
            className="mt-3 w-full btn-secondary"
          >
            Sign out
          </button>
        </div>
      </aside>
      <main className="flex min-w-0 flex-1 flex-col p-6 lg:p-8">
        <div className="flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
