export function Card({ title, subtitle, children, action }) {
  return (
    <div className="card">
      {(title || action) && (
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            {title && <h2 className="text-lg font-bold text-slate-900">{title}</h2>}
            {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  )
}

export function StatCard({ label, value, hint, tone = 'rose' }) {
  const tones = {
    rose: 'bg-rose-50 text-rose-700',
    green: 'bg-emerald-50 text-emerald-700',
    blue: 'bg-blue-50 text-blue-700',
    amber: 'bg-amber-50 text-amber-700'
  }
  return (
    <div className="card">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="text-2xl font-extrabold text-slate-900 mt-2">{value}</p>
      {hint && <span className={'inline-block mt-3 px-2 py-1 rounded-full text-xs font-semibold ' + tones[tone]}>{hint}</span>}
    </div>
  )
}

export function Badge({ children, tone = 'slate' }) {
  const tones = {
    slate: 'bg-slate-100 text-slate-700',
    green: 'bg-emerald-100 text-emerald-700',
    amber: 'bg-amber-100 text-amber-700',
    red: 'bg-red-100 text-red-700',
    blue: 'bg-blue-100 text-blue-700'
  }
  return <span className={'px-2 py-1 rounded-full text-xs font-semibold ' + tones[tone]}>{children}</span>
}

export function statusTone(status) {
  if (['Confirmed', 'Paid', 'Active', 'Completed'].includes(status)) return 'green'
  if (['Pending', 'Draft'].includes(status)) return 'amber'
  if (['Cancelled', 'Overdue'].includes(status)) return 'red'
  return 'blue'
}

export function Table({ head, children }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-slate-500 border-b border-slate-200">
            {head.map((h) => <th key={h} className="py-3 pr-4 font-semibold">{h}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">{children}</tbody>
      </table>
    </div>
  )
}

export function Empty({ text }) {
  return <p className="text-sm text-slate-500 py-8 text-center">{text}</p>
}
