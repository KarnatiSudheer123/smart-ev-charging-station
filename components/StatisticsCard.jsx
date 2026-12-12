export default function StatisticsCard({ icon: Icon, value, label, detail }) {
  return (
    <article className="statistics-card">
      {Icon && <div className="statistics-icon"><Icon size={22} /></div>}
      <div>
        <strong>{value}</strong>
        <span>{label}</span>
        {detail && <small>{detail}</small>}
      </div>
    </article>
  )
}
