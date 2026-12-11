
function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="cf-stat-card">

      <div className="cf-stat-header">
        <span className="cf-stat-title">{title}</span>

        <div
          className="cf-stat-icon"
          style={{
            backgroundColor: `${color}15`,
            color: color,
          }}
        >
          <Icon size={22} />
        </div>
      </div>

      <h2 className="cf-stat-value">{value}</h2>

      <p className="cf-stat-description">
        {description}
      </p>

    </div>
  )
}

export default StatCard
