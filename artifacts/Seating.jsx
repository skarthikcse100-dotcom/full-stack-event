import { useState } from 'react'
import { useApp } from './AppContext'
import { Card, Empty } from './ui'

export default function Seating() {
  const { currentUser, bookings, tables, guests, guestLoadError, addTable, deleteTable, addGuest, assignGuest } = useApp()
  const myBookings = bookings.filter((b) => b.customerId === currentUser.id)
  const [bookingId, setBookingId] = useState(myBookings[0]?.id || '')
  const [tableName, setTableName] = useState('')
  const [capacity, setCapacity] = useState(10)
  const [guestName, setGuestName] = useState('')
  const bookingTables = tables.filter((t) => t.bookingId === bookingId)
  const bookingGuests = guests.filter((g) => g.bookingId === bookingId)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Seating plan</h1>
      {guestLoadError && <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">{guestLoadError}</p>}
      <Card title="Select booking">
        <select className="input max-w-md" value={bookingId} onChange={(e) => setBookingId(e.target.value)}>
          <option value="">Select booking</option>
          {myBookings.map((b) => <option key={b.id} value={b.id}>{b.id} — {b.venue}</option>)}
        </select>
      </Card>
      {!bookingId ? <Empty text="Select a booking to manage seating." /> : (
        <div className="grid lg:grid-cols-3 gap-6">
          <Card title="Add table">
            <form onSubmit={(e) => { e.preventDefault(); if (tableName) { addTable({ bookingId, name: tableName, capacity: Number(capacity) }); setTableName('') } }} className="space-y-3">
              <input className="input" placeholder="Table name" value={tableName} onChange={(e) => setTableName(e.target.value)} required />
              <input type="number" className="input" value={capacity} onChange={(e) => setCapacity(e.target.value)} />
              <button className="btn-primary w-full">Add table</button>
            </form>
            <div className="mt-5">
              <form onSubmit={(e) => { e.preventDefault(); if (guestName) { addGuest({ bookingId, name: guestName, tableId: '' }); setGuestName('') } }} className="space-y-3">
                <input className="input" placeholder="Guest name" value={guestName} onChange={(e) => setGuestName(e.target.value)} required />
                <button className="btn-secondary w-full">Add unseated guest</button>
              </form>
            </div>
          </Card>
          <div className="lg:col-span-2 space-y-4">
            <Card title="Tables">
              {bookingTables.length === 0 ? <Empty text="No tables created." /> : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {bookingTables.map((t) => {
                    const seated = bookingGuests.filter((g) => g.tableId === t.id)
                    return (
                      <div key={t.id} className="border border-slate-200 rounded-xl p-4">
                        <div className="flex justify-between">
                          <p className="font-bold">{t.name}</p>
                          <span className="text-xs text-slate-500">{seated.length}/{t.capacity}</span>
                        </div>
                        <ul className="mt-3 space-y-1 text-sm">
                          {seated.map((g) => (
                            <li key={g.id} className="flex flex-col">
                              <span>{g.name}</span>
                              <span className="text-xs text-slate-500">{g.id} · {g.bookingId} · {g.tableId}</span>
                            </li>
                          ))}
                        </ul>
                        <button className="btn-danger px-3 py-1 mt-3" onClick={() => deleteTable(t.id)}>Remove</button>
                      </div>
                    )
                  })}
                </div>
              )}
            </Card>
            <Card title="Unseated guests">
              {bookingGuests.filter((g) => !g.tableId).length === 0 ? <Empty text="All guests are seated." /> : (
                <div className="space-y-2">
                  {bookingGuests.filter((g) => !g.tableId).map((g) => (
                    <div key={g.id} className="flex items-center justify-between gap-3 p-3 border rounded-lg">
                      <div>
                        <span className="text-sm">{g.name}</span>
                        <p className="text-xs text-slate-500">{g.id} · {g.bookingId} · Unassigned</p>
                      </div>
                      <select className="input max-w-48" onChange={(e) => assignGuest(g.id, e.target.value)} value="">
                        <option value="">Assign table</option>
                        {bookingTables.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
