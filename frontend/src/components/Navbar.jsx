// ============================================
// Navbar.jsx — Top Navigation Bar
// Shows the current page title, a greeting, and logout button.
// It reads the user's name from localStorage.
// ============================================

import { useLocation, useNavigate } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  // Get the logged-in user's name from localStorage
  const storedUser = localStorage.getItem('crm_user')
  const user = storedUser ? JSON.parse(storedUser) : { name: 'User' }

  // Determine the page title based on the current URL path
  function getPageTitle() {
    switch (location.pathname) {
      case '/':             return 'Dashboard'
      case '/customers':    return 'Customers'
      case '/add-customer': return 'Add Customer'
      case '/profile':      return 'Profile'
      default:
        if (location.pathname.startsWith('/edit-customer')) return 'Edit Customer'
        return 'CRM'
    }
  }

  function handleLogout() {
    localStorage.removeItem('crm_user')
    navigate('/login')
  }

  return (
    <header className="navbar-top">
      <div className="navbar-left">
        <h2 className="navbar-title">{getPageTitle()}</h2>
      </div>

      <div className="navbar-right">
        {/* Greeting with user name */}
        <span className="navbar-greeting">
          Hello, <strong>{user.name}</strong> 👋
        </span>

        {/* Logout button */}
        <button className="navbar-logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  )
}

export default Navbar
