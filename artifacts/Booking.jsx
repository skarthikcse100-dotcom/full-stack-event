import { useState } from 'react'
import { useApp, money } from './AppContext'
import { Card, Badge, Table, Empty, statusTone } from './ui'

export default function Booking() {
  const { currentUser, bookings, bookingLoadError, services, addBooking, updateBooking, deleteBooking } = useApp()
  const [form, setForm] = useState({ eventDate: '', venue: '', guests: 100, notes: '' })
  const [selected, setSelected] = useState([])
  const myBookings = bookings.filter((b) => b.customerId === currentUser.id)

  const toggle = (id) => setSelected(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id])
  const chosen = services.filter((s) => selected.includes(s.id))
  const estimate = chosen.reduce((sum, s) => sum + s.price * (s.unit === 'per plate' ? Number(form.guests || 0) : s.unit === 'per card' ? 100 : 1), 0)

  const create = (e) => {
    e.preventDefault()
    if (!form.eventDate || !form.venue || selected.length === 0) return
    addBooking({
      customerId: currentUser.id,
      customerName: currentUser.name,
      eventDate: form.eventDate,
      venue: form.venue,
      guests: Number(form.guests),
      status: 'Pending',
      notes: form.notes,
      items: chosen.map((s) => ({
        serviceId: s.id, name: s.name, category: s.category, price: s.price,
        quantity: s.unit === 'per plate' ? Number(form.guests) : s.unit === 'per card' ? 100 : 1
      }))
    })
    setForm({ eventDate: '', venue: '', guests: 100, notes: '' })
    setSelected([])
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Bookings</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="Create booking" subtitle="Select services and event details">
          <form onSubmit={create} className="space-y-3">
            <div><label className="label">Event date</label><input type="date" className="input" value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} required /></div>
            <div><label className="label">Venue</label><input className="input" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} required /></div>
            <div><label className="label">Expected guests</label><input type="number" min="1" className="input" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} /></div>
            <div><label className="label">Notes</label><textarea rows="3" className="input" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
            <div>
              <label className="label">Services</label>
              <div className="max-h-48 overflow-y-auto border border-slate-200 rounded-lg divide-y">
                {services.map((s) => (
                  <label key={s.id} className="flex items-center gap-3 p-3 text-sm hover:bg-slate-50">
                    <input type="checkbox" checked={selected.includes(s.id)} onChange={() => toggle(s.id)} />
                    <span className="flex-1">{s.name}</span>
                    <span className="text-xs text-slate-500">{money(s.price)}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="flex justify-between font-bold"><span>Estimated total</span><span>{money(estimate)}</span></div>
            <button className="btn-primary w-full">Create booking</button>
          </form>
        </Card>
        <div className="lg:col-span-2">
          <Card title="My bookings">
            {bookingLoadError && <p role="alert" className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">{bookingLoadError}</p>}
            {myBookings.length === 0 ? <Empty text="No bookings yet." /> : (
              <Table head={['Booking ID', 'Customer', 'Customer ID', 'Created', 'Event date', 'Venue', 'Guests', 'Items', 'Total', 'Notes', 'Status', 'Actions']}>
                {myBookings.map((b) => {
                  const total = b.items.reduce((s, i) => s + i.price * i.quantity, 0)
                  return (
                    <tr key={b.id}>
                      <td className="py-3 pr-4 font-semibold">{b.id}</td>
                      <td className="py-3 pr-4">{b.customerName}</td>
                      <td className="py-3 pr-4">{b.customerId}</td>
                      <td className="py-3 pr-4">{b.createdAt}</td>
                      <td className="py-3 pr-4">{b.eventDate}</td>
                      <td className="py-3 pr-4">{b.venue}</td>
                      <td className="py-3 pr-4">{b.guests}</td>
                      <td className="py-3 pr-4">
                        <div className="min-w-64 space-y-2">
                          {b.items.map((item) => (
                            <div key={`${item.serviceId}-${item.name}`} className="rounded-lg bg-slate-50 p-2">
                              <p className="font-semibold">{item.name}</p>
                              <p className="text-xs text-slate-500">{item.category} · {item.serviceId}</p>
                              <p className="text-xs text-slate-600">{money(item.price)} × {item.quantity}</p>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 pr-4">{money(total)}</td>
                      <td className="py-3 pr-4">{b.notes || '—'}</td>
                      <td className="py-3 pr-4"><Badge tone={statusTone(b.status)}>{b.status}</Badge></td>
                      <td className="py-3 pr-4">
                        <button className="btn-danger px-3 py-1" onClick={() => deleteBooking(b.id)}>Delete</button>
                      </td>
                    </tr>
                  )
                })}
              </Table>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
