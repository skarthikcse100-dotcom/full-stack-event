import { useApp, money } from './AppContext'
import { Card, StatCard, Table, Empty, Badge, statusTone } from './ui'

export default function VendorDashboard() {
  const { currentUser, vendors, services, bookings } = useApp()
  const vendorProfile = vendors.find((vendor) => vendor.id === currentUser.vendorId)
  const myServices = services.filter((s) => s.vendorId === currentUser.vendorId)
  const myBookings = bookings.filter((b) => b.items.some((i) => myServices.some((s) => s.id === i.serviceId)))
  const revenue = myBookings.reduce((s, b) => s + b.items.filter((i) => myServices.some((x) => x.id === i.serviceId)).reduce((x, i) => x + i.price * i.quantity, 0), 0)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Vendor dashboard</h1>
      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard label="My services" value={myServices.length} />
        <StatCard label="Bookings including my services" value={myBookings.length} tone="blue" />
        <StatCard label="Assigned value" value={money(revenue)} tone="green" />
      </div>
      {vendorProfile && (
        <Card title="Vendor profile">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Business</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">{vendorProfile.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Category</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">{vendorProfile.category}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Contact</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">{vendorProfile.phone || 'Not added yet'}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Place</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">{vendorProfile.place || 'Not added yet'}</dd>
            </div>
          </dl>
        </Card>
      )}
      <Card title="Recent assigned bookings">
        {myBookings.length === 0 ? <Empty text="No bookings assigned yet." /> : (
          <Table head={['Booking', 'Customer', 'Date', 'Venue', 'Status']}>
            {myBookings.map((b) => (
              <tr key={b.id}>
                <td className="py-3 pr-4 font-semibold">{b.id}</td>
                <td className="py-3 pr-4">{b.customerName}</td>
                <td className="py-3 pr-4">{b.eventDate}</td>
                <td className="py-3 pr-4">{b.venue}</td>
                <td className="py-3 pr-4"><Badge tone={statusTone(b.status)}>{b.status}</Badge></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  )
}
