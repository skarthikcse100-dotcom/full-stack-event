import { useApp, money } from './AppContext'
import { Card, StatCard } from './ui'
import { catalogCategories } from './seed'

export default function AdminReports() {
  const { bookings, services, payments, vendors } = useApp()
  const revenue = payments.reduce((s, p) => s + Number(p.amount), 0)
  const bookingValue = bookings.reduce((s, b) => s + b.items.reduce((x, i) => x + i.price * i.quantity, 0), 0)

  const categoryRevenue = catalogCategories.map((c) => {
    const value = bookings.reduce((sum, b) => sum + b.items.filter((i) => i.category === c).reduce((x, i) => x + i.price * i.quantity, 0), 0)
    return { category: c, value }
  }).sort((a, b) => b.value - a.value)
  const max = Math.max(...categoryRevenue.map((c) => c.value), 1)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Business reports</h1>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Pipeline value" value={money(bookingValue)} tone="blue" />
        <StatCard label="Payments recorded" value={money(revenue)} tone="green" />
        <StatCard label="Active vendors" value={vendors.filter((v) => v.status === 'Active').length} tone="amber" />
        <StatCard label="Catalog services" value={services.length} />
      </div>
      <Card title="Demand by category">
        <div className="space-y-4">
          {categoryRevenue.map((c) => (
            <div key={c.category}>
              <div className="flex justify-between text-sm"><span>{c.category}</span><span className="font-semibold">{money(c.value)}</span></div>
              <div className="h-3 bg-slate-200 rounded-full mt-1 overflow-hidden">
                <div className="h-full bg-rose-600" style={{ width: (c.value / max) * 100 + '%' }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
