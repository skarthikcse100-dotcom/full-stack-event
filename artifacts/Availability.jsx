import { useState } from 'react'
import { useApp } from './AppContext'
import { Card, Badge } from './ui'

export default function VendorAvailability() {
  const { bookings, services, currentUser } = useApp()
  const [date, setDate] = useState('')
  const mine = services.filter((s) => s.vendorId === currentUser.vendorId)
  const conflicts = date ? bookings.filter((b) => b.eventDate === date && b.items.some((i) => mine.some((s) => s.id === i.serviceId))) : []

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Availability</h1>
      <Card title="Check event-date availability">
        <input type="date" className="input max-w-md" value={date} onChange={(e) => setDate(e.target.value)} />
        {date && (
          <div className="mt-4">
            {conflicts.length === 0 ? (
              <Badge tone="green">Available on {date}</Badge>
            ) : (
              <div className="space-y-2">
                <Badge tone="red">Already booked on {date}</Badge>
                {conflicts.map((b) => (
                  <p key={b.id} className="text-sm text-slate-600">{b.id} — {b.customerName}, {b.venue}</p>
                ))}
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
