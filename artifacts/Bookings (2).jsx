import { useApp, money } from './AppContext'
import { Card, Table, Empty, Badge, statusTone } from './ui'

export default function VendorBookings() {
  const { currentUser, services, bookings } = useApp()
  const mine = services.filter((s) => s.vendorId === currentUser.vendorId)
  const rows = bookings.filter((b) => b.items.some((i) => mine.some((s) => s.id === i.serviceId)))

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Assigned bookings</h1>
      <Card title="Bookings">
        {rows.length === 0 ? <Empty text="No assigned bookings." /> : (
          <Table head={['Booking', 'Customer', 'Date', 'Venue', 'My services', 'Status']}>
            {rows.map((b) => {
              const items = b.items.filter((i) => mine.some((s) => s.id === i.serviceId))
              return (
                <tr key={b.id}>
                  <td className="py-3 pr-4 font-semibold">{b.id}</td>
                  <td className="py-3 pr-4">{b.customerName}</td>
                  <td className="py-3 pr-4">{b.eventDate}</td>
                  <td className="py-3 pr-4">{b.venue}</td>
                  <td className="py-3 pr-4">{items.map((i) => i.name).join(', ')}</td>
                  <td className="py-3 pr-4"><Badge tone={statusTone(b.status)}>{b.status}</Badge></td>
                </tr>
              )
            })}
          </Table>
        )}
      </Card>
    </div>
  )
}
