import { useState } from 'react'
import { useApp, money } from './AppContext'
import { Card, Table, Empty, Badge } from './ui'

export default function Ledger() {
  const { currentUser, bookings, payments, addPayment, deletePayment } = useApp()
  const myBookings = bookings.filter((b) => b.customerId === currentUser.id)
  const [selectedId, setSelectedId] = useState(myBookings[0]?.id || '')
  const [form, setForm] = useState({ date: '', type: 'Advance', method: 'UPI', amount: '', note: '' })
  const rows = payments.filter((p) => p.bookingId === selectedId)
  const total = rows.reduce((s, p) => s + Number(p.amount), 0)

  const submit = (e) => {
    e.preventDefault()
    if (!selectedId || !form.date || !form.amount) return
    addPayment({ ...form, bookingId: selectedId, amount: Number(form.amount) })
    setForm({ date: '', type: 'Advance', method: 'UPI', amount: '', note: '' })
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Payment ledger</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="Record payment">
          <form onSubmit={submit} className="space-y-3">
            <select className="input" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
              <option value="">Select booking</option>
              {myBookings.map((b) => <option key={b.id} value={b.id}>{b.id} — {b.venue}</option>)}
            </select>
            <input type="date" className="input" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
            <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {['Advance', 'Milestone', 'Vendor Payment', 'Final Payment', 'Refund'].map((x) => <option key={x}>{x}</option>)}
            </select>
            <select className="input" value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })}>
              {['UPI', 'Bank Transfer', 'Cash', 'Card', 'Cheque'].map((x) => <option key={x}>{x}</option>)}
            </select>
            <input type="number" className="input" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
            <input className="input" placeholder="Note" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
            <button className="btn-primary w-full">Add entry</button>
          </form>
        </Card>
        <div className="lg:col-span-2 space-y-4">
          <Card title="Ledger entries" subtitle={'Total recorded: ' + money(total)}>
            {rows.length === 0 ? <Empty text="No payments recorded." /> : (
              <Table head={['Date', 'Type', 'Method', 'Amount', 'Note', '']}>
                {rows.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 pr-4">{p.date}</td>
                    <td className="py-3 pr-4"><Badge tone="blue">{p.type}</Badge></td>
                    <td className="py-3 pr-4">{p.method}</td>
                    <td className="py-3 pr-4 font-semibold">{money(p.amount)}</td>
                    <td className="py-3 pr-4">{p.note || '-'}</td>
                    <td className="py-3 pr-4"><button className="btn-danger px-3 py-1" onClick={() => deletePayment(p.id)}>Delete</button></td>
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
