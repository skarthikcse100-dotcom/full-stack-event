import { useApp, money } from './AppContext'
import { Card, StatCard, Table, Empty, Badge, statusTone } from './ui'

export default function AdminDashboard() {
  const { users, vendors, services, bookings, payments, guests, tables, tasks } = useApp()
  const revenue = payments.filter((p) => p.type !== 'Refund').reduce((s, p) => s + Number(p.amount), 0)
  const staffMembers = users.filter((user) => user.role === 'staff')

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Admin dashboard</h1>
      <div className="grid sm:grid-cols-2 xl:grid-cols-6 gap-4">
        <StatCard label="Customers" value={users.filter((u) => u.role === 'customer').length} />
        <StatCard label="Vendors" value={vendors.length} tone="blue" />
        <StatCard label="Staff" value={staffMembers.length} tone="amber" />
        <StatCard label="Services" value={services.length} tone="amber" />
        <StatCard label="Bookings" value={bookings.length} tone="green" />
        <StatCard label="Collected" value={money(revenue)} tone="green" />
      </div>
      <Card title="All account details" subtitle="Registered customer, vendor, staff and admin profiles. Passwords are never displayed.">
        {users.length === 0 ? <Empty text="No accounts registered yet." /> : (
          <Table head={['Name', 'Role', 'Login ID', 'Contact', 'Place', 'Additional details']}>
            {users.map((user) => {
              const vendor = vendors.find((entry) => entry.id === user.vendorId)
              const bookingCount = bookings.filter((booking) => booking.customerId === user.id).length
              const additionalDetails = vendor
                ? `${vendor.name} · ${vendor.category}`
                : user.role === 'staff'
                  ? `Joined ${user.createdAt || '-'}`
                  : user.role === 'customer'
                    ? `${bookingCount} booking${bookingCount === 1 ? '' : 's'}`
                    : user.role === 'admin'
                      ? 'Administrator account'
                      : '-'

              return (
                <tr key={user.id}>
                  <td className="py-3 pr-4 font-semibold">{user.name}</td>
                  <td className="py-3 pr-4"><Badge tone="blue">{user.role}</Badge></td>
                  <td className="py-3 pr-4">{user.username || user.email || '-'}</td>
                  <td className="py-3 pr-4">{user.phone || vendor?.phone || '-'}</td>
                  <td className="py-3 pr-4">{user.place || vendor?.place || '-'}</td>
                  <td className="py-3 pr-4">{additionalDetails}</td>
                </tr>
              )
            })}
          </Table>
        )}
      </Card>
      <Card title="All customer bookings">
        {bookings.length === 0 ? <Empty text="No bookings yet." /> : (
          <Table head={['Booking', 'Customer', 'Date', 'Venue', 'Guests', 'Status']}>
            {[...bookings].reverse().map((b) => (
              <tr key={b.id}>
                <td className="py-3 pr-4 font-semibold">{b.id}</td>
                <td className="py-3 pr-4">{b.customerName}</td>
                <td className="py-3 pr-4">{b.eventDate}</td>
                <td className="py-3 pr-4">{b.venue}</td>
                <td className="py-3 pr-4">{b.guests}</td>
                <td className="py-3 pr-4"><Badge tone={statusTone(b.status)}>{b.status}</Badge></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
      <Card title="Registered vendor details">
        {vendors.length === 0 ? <Empty text="No vendors registered yet." /> : (
          <Table head={['Business', 'Category', 'Email', 'Contact', 'Place', 'Status']}>
            {vendors.map((vendor) => (
              <tr key={vendor.id}>
                <td className="py-3 pr-4 font-semibold">{vendor.name}</td>
                <td className="py-3 pr-4">{vendor.category}</td>
                <td className="py-3 pr-4">{vendor.email}</td>
                <td className="py-3 pr-4">{vendor.phone || '-'}</td>
                <td className="py-3 pr-4">{vendor.place || '-'}</td>
                <td className="py-3 pr-4"><Badge tone={statusTone(vendor.status)}>{vendor.status}</Badge></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
      <Card title="Guest list (from backend)">
        {guests.length === 0 ? <Empty text="No guests found." /> : (
          <Table head={['Booking', 'Guest', 'Table']}>
            {guests.map((g) => (
              <tr key={g.id}>
                <td className="py-3 pr-4 font-semibold">{g.bookingId}</td>
                <td className="py-3 pr-4">{g.name}</td>
                <td className="py-3 pr-4">{g.tableId || 'Unassigned'}</td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
      <Card title="Tables list (from backend)">
        {tables.length === 0 ? <Empty text="No tables found." /> : (
          <Table head={['Booking', 'Table', 'Capacity']}>
            {tables.map((t) => (
              <tr key={t.id}>
                <td className="py-3 pr-4 font-semibold">{t.bookingId}</td>
                <td className="py-3 pr-4">{t.name}</td>
                <td className="py-3 pr-4">{t.capacity}</td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
      <Card title="Tasks list (from backend)">
        {tasks.length === 0 ? <Empty text="No tasks found." /> : (
          <Table head={['Booking', 'Task', 'Due date', 'Done']}>
            {tasks.map((t) => (
              <tr key={t.id}>
                <td className="py-3 pr-4 font-semibold">{t.bookingId}</td>
                <td className="py-3 pr-4">{t.title}</td>
                <td className="py-3 pr-4">{t.dueDate || '-'}</td>
                <td className="py-3 pr-4">{t.done ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  )
}
