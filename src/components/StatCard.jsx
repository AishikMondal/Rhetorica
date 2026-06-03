function StatCard({ value, label }) {
  return (
    <div className="text-center px-4 py-8 flex flex-col justify-center items-center bg-white/50">
      <p className="text-4xl font-gothic text-black">{value}</p>
      <p className="text-xs font-semibold text-slate-500 mt-2 uppercase tracking-wide">{label}</p>
    </div>
  )
}

export default StatCard
