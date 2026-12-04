import { useState } from 'react'
import { useApp } from './AppContext'
import { Card, Empty, Badge } from './ui'

export default function Checklist() {
  const { currentUser, bookings, tasks, addTask, toggleTask, deleteTask } = useApp()
  const myBookings = bookings.filter((b) => b.customerId === currentUser.id)
  const [bookingId, setBookingId] = useState(myBookings[0]?.id || '')
  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState('')
  const rows = tasks.filter((t) => t.bookingId === bookingId)

  const submit = (e) => {
    e.preventDefault()
    if (!bookingId || !title) return
    addTask({ bookingId, title, dueDate })
    setTitle(''); setDueDate('')
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Wedding checklist</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="Add task">
          <form onSubmit={submit} className="space-y-3">
            <select className="input" value={bookingId} onChange={(e) => setBookingId(e.target.value)}>
              <option value="">Select booking</option>
              {myBookings.map((b) => <option key={b.id} value={b.id}>{b.id} — {b.venue}</option>)}
            </select>
            <input className="input" placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <input type="date" className="input" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            <button className="btn-primary w-full">Add task</button>
          </form>
        </Card>
        <div className="lg:col-span-2">
          <Card title="Tasks" subtitle={rows.filter((t) => t.done).length + ' of ' + rows.length + ' completed'}>
            {rows.length === 0 ? <Empty text="No tasks for this booking." /> : (
              <div className="space-y-2">
                {rows.map((t) => (
                  <div key={t.id} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                    <label className="flex items-center gap-3">
                      <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} />
                      <span className={t.done ? 'line-through text-slate-400' : ''}>{t.title}</span>
                    </label>
                    <div className="flex items-center gap-3">
                      {t.dueDate && <Badge tone="amber">Due {t.dueDate}</Badge>}
                      <button className="btn-danger px-3 py-1" onClick={() => deleteTask(t.id)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
