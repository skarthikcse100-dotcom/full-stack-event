import { useState } from 'react'
import { useApp } from './AppContext'
import { Card, Table, Empty, Badge, statusTone } from './ui'
import { catalogCategories } from './seed'

export default function AdminVendors() {
  const { vendors, services, addVendor, updateVendor, deleteVendor } = useApp()
  const [form, setForm] = useState({ name: '', category: 'Decor', email: '', phone: '', status: 'Active' })

  const submit = (e) => {
    e.preventDefault()
    addVendor(form)
    setForm({ name: '', category: 'Decor', email: '', phone: '', status: 'Active' })
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Vendor management</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="Add vendor">
          <form onSubmit={submit} className="space-y-3">
            <input className="input" placeholder="Vendor name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {catalogCategories.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input className="input" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <button className="btn-primary w-full">Add vendor</button>
          </form>
        </Card>
        <div className="lg:col-span-2">
          <Card title="Vendors">
            <Table head={['Vendor', 'Category', 'Contact', 'Place', 'Services', 'Status', 'Actions']}>
              {vendors.map((v) => (
                <tr key={v.id}>
                  <td className="py-3 pr-4 font-semibold">{v.name}</td>
                  <td className="py-3 pr-4">{v.category}</td>
                  <td className="py-3 pr-4">{v.email}<br /><span className="text-xs text-slate-500">{v.phone}</span></td>
                  <td className="py-3 pr-4">{v.place || '-'}</td>
                  <td className="py-3 pr-4">{services.filter((s) => s.vendorId === v.id).length}</td>
                  <td className="py-3 pr-4"><Badge tone={statusTone(v.status)}>{v.status}</Badge></td>
                  <td className="py-3 pr-4">
                    <button className="btn-secondary px-3 py-1 mr-2" onClick={() => updateVendor(v.id, { status: v.status === 'Active' ? 'Inactive' : 'Active' })}>Toggle</button>
                    <button className="btn-danger px-3 py-1" onClick={() => deleteVendor(v.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </Table>
            {vendors.length === 0 && <Empty text="No vendors." />}
          </Card>
        </div>
      </div>
    </div>
  )
}
