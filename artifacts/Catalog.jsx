import { useMemo, useState } from 'react'
import { useApp, money } from './AppContext'
import { Card, Badge, Empty } from './ui'
import { catalogCategories } from './seed'

export default function Catalog() {
  const { services, vendors, update } = useApp()
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])

  const filtered = useMemo(() => services.filter((s) =>
    (category === 'All' || s.category === category) &&
    (s.name + s.description).toLowerCase().includes(search.toLowerCase())
  ), [services, category, search])

  const add = (service) => {
    const existing = cart.find((c) => c.serviceId === service.id)
    if (existing) {
      setCart(cart.map((c) => (c.serviceId === service.id ? { ...c, quantity: c.quantity + 1 } : c)))
    } else {
      setCart([...cart, { serviceId: service.id, name: service.name, category: service.category, price: service.price, quantity: 1 }])
    }
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Service catalog</h1>
        <p className="text-slate-500 mt-1">Discover decor, catering, photography, CCTV and invitation services.</p>
      </div>
      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          <Card>
            <div className="grid sm:grid-cols-2 gap-3">
              <input className="input" placeholder="Search services" value={search} onChange={(e) => setSearch(e.target.value)} />
              <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>All</option>
                {catalogCategories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </Card>
          {filtered.length === 0 ? <Empty text="No services match your filters." /> : (
            <div className="grid md:grid-cols-2 gap-4">
              {filtered.map((s) => (
                <div key={s.id} className="card">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-slate-900">{s.name}</h3>
                      <p className="text-xs text-slate-500 mt-1">{vendors.find((v) => v.id === s.vendorId)?.name}</p>
                    </div>
                    <Badge tone="blue">{s.category}</Badge>
                  </div>
                  <p className="text-sm text-slate-600 mt-3">{s.description}</p>
                  <div className="flex items-center justify-between mt-4">
                    <p className="font-bold text-rose-700">{money(s.price)} <span className="text-xs text-slate-500">/ {s.unit}</span></p>
                    <button className="btn-primary" onClick={() => add(s)}>Add</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="space-y-4">
          <Card title="Selected services">
            {cart.length === 0 ? <Empty text="Add services from the catalog." /> : (
              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.serviceId} className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-slate-500">{money(item.price)} × {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="btn-secondary px-2" onClick={() => setCart(cart.map((c) => c.serviceId === item.serviceId ? { ...c, quantity: Math.max(1, c.quantity - 1) } : c))}>-</button>
                      <button className="btn-secondary px-2" onClick={() => setCart(cart.map((c) => c.serviceId === item.serviceId ? { ...c, quantity: c.quantity + 1 } : c))}>+</button>
                    </div>
                  </div>
                ))}
                <div className="border-t pt-3 flex justify-between font-bold">
                  <span>Total</span><span>{money(total)}</span>
                </div>
                <button className="btn-primary w-full" onClick={() => update({ catalogCart: cart })}>Save selection</button>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
