// ============================================
// App.jsx — Main Application Component
// This is the "root" component that controls:
// 1. Routing (which page to show based on URL)
// 2. Layout (sidebar + navbar for logged-in users)
// 3. Authentication (redirect to login if not logged in)
// ============================================

import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'

// Import layout components
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'

// Import page components
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Customers from './pages/Customers'
import AddCustomer from './pages/AddCustomer'
import EditCustomer from './pages/EditCustomer'
import Profile from './pages/Profile'

// --- App Wrapper ---
// BrowserRouter must wrap everything that uses routing
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

// --- Main App Content ---
// This component decides what to show based on login status and current URL
function AppContent() {
  const location = useLocation()
  const isLoginPage = location.pathname === '/login'

  // Check if user is logged in (we store user data in localStorage after login)
  const storedUser = localStorage.getItem('crm_user')
  const isLoggedIn = !!storedUser   // !! converts to true/false

  // RULE 1: If NOT logged in and NOT on login page → go to login
  if (!isLoggedIn && !isLoginPage) {
    return <Navigate to="/login" replace />
  }

  // RULE 2: If logged in and on login page → go to dashboard
  if (isLoggedIn && isLoginPage) {
    return <Navigate to="/" replace />
  }

  // RULE 3: If on login page → show only the login page (no sidebar/navbar)
  if (isLoginPage) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    )
  }

  // RULE 4: If logged in → show the full dashboard layout
  return (
    <div className="app-layout">
      {/* Sidebar stays on the left side */}
      <Sidebar />

      {/* Main area takes the rest of the screen */}
      <div className="main-area">
        {/* Navbar stays at the top */}
        <Navbar />

        {/* Page content changes based on the URL */}
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/add-customer" element={<AddCustomer />} />
            <Route path="/edit-customer/:id" element={<EditCustomer />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App
