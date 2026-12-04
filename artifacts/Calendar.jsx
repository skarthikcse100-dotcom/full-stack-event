import { useMemo, useState } from 'react'
import { useApp } from './AppContext'
import { Card, Empty, Badge } from './ui'

export default function CalendarPage() {
  const { currentUser, bookings } = useApp()
  const myBookings = bookings.filter((b) => b.customerId === currentUser.id)
  const [cursor, setCursor] = useState(new Date())
  const year = cursor.getFullYear()
  const month = cursor.getMonth()
  const first = new Date(year, month, 1)
  const days = new Date(year, month + 1, 0).getDate()
  const offset = first.getDay()
  const cells = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]

  const eventsByDay = useMemo(() => {
    const map = {}
    myBookings.forEach((b) => {
      const day = Number(b.eventDate.split('-')[2])
      map[day] = map[day] || []
      map[day].push(b)
    })
    return map
  }, [myBookings])

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Event calendar</h1>
      <Card
        title={cursor.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
        action={
          <div className="flex gap-2">
            <button className="btn-secondary" onClick={() => setCursor(new Date(year, month - 1, 1))}>Previous</button>
            <button className="btn-secondary" onClick={() => setCursor(new Date(year, month + 1, 1))}>Next</button>
          </div>
        }
      >
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-500">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d}>{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-2 mt-2">
          {cells.map((day, i) => (
            <div key={i} className="min-h-24 border border-slate-200 rounded-lg p-2">
              {day && <p className="text-sm font-semibold">{day}</p>}
              {day && eventsByDay[day]?.map((b) => (
                <div key={b.id} className="mt-1">
                  <Badge tone="rose">{b.venue.slice(0, 14)}</Badge>
                </div>
              ))}
            </div>
          ))}
        </div>
        {myBookings.length === 0 && <Empty text="No events scheduled yet." />}
      </Card>
    </div>
  )
}
