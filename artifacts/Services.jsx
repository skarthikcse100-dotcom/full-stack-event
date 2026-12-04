import { useState } from 'react'
import { useApp, money } from './AppContext'
import { Card, Table, Empty, Badge } from './ui'
import { catalogCategories } from './seed'

export default function AdminServices() {
  const { services, vendors, addService, updateService, deleteService } = useApp()
  const [form, setForm] = useState({ name: '', vendorId: '', category: 'Decor', price: '', unit: 'package', description: '' })

  const submit = (e) => {
    e.preventDefault()
    addService({ ...form, price: Number(form.price) })
    setForm({ name: '', vendorId: '', category: 'Decor', price: '', unit: 'package', description: '' })
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Catalog management</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="Add service">
          <form onSubmit={submit} className="space-y-3">
            <input className="input" placeholder="Service name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <select className="input" value={form.vendorId} onChange={(e) => setForm({ ...form, vendorId: e.target.value })} required>
              <option value="">Select vendor</option>
              {vendors.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
            </select>
            <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {catalogCategories.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input type="number" className="input" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
            <select className="input" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>
              {['package', 'per plate', 'per card'].map((u) => <option key={u}>{u}</option>)}
            </select>
            <textarea className="input" rows="3" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <button className="btn-primary w-full">Add service</button>
          </form>
        </Card>
        <div className="lg:col-span-2">
          <Card title="Catalog services">
            <Table head={['Service', 'Vendor', 'Category', 'Price', 'Actions']}>
              {services.map((s) => (
                <tr key={s.id}>
                  <td className="py-3 pr-4 font-semibold">{s.name}</td>
                  <td className="py-3 pr-4">{vendors.find((v) => v.id === s.vendorId)?.name || '-'}</td>
                  <td className="py-3 pr-4"><Badge tone="blue">{s.category}</Badge></td>
                  <td className="py-3 pr-4">{money(s.price)} / {s.unit}</td>
                  <td className="py-3 pr-4"><button className="btn-danger px-3 py-1" onClick={() => deleteService(s.id)}>Delete</button></td>
                </tr>
              ))}
            </Table>
            {services.length === 0 && <Empty text="No services." />}
          </Card>
        </div>
      </div>
    </div>
  )
}
