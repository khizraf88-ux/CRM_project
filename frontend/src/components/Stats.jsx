// ============================================
// Stats.jsx — A Reusable Statistics Card
// Used on the Dashboard to show numbers like:
//   Total Customers, Active, Leads, Inactive
// It receives all its data via PROPS.
// ============================================

function Stats({ icon, title, value, color }) {
  // "color" prop determines the accent color of the card
  // We use inline style for the dynamic color
  return (
    <div className="stats-card" style={{ borderTopColor: color }}>
      <div className="stats-icon" style={{ backgroundColor: color + '18', color: color }}>
        {icon}
      </div>
      <div className="stats-info">
        <p className="stats-value">{value}</p>
        <p className="stats-title">{title}</p>
      </div>
    </div>
  )
}

export default Stats
