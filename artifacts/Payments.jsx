import { useApp, money } from './AppContext'
import { Card, Table, Empty, Badge } from './ui'

export default function AdminPayments() {
  const { payments, bookings, deletePayment } = useApp()
  const total = payments.reduce((s, p) => s + Number(p.amount), 0)
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Payments</h1>
      <Card title={'All payment entries — ' + money(total)}>
        {payments.length === 0 ? <Empty text="No payments." /> : (
          <Table head={['Payment', 'Booking', 'Date', 'Type', 'Method', 'Amount', '']}>
            {payments.map((p) => (
              <tr key={p.id}>
                <td className="py-3 pr-4 font-semibold">{p.id}</td>
                <td className="py-3 pr-4">{bookings.find((b) => b.id === p.bookingId)?.id || p.bookingId}</td>
                <td className="py-3 pr-4">{p.date}</td>
                <td className="py-3 pr-4"><Badge tone="blue">{p.type}</Badge></td>
                <td className="py-3 pr-4">{p.method}</td>
                <td className="py-3 pr-4 font-semibold">{money(p.amount)}</td>
                <td className="py-3 pr-4"><button className="btn-danger px-3 py-1" onClick={() => deletePayment(p.id)}>Delete</button></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  )
}
