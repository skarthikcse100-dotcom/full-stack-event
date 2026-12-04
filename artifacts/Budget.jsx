import { useMemo, useState } from 'react'
import { useApp, money } from './AppContext'
import { Card, Empty } from './ui'
import { catalogCategories } from './seed'

export default function Budget() {
  const { currentUser, bookings, payments } = useApp()
  const myBookings = bookings.filter((b) => b.customerId === currentUser.id)
  const [selectedId, setSelectedId] = useState(myBookings[0]?.id || '')
  const booking = myBookings.find((b) => b.id === selectedId)
  const bookingPayments = payments.filter((p) => p.bookingId === selectedId)

  const byCategory = useMemo(() => {
    const map = {}
    catalogCategories.forEach((c) => (map[c] = 0))
    booking?.items.forEach((i) => { map[i.category] = (map[i.category] || 0) + i.price * i.quantity })
    return map
  }, [booking])

  const planned = booking?.items.reduce((s, i) => s + i.price * i.quantity, 0) || 0
  const spent = bookingPayments.reduce((s, p) => s + Number(p.amount), 0)
  const remaining = planned - spent
  const percent = planned ? Math.min(100, Math.round((spent / planned) * 100)) : 0

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Budget calculator</h1>
      <Card title="Select booking">
        <select className="input max-w-md" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
          <option value="">Select a booking</option>
          {myBookings.map((b) => <option key={b.id} value={b.id}>{b.id} — {b.venue}</option>)}
        </select>
      </Card>
      {!booking ? <Empty text="Create a booking to calculate its budget." /> : (
        <div className="grid lg:grid-cols-3 gap-6">
          <Card title="Budget summary">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span>Planned cost</span><span className="font-bold">{money(planned)}</span></div>
              <div className="flex justify-between"><span>Amount paid</span><span className="font-bold text-emerald-700">{money(spent)}</span></div>
              <div className="flex justify-between"><span>Remaining</span><span className="font-bold text-rose-700">{money(remaining)}</span></div>
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-rose-600" style={{ width: percent + '%' }} />
              </div>
              <p className="text-xs text-slate-500">{percent}% of planned budget used</p>
            </div>
          </Card>
          <Card title="Category allocation">
            <div className="space-y-3">
              {catalogCategories.map((c) => (
                <div key={c}>
                  <div className="flex justify-between text-sm"><span>{c}</span><span className="font-semibold">{money(byCategory[c])}</span></div>
                  <div className="h-2 bg-slate-200 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-blue-600" style={{ width: (planned ? (byCategory[c] / planned) * 100 : 0) + '%' }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card title="Cost breakdown">
            <div className="space-y-2 text-sm">
              {booking.items.map((i) => (
                <div key={i.serviceId} className="flex justify-between border-b border-slate-100 pb-2">
                  <span>{i.name}<br /><span className="text-xs text-slate-500">{i.quantity} × {money(i.price)}</span></span>
                  <span className="font-semibold">{money(i.price * i.quantity)}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
