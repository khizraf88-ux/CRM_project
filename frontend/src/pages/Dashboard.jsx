// ============================================
// Dashboard.jsx — Main Dashboard Page
// Shows a welcome message, stats cards, and recent customers.
// This is the home page after logging in.
// ============================================

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Stats from '../components/Stats'
import Table from '../components/Table'
import CustomerCard from '../components/CustomerCard'
import { getCustomers } from '../services/api'

function Dashboard() {
  // State for customer data and stats
  const [customers, setCustomers] = useState([])
  const [stats, setStats] = useState({ total: 0, active: 0, leads: 0, inactive: 0 })
  const [loading, setLoading] = useState(true)
  const [selectedCustomer, setSelectedCustomer] = useState(null)  // For modal

  const navigate = useNavigate()

  // Get user name from localStorage
  const storedUser = localStorage.getItem('crm_user')
  const user = storedUser ? JSON.parse(storedUser) : { name: 'User' }

  // --- Fetch data when the component first loads ---
  // useEffect runs ONCE when the component mounts (because of [] dependency)
  useEffect(() => {
    fetchDashboardData()
  }, [])

  async function fetchDashboardData() {
    try {
      const data = await getCustomers()
      if (data.success) {
        setCustomers(data.customers.slice(0, 5))   // Show only 5 most recent
        setStats(data.stats)
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err)
    } finally {
      setLoading(false)
    }
  }

  // Navigate to edit page when edit button is clicked
  function handleEdit(customer) {
    navigate(`/edit-customer/${customer.id}`, { state: { customer } })
  }

  return (
    <div className="dashboard">
      {/* --- Welcome Section --- */}
      <div className="dashboard-welcome">
        <div>
          <h1>Welcome back, {user.name}! 👋</h1>
          <p>Here's what's happening with your customers today.</p>
        </div>
      </div>

      {/* --- Stats Cards --- */}
      <div className="stats-grid">
        <Stats icon="👥" title="Total Customers" value={stats.total} color="#6366f1" />
        <Stats icon="✅" title="Active" value={stats.active} color="#22c55e" />
        <Stats icon="🎯" title="Leads" value={stats.leads} color="#f59e0b" />
        <Stats icon="⏸️" title="Inactive" value={stats.inactive} color="#ef4444" />
      </div>

      {/* --- Recent Customers Table --- */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2>Recent Customers</h2>
          <button className="view-all-btn" onClick={() => navigate('/customers')}>
            View All →
          </button>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading data...</p>
          </div>
        ) : (
          <Table
            customers={customers}
            onEdit={handleEdit}
            onDelete={() => {}}
            onView={(customer) => setSelectedCustomer(customer)}
          />
        )}
      </div>

      {/* --- Customer Detail Modal --- */}
      {selectedCustomer && (
        <CustomerCard
          customer={selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
        />
      )}
    </div>
  )
}

export default Dashboard
