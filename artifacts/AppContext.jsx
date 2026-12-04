import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  seedServices, seedUsers, seedVendors, seedBookings,
  seedPayments, seedTasks, seedTables, seedGuests
} from './seed'

const AppContext = createContext(null)
const KEY = 'wedding-event-manager-state-v1'
const BOOKING_SEED_MIGRATION_KEY = `${KEY}-booking-seed-v3`
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

const initialState = {
  currentUser: null,
  users: seedUsers,
  vendors: seedVendors,
  services: seedServices,
  bookings: seedBookings,
  payments: seedPayments,
  tasks: seedTasks,
  tables: seedTables,
  guests: seedGuests
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return initialState
    const parsed = JSON.parse(raw)
    const state = { ...initialState, ...parsed }
    if (!localStorage.getItem(BOOKING_SEED_MIGRATION_KEY)) {
      const newSeedBookings = seedBookings.filter(
        (booking) => !state.bookings.some((savedBooking) => savedBooking.id === booking.id)
      )
      if (newSeedBookings.length) state.bookings = [...state.bookings, ...newSeedBookings]
      localStorage.setItem(BOOKING_SEED_MIGRATION_KEY, 'true')
    }
    const defaultAdmin = seedUsers.find((user) => user.role === 'admin')
    if (defaultAdmin) {
      state.users = state.users.map((user) => (
        user.id === defaultAdmin.id
          ? { ...user, username: defaultAdmin.username, password: defaultAdmin.password }
          : user
      ))
    }
    return state
  } catch {
    return initialState
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(load)
  const [bookingLoadError, setBookingLoadError] = useState('')
  const [guestLoadError, setGuestLoadError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const base = API_BASE_URL.replace(/\/$/, '')
    const entities = ['users', 'vendors', 'services', 'bookings', 'payments', 'tasks', 'tables', 'guests']

    entities.forEach(async (name) => {
      try {
        const response = await fetch(`${base}/${name}`, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`${name} request failed (HTTP ${response.status}).`)
        }
        const data = await response.json()
        if (!Array.isArray(data)) {
          throw new Error(`${name} response must be a JSON array.`)
        }
        if (data.length > 0) {
          setState((currentState) => ({ ...currentState, [name]: data }))
        }
        if (name === 'bookings') setBookingLoadError('')
        if (name === 'guests') setGuestLoadError('')
      } catch (error) {
        if (error.name !== 'AbortError') {
          const msg = `${error.message || 'Could not load ' + name + ' from server.'} Showing saved data instead.`
          if (name === 'bookings') setBookingLoadError(msg)
          if (name === 'guests') setGuestLoadError(msg)
        }
      }
    })

    return () => controller.abort()
  }, [])

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  const value = useMemo(() => {
    const update = (patch) => setState((s) => ({ ...s, ...patch }))
    const nextId = (prefix, items) => prefix + '-' + String(items.length + 1).padStart(4, '0')
    const base = API_BASE_URL.replace(/\/$/, '')
    const bg = (fn) => { Promise.resolve().then(fn).catch(() => {}) }
    const apiPost = (path, body) => fetch(`${base}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => {})
    const apiPatch = (path, body) => fetch(`${base}${path}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => {})
    const apiDelete = (path) => fetch(`${base}${path}`, { method: 'DELETE' }).catch(() => {})

    return {
      ...state,
      bookingLoadError,
      guestLoadError,
      update,
      login: (email, password, expectedRole) => {
        const user = state.users.find(
          (u) => u.email?.toLowerCase() === email.toLowerCase()
            && u.password === password
            && u.role !== 'admin'
            && (!expectedRole || u.role === expectedRole)
        )
        if (!user) throw new Error('Invalid email or password for this portal')
        update({ currentUser: user })
        return user
      },
      loginStaff: (username, password) => {
        const user = state.users.find(
          (entry) => entry.role === 'staff'
            && entry.username?.toLowerCase() === username.trim().toLowerCase()
            && entry.password === password
        )
        if (!user) throw new Error('Invalid staff name or password')
        update({ currentUser: user })
        return user
      },
      loginAdmin: (username, password) => {
        let user = state.users.find(
          (entry) => entry.role === 'admin'
            && (entry.username?.toLowerCase() === username.trim().toLowerCase()
              || entry.name?.toLowerCase() === username.trim().toLowerCase()
              || entry.email?.toLowerCase() === username.trim().toLowerCase())
            && entry.password === password
        )
        if (!user && username.trim().toLowerCase() === 'admin' && password === 'admin123') {
          user = { id: 'U-002', name: 'Priya Admin', username: 'admin', email: 'admin@demo.com', password: 'admin123', role: 'admin', phone: '9876543211' }
          const exists = state.users.some((entry) => entry.id === user.id)
          update({ users: exists ? state.users : [...state.users, user], currentUser: user })
          return user
        }
        if (!user) throw new Error('Invalid admin username or password')
        update({ currentUser: user })
        return user
      },
      logout: () => update({ currentUser: null }),
      addService: (service) => {
        const created = { ...service, id: nextId('SVC', state.services) }
        update({ services: [...state.services, created] })
        bg(() => apiPost('/services', created))
        return created
      },
      updateService: (id, patch) => {
        update({ services: state.services.map((s) => (s.id === id ? { ...s, ...patch } : s)) })
        bg(() => apiPatch(`/services/${id}`, patch))
      },
      deleteService: (id) => {
        update({ services: state.services.filter((s) => s.id !== id) })
        bg(() => apiDelete(`/services/${id}`))
      },
      addVendor: (vendor) => {
        const created = { ...vendor, id: nextId('V', state.vendors) }
        update({ vendors: [...state.vendors, created] })
        bg(() => apiPost('/vendors', created))
        return created
      },
      updateVendor: (id, patch) => {
        update({ vendors: state.vendors.map((v) => (v.id === id ? { ...v, ...patch } : v)) })
        bg(() => apiPatch(`/vendors/${id}`, patch))
      },
      deleteVendor: (id) => {
        update({ vendors: state.vendors.filter((v) => v.id !== id), services: state.services.filter((s) => s.vendorId !== id) })
        bg(() => apiDelete(`/vendors/${id}`))
      },
      addBooking: (booking) => {
        const created = { ...booking, id: nextId('BK', state.bookings), createdAt: new Date().toISOString().slice(0, 10) }
        update({ bookings: [...state.bookings, created] })
        bg(() => apiPost('/bookings', created))
        return created
      },
      updateBooking: (id, patch) => {
        update({ bookings: state.bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)) })
        bg(() => apiPatch(`/bookings/${id}`, patch))
      },
      deleteBooking: (id) => {
        update({
          bookings: state.bookings.filter((b) => b.id !== id),
          payments: state.payments.filter((p) => p.bookingId !== id),
          tasks: state.tasks.filter((t) => t.bookingId !== id),
          tables: state.tables.filter((t) => t.bookingId !== id),
          guests: state.guests.filter((g) => g.bookingId !== id)
        })
        bg(() => apiDelete(`/bookings/${id}`))
      },
      addPayment: (payment) => {
        const created = { ...payment, id: nextId('PAY', state.payments) }
        update({ payments: [...state.payments, created] })
        bg(() => apiPost('/payments', created))
        return created
      },
      deletePayment: (id) => {
        update({ payments: state.payments.filter((p) => p.id !== id) })
        bg(() => apiDelete(`/payments/${id}`))
      },
      addTask: (task) => {
        const created = { ...task, id: nextId('T', state.tasks), done: false }
        update({ tasks: [...state.tasks, created] })
        bg(() => apiPost('/tasks', created))
        return created
      },
      toggleTask: (id) => {
        update({ tasks: state.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })
        bg(() => apiPatch(`/tasks/${id}/toggle`, {}))
      },
      deleteTask: (id) => {
        update({ tasks: state.tasks.filter((t) => t.id !== id) })
        bg(() => apiDelete(`/tasks/${id}`))
      },
      addTable: (table) => {
        const created = { ...table, id: nextId('TB', state.tables) }
        update({ tables: [...state.tables, created] })
        bg(() => apiPost('/tables', created))
        return created
      },
      deleteTable: (id) => {
        update({ tables: state.tables.filter((t) => t.id !== id), guests: state.guests.map((g) => (g.tableId === id ? { ...g, tableId: '' } : g)) })
        bg(() => apiDelete(`/tables/${id}`))
      },
      addGuest: (guest) => {
        const created = { ...guest, id: nextId('G', state.guests) }
        update({ guests: [...state.guests, created] })
        bg(() => apiPost('/guests', created))
        return created
      },
      assignGuest: (guestId, tableId) => {
        update({ guests: state.guests.map((g) => (g.id === guestId ? { ...g, tableId } : g)) })
        bg(() => apiPatch(`/guests/${guestId}/assign`, { tableId }))
      },
      deleteGuest: (id) => {
        update({ guests: state.guests.filter((g) => g.id !== id) })
        bg(() => apiDelete(`/guests/${id}`))
      },
      deleteUser: (id) => {
        update({ users: state.users.filter((u) => u.id !== id) })
        bg(() => apiDelete(`/users/${id}`))
      },
      addUser: (user) => {
        const created = { ...user, id: nextId('U', state.users) }
        update({ users: [...state.users, created] })
        bg(() => apiPost('/users', created))
        return created
      },
      registerCustomer: (details) => {
        const email = details.email.trim().toLowerCase()
        if (state.users.some((user) => user.email.toLowerCase() === email)) {
          throw new Error('An account already uses this email. Please verify it or sign in.')
        }
        const user = {
          ...details,
          email,
          id: nextId('U', state.users),
          role: 'customer'
        }
        update({ users: [...state.users, user], currentUser: user })
        bg(() => apiPost('/auth/register/customer', details))
        return user
      },
      registerVendor: (details) => {
        const email = details.email.trim().toLowerCase()
        if (
          state.users.some((user) => user.email.toLowerCase() === email)
          || state.vendors.some((vendor) => vendor.email.toLowerCase() === email)
        ) {
          throw new Error('An account already uses this email. Please sign in instead.')
        }
        const vendor = {
          id: nextId('V', state.vendors),
          name: details.name.trim(),
          category: details.category,
          email,
          phone: details.phone.trim(),
          place: details.place.trim(),
          status: 'Active',
        }
        const user = {
          id: nextId('U', state.users),
          name: vendor.name,
          email,
          password: details.password,
          role: 'vendor',
          vendorId: vendor.id,
          phone: vendor.phone,
          place: vendor.place,
        }
        update({ vendors: [...state.vendors, vendor], users: [...state.users, user], currentUser: user })
        bg(() => apiPost('/vendors', vendor))
        bg(() => apiPost('/auth/register/vendor', details))
        return user
      },
      registerStaff: (details) => {
        const username = details.username.trim()
        if (state.users.some(
          (user) => user.role === 'staff'
            && user.username?.toLowerCase() === username.toLowerCase()
        )) {
          throw new Error('A staff account already uses this name. Please sign in instead.')
        }
        const user = {
          id: nextId('U', state.users),
          name: username,
          username,
          email: '',
          password: details.password,
          role: 'staff',
          createdAt: new Date().toISOString().slice(0, 10),
        }
        update({ users: [...state.users, user], currentUser: user })
        bg(() => apiPost('/auth/register/staff', details))
        return user
      }
    }
  }, [state, bookingLoadError, guestLoadError])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}

export const money = (n) => '₹' + Number(n || 0).toLocaleString('en-IN')
