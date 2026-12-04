import { Link } from 'react-router-dom'
import { useApp, money } from './AppContext'
import { Card, StatCard, Badge, Table, Empty, statusTone } from './ui'

export default function CustomerDashboard() {
  const { currentUser, bookings, payments, tasks } = useApp()
  const myBookings = bookings.filter((b) => b.customerId === currentUser.id)
  const myPayments = payments.filter((p) => myBookings.some((b) => b.id === p.bookingId))
  const myTasks = tasks.filter((t) => myBookings.some((b) => b.id === t.bookingId))
  const total = myBookings.reduce((sum, b) => sum + b.items.reduce((s, i) => s + i.price * i.quantity, 0), 0)
  const paid = myPayments.reduce((sum, p) => sum + Number(p.amount), 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome, {currentUser.name.split(' ')[0]}</h1>
        <p className="text-slate-500 mt-1">Track your wedding planning, spending and upcoming milestones.</p>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Bookings" value={myBookings.length} hint="Active events" />
        <StatCard label="Estimated budget" value={money(total)} tone="blue" />
        <StatCard label="Payments made" value={money(paid)} tone="green" />
        <StatCard label="Open tasks" value={myTasks.filter((t) => !t.done).length} tone="amber" />
      </div>
      <Card title="Customer profile">
        <dl className="grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</dt>
            <dd className="mt-1 break-words text-sm font-medium text-slate-800">{currentUser.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Contact</dt>
            <dd className="mt-1 text-sm font-medium text-slate-800">{currentUser.phone || 'Not added yet'}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Place</dt>
            <dd className="mt-1 text-sm font-medium text-slate-800">{currentUser.place || 'Not added yet'}</dd>
          </div>
        </dl>
      </Card>
      <Card title="Recent bookings" action={<Link to="/customer/booking" className="btn-primary">New booking</Link>}>
        {myBookings.length === 0 ? <Empty text="No bookings yet. Browse the catalog to get started." /> : (
          <Table head={['Booking', 'Event date', 'Venue', 'Guests', 'Status']}>
            {myBookings.slice(0, 5).map((b) => (
              <tr key={b.id}>
                <td className="py-3 pr-4 font-semibold">{b.id}</td>
                <td className="py-3 pr-4">{b.eventDate}</td>
                <td className="py-3 pr-4">{b.venue}</td>
                <td className="py-3 pr-4">{b.guests}</td>
                <td className="py-3 pr-4"><Badge tone={statusTone(b.status)}>{b.status}</Badge></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  )
}
