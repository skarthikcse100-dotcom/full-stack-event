import { useState } from 'react'
import { useApp } from './AppContext'
import { Card, Table, Empty, Badge } from './ui'

export default function AdminUsers() {
  const { users, addUser, deleteUser } = useApp()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer', phone: '' })

  const submit = (e) => {
    e.preventDefault()
    addUser(form)
    setForm({ name: '', email: '', password: '', role: 'customer', phone: '' })
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">User management</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="Add user">
          <form onSubmit={submit} className="space-y-3">
            <input className="input" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input className="input" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            <input className="input" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              {['customer', 'admin', 'vendor'].map((r) => <option key={r}>{r}</option>)}
            </select>
            <button className="btn-primary w-full">Create user</button>
          </form>
        </Card>
        <div className="lg:col-span-2">
          <Card title="All users">
            <Table head={['ID', 'Name', 'Email', 'Username', 'Role', 'Phone', 'Place', 'Vendor ID', 'Created', '']}>
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 pr-4 font-semibold">{u.id}</td>
                  <td className="py-3 pr-4 font-semibold">{u.name}</td>
                  <td className="py-3 pr-4">{u.email || u.username || '-'}</td>
                  <td className="py-3 pr-4">{u.username || '-'}</td>
                  <td className="py-3 pr-4"><Badge tone="blue">{u.role}</Badge></td>
                  <td className="py-3 pr-4">{u.phone || '-'}</td>
                  <td className="py-3 pr-4">{u.place || '-'}</td>
                  <td className="py-3 pr-4">{u.vendorId || '-'}</td>
                  <td className="py-3 pr-4">{u.createdAt || '-'}</td>
                  <td className="py-3 pr-4"><button className="btn-danger px-3 py-1" onClick={() => deleteUser(u.id)}>Delete</button></td>
                </tr>
              ))}
            </Table>
            {users.length === 0 && <Empty text="No users." />}
          </Card>
        </div>
      </div>
    </div>
  )
}
