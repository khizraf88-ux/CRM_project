// ============================================
// Profile.jsx — Premium Profile Page (UI Redesign)
// Functionality: UNCHANGED — still reads from localStorage.
// UI: Completely redesigned with premium two-column layout.
// ============================================

function Profile() {
  // Get user data from localStorage — same as before
  const storedUser = localStorage.getItem('crm_user')
  const user = storedUser ? JSON.parse(storedUser) : { name: 'User', email: 'user@crm.com', id: 0 }

  // Skills to display as cute pills
  const skills = [
    { label: 'React',  color: 'skill-react' },
    { label: 'PHP',    color: 'skill-php' },
    { label: 'MySQL',  color: 'skill-mysql' },
    { label: 'UI/UX',  color: 'skill-uiux' },
    { label: 'CRM',    color: 'skill-crm' },
  ]

  // Quick stats data
  const stats = [
    { icon: '📁', label: 'Projects',  value: '12' },
    { icon: '👥', label: 'Customers', value: '16' },
    { icon: '✅', label: 'Tasks',     value: '48' },
  ]

  // Activity timeline
  const activities = [
    { icon: '🔐', text: 'Last Login',       detail: 'Today, 2:30 PM' },
    { icon: '✏️', text: 'Profile Updated',  detail: 'Yesterday' },
    { icon: '🚀', text: 'CRM Launched',     detail: '01 Jul, 2026' },
  ]

  return (
    <div className="pro-page">

      {/* ─── HEADER BANNER ─── */}
      <div className="pro-header">
        {/* Decorative blur shapes */}
        <div className="pro-shape pro-shape-1"></div>
        <div className="pro-shape pro-shape-2"></div>

        <div className="pro-header-content">
          <h1 className="pro-greeting">Welcome back, {user.name} ✨</h1>
          <p className="pro-subtitle">Manage your profile beautifully</p>
        </div>
      </div>

      {/* ─── TWO-COLUMN BODY ─── */}
      <div className="pro-body">

        {/* ── LEFT: Profile Identity Card ── */}
        <aside className="pro-left">
          <div className="pro-identity-card">
            {/* Avatar */}
            <div className="pro-avatar-wrap">
              <div className="pro-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              {/* Floating edit badge */}
              <span className="pro-edit-badge" title="Edit profile">✏️</span>
            </div>

            <h2 className="pro-name">{user.name}</h2>

            {/* Role badge */}
            <span className="pro-role-badge">Administrator</span>

            {/* Divider */}
            <div className="pro-divider"></div>

            {/* Mini detail rows */}
            <div className="pro-mini-rows">
              <div className="pro-mini-row">
                <span className="pro-mini-icon">📧</span>
                <span className="pro-mini-val">{user.email}</span>
              </div>
              <div className="pro-mini-row">
                <span className="pro-mini-icon">🆔</span>
                <span className="pro-mini-val">ID — {user.id}</span>
              </div>
              <div className="pro-mini-row">
                <span className="pro-mini-icon">📌</span>
                <span className="status-badge status-active">Active</span>
              </div>
            </div>
          </div>
        </aside>

        {/* ── RIGHT: Info + Skills + Stats + Timeline ── */}
        <section className="pro-right">

          {/* Card 1 — Personal Information */}
          <div className="pro-card">
            <div className="pro-card-header">
              <span className="pro-card-icon">👤</span>
              <h3 className="pro-card-title">Personal Information</h3>
            </div>
            <div className="pro-info-grid">
              <div className="pro-info-item">
                <p className="pro-info-label">Full Name</p>
                <p className="pro-info-val">{user.name}</p>
              </div>
              <div className="pro-info-item">
                <p className="pro-info-label">Email Address</p>
                <p className="pro-info-val">{user.email}</p>
              </div>
              <div className="pro-info-item">
                <p className="pro-info-label">Role</p>
                <p className="pro-info-val">Admin</p>
              </div>
              <div className="pro-info-item">
                <p className="pro-info-label">Status</p>
                <span className="status-badge status-active">Active</span>
              </div>
            </div>
          </div>

          {/* Card 2 — Skills Pills */}
          <div className="pro-card">
            <div className="pro-card-header">
              <span className="pro-card-icon">🛠️</span>
              <h3 className="pro-card-title">Skills & Expertise</h3>
            </div>
            <div className="pro-skills">
              {skills.map((skill) => (
                <span key={skill.label} className={`pro-skill-pill ${skill.color}`}>
                  {skill.label}
                </span>
              ))}
            </div>
          </div>

          {/* Card 3 — Quick Stats */}
          <div className="pro-card">
            <div className="pro-card-header">
              <span className="pro-card-icon">📊</span>
              <h3 className="pro-card-title">Quick Stats</h3>
            </div>
            <div className="pro-stats-row">
              {stats.map((s) => (
                <div key={s.label} className="pro-stat-box">
                  <span className="pro-stat-icon">{s.icon}</span>
                  <p className="pro-stat-value">{s.value}</p>
                  <p className="pro-stat-label">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Card 4 — Activity Timeline */}
          <div className="pro-card">
            <div className="pro-card-header">
              <span className="pro-card-icon">🕐</span>
              <h3 className="pro-card-title">Recent Activity</h3>
            </div>
            <div className="pro-timeline">
              {activities.map((a, i) => (
                <div key={i} className="pro-timeline-item">
                  <div className="pro-timeline-dot">{a.icon}</div>
                  <div className="pro-timeline-body">
                    <p className="pro-timeline-text">{a.text}</p>
                    <p className="pro-timeline-detail">{a.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </section>
      </div>
    </div>
  )
}

export default Profile
