// ============================================
// Sidebar.jsx — Left Navigation Sidebar
// This component shows the app logo and navigation links.
// It uses React Router's NavLink for active-state highlighting.
// It stays fixed on the left side of the screen.
// ============================================

import { NavLink, useNavigate } from 'react-router-dom'

function Sidebar() {
  // useNavigate lets us redirect the user programmatically
  const navigate = useNavigate()

  // Logout: clear stored user data and go to login page
  function handleLogout() {
    localStorage.removeItem('crm_user')
    navigate('/login')
  }

  return (
    <aside className="sidebar">
      {/* --- Logo Area --- */}
      <div className="sidebar-logo">
        <span className="sidebar-logo-icon">📊</span>
        <span className="sidebar-logo-text">CRM</span>
      </div>

      {/* --- Navigation Links --- */}
      {/* NavLink automatically adds "active" class to the current page's link */}
      <nav className="sidebar-nav">
        <NavLink to="/" end className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <span className="sidebar-icon">🏠</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/customers" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <span className="sidebar-icon">👥</span>
          <span>Customers</span>
        </NavLink>

        <NavLink to="/add-customer" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <span className="sidebar-icon">➕</span>
          <span>Add Customer</span>
        </NavLink>

        <NavLink to="/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <span className="sidebar-icon">👤</span>
          <span>Profile</span>
        </NavLink>
      </nav>

      {/* --- Logout Button --- */}
      <button className="sidebar-logout" onClick={handleLogout}>
        <span className="sidebar-icon">🚪</span>
        <span>Logout</span>
      </button>
    </aside>
  )
}

export default Sidebar
