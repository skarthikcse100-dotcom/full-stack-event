import { useState } from 'react'
import { useApp, money } from './AppContext'
import { Card, Table, Empty, Badge } from './ui'
import { catalogCategories } from './seed'

export default function VendorServices() {
  const { currentUser, services, addService, deleteService } = useApp()
  const [form, setForm] = useState({ name: '', category: 'Decor', price: '', unit: 'package', description: '' })
  const mine = services.filter((s) => s.vendorId === currentUser.vendorId)

  const submit = (e) => {
    e.preventDefault()
    addService({ ...form, vendorId: currentUser.vendorId, price: Number(form.price) })
    setForm({ name: '', category: 'Decor', price: '', unit: 'package', description: '' })
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">My services</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="Add service">
          <form onSubmit={submit} className="space-y-3">
            <input className="input" placeholder="Service name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {catalogCategories.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input type="number" className="input" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
            <select className="input" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>
              {['package', 'per plate', 'per card'].map((u) => <option key={u}>{u}</option>)}
            </select>
            <textarea className="input" rows="3" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <button className="btn-primary w-full">Publish service</button>
          </form>
        </Card>
        <div className="lg:col-span-2">
          <Card title="Published services">
            {mine.length === 0 ? <Empty text="No services published." /> : (
              <Table head={['Service', 'Category', 'Price', 'Actions']}>
                {mine.map((s) => (
                  <tr key={s.id}>
                    <td className="py-3 pr-4 font-semibold">{s.name}</td>
                    <td className="py-3 pr-4"><Badge tone="blue">{s.category}</Badge></td>
                    <td className="py-3 pr-4">{money(s.price)} / {s.unit}</td>
                    <td className="py-3 pr-4"><button className="btn-danger px-3 py-1" onClick={() => deleteService(s.id)}>Delete</button></td>
                  </tr>
                ))}
              </Table>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
