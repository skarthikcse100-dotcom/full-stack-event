import { useApp, money } from './AppContext'
import { Card, Table, Empty, Badge, statusTone } from './ui'

export default function AdminBookings() {
  const { bookings, bookingLoadError, updateBooking, deleteBooking } = useApp()
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Booking management</h1>
      <Card title="All bookings">
        {bookingLoadError && <p role="alert" className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">{bookingLoadError}</p>}
        {bookings.length === 0 ? <Empty text="No bookings." /> : (
          <Table head={['Booking ID', 'Customer', 'Customer ID', 'Created', 'Event date', 'Venue', 'Guests', 'Items', 'Value', 'Notes', 'Status', 'Actions']}>
            {bookings.map((b) => {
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
                  <td className="py-3 pr-4">
                    <select className="input py-1" value={b.status} onChange={(e) => updateBooking(b.id, { status: e.target.value })}>
                      {['Pending', 'Confirmed', 'Completed', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="py-3 pr-4">
                    <Badge tone={statusTone(b.status)}>{b.status}</Badge>
                    <button className="btn-danger px-3 py-1 ml-2" onClick={() => deleteBooking(b.id)}>Delete</button>
                  </td>
                </tr>
              )
            })}
          </Table>
        )}
      </Card>
    </div>
  )
}
