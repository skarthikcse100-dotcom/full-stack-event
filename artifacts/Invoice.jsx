import { useState } from 'react'
import { jsPDF } from 'jspdf'
import { useApp, money } from './AppContext'
import { Card, Empty } from './ui'

export default function Invoice() {
  const { currentUser, bookings, payments } = useApp()
  const myBookings = bookings.filter((b) => b.customerId === currentUser.id)
  const [selectedId, setSelectedId] = useState(myBookings[0]?.id || '')
  const booking = myBookings.find((b) => b.id === selectedId)
  const bookingPayments = payments.filter((p) => p.bookingId === selectedId)
  const subtotal = booking?.items.reduce((s, i) => s + i.price * i.quantity, 0) || 0
  const tax = Math.round(subtotal * 0.18)
  const paid = bookingPayments.reduce((s, p) => s + Number(p.amount), 0)
  const due = subtotal + tax - paid

  const download = () => {
    const doc = new jsPDF()
    doc.setFontSize(20); doc.text('Wedding Event Manager', 20, 25)
    doc.setFontSize(12); doc.text('Tax Invoice', 20, 35)
    doc.text('Invoice: INV-' + booking.id, 20, 50)
    doc.text('Customer: ' + booking.customerName, 20, 60)
    doc.text('Event date: ' + booking.eventDate, 20, 70)
    doc.text('Venue: ' + booking.venue, 20, 80)
    let y = 100
    doc.text('Service', 20, y); doc.text('Qty', 120, y); doc.text('Amount', 160, y)
    booking.items.forEach((i) => {
      y += 10
      doc.text(i.name, 20, y)
      doc.text(String(i.quantity), 120, y)
      doc.text(money(i.price * i.quantity), 160, y)
    })
    y += 15
    doc.text('Subtotal: ' + money(subtotal), 120, y)
    doc.text('GST 18%: ' + money(tax), 120, y + 10)
    doc.text('Paid: ' + money(paid), 120, y + 20)
    doc.text('Balance due: ' + money(due), 120, y + 30)
    doc.save('invoice-' + booking.id + '.pdf')
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">PDF invoice</h1>
      <Card title="Generate invoice">
        <select className="input max-w-md" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
          <option value="">Select booking</option>
          {myBookings.map((b) => <option key={b.id} value={b.id}>{b.id} — {b.venue}</option>)}
        </select>
      </Card>
      {!booking ? <Empty text="Select a booking to generate an invoice." /> : (
        <Card title={'Invoice INV-' + booking.id} action={<button className="btn-primary" onClick={download}>Download PDF</button>}>
          <div className="grid sm:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="font-bold text-slate-900">Billed to</p>
              <p>{booking.customerName}</p>
              <p className="text-slate-500">{booking.venue}</p>
              <p className="text-slate-500">Event date: {booking.eventDate}</p>
            </div>
            <div className="sm:text-right">
              <p className="font-bold text-slate-900">Wedding Event Manager</p>
              <p className="text-slate-500">GSTIN: 27ABCDE1234F1Z5</p>
              <p className="text-slate-500">support@weddingmanager.app</p>
            </div>
          </div>
          <div className="mt-6 border-t pt-4 space-y-2 text-sm">
            {booking.items.map((i) => (
              <div key={i.serviceId} className="flex justify-between">
                <span>{i.name} × {i.quantity}</span><span>{money(i.price * i.quantity)}</span>
              </div>
            ))}
            <div className="flex justify-between font-semibold border-t pt-3"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="flex justify-between"><span>GST 18%</span><span>{money(tax)}</span></div>
            <div className="flex justify-between"><span>Payments received</span><span>{money(paid)}</span></div>
            <div className="flex justify-between text-lg font-extrabold text-rose-700"><span>Balance due</span><span>{money(due)}</span></div>
          </div>
        </Card>
      )}
    </div>
  )
}
