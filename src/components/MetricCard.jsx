export default function MetricCard({ label, value, sub }) {
  return (
    <div className="bg-dark2 border border-white/5 rounded-2xl p-6 flex flex-col gap-1">
      <span className="text-brand-gray/50 text-sm font-medium uppercase tracking-wider">{label}</span>
      <span className="text-white font-display font-bold text-4xl">{value}</span>
      {sub && <span className="text-brand-gray/40 text-xs">{sub}</span>}
    </div>
  )
}
