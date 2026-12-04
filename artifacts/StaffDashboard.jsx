import { useApp } from './AppContext'
import { Badge, Card, Empty, StatCard, Table, statusTone } from './ui'

export default function StaffDashboard() {
  const { currentUser, bookings, tasks } = useApp()
  const completedTasks = tasks.filter((task) => task.done).length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome, {currentUser.name}</h1>
        <p className="mt-1 text-slate-500">Your staff portal and account details.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Event bookings" value={bookings.length} tone="blue" />
        <StatCard label="Open tasks" value={tasks.length - completedTasks} tone="amber" />
        <StatCard label="Completed tasks" value={completedTasks} tone="green" />
      </div>
      <Card title="Staff details">
        <dl className="grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Staff name</dt>
            <dd className="mt-1 text-sm font-medium text-slate-800">{currentUser.name}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Username</dt>
            <dd className="mt-1 text-sm font-medium text-slate-800">{currentUser.username}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Account created</dt>
            <dd className="mt-1 text-sm font-medium text-slate-800">{currentUser.createdAt || '—'}</dd>
          </div>
        </dl>
      </Card>
      <Card title="Event bookings" subtitle="Booking details currently saved in the system.">
        {bookings.length === 0 ? <Empty text="No event bookings yet." /> : (
          <Table head={['Booking', 'Customer', 'Event date', 'Venue', 'Guests', 'Status']}>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td className="py-3 pr-4 font-semibold">{booking.id}</td>
                <td className="py-3 pr-4">{booking.customerName || '-'}</td>
                <td className="py-3 pr-4">{booking.eventDate || '-'}</td>
                <td className="py-3 pr-4">{booking.venue || '-'}</td>
                <td className="py-3 pr-4">{booking.guests ?? '-'}</td>
                <td className="py-3 pr-4">
                  <Badge tone={statusTone(booking.status)}>{booking.status || 'Pending'}</Badge>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
      <Card title="Checklist tasks" subtitle="Tasks from booking checklists across the app.">
        {tasks.length === 0 ? <Empty text="No checklist tasks yet." /> : (
          <Table head={['Task', 'Booking', 'Due date', 'Status']}>
            {tasks.map((task) => {
              const booking = bookings.find((entry) => entry.id === task.bookingId)
              const status = task.done ? 'Completed' : 'Pending'

              return (
                <tr key={task.id}>
                  <td className="py-3 pr-4 font-semibold">{task.title}</td>
                  <td className="py-3 pr-4">{booking ? `${booking.id} — ${booking.venue}` : task.bookingId || '-'}</td>
                  <td className="py-3 pr-4">{task.dueDate || '-'}</td>
                  <td className="py-3 pr-4"><Badge tone={statusTone(status)}>{status}</Badge></td>
                </tr>
              )
            })}
          </Table>
        )}
      </Card>
    </div>
  )
}
