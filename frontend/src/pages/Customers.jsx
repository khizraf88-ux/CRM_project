// ============================================
// Customers.jsx — Customer List Page
// Shows ALL customers with search and filter options.
// Features: search bar, status filter, data table, delete confirm, detail modal.
// ============================================

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Table from '../components/Table'
import CustomerCard from '../components/CustomerCard'
import { getCustomers, deleteCustomer } from '../services/api'

function Customers() {
  // State
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [message, setMessage] = useState('')

  const navigate = useNavigate()

  // Fetch customers whenever search or filter changes
  useEffect(() => {
    fetchCustomers()
  }, [searchTerm, statusFilter])

  async function fetchCustomers() {
    setLoading(true)
    try {
      const data = await getCustomers(searchTerm, statusFilter)
      if (data.success) {
        setCustomers(data.customers)
      }
    } catch (err) {
      console.error('Failed to fetch customers:', err)
    } finally {
      setLoading(false)
    }
  }

  // Edit: navigate to the edit page with customer data
  function handleEdit(customer) {
    navigate(`/edit-customer/${customer.id}`, { state: { customer } })
  }

  // Delete: ask for confirmation, then call the API
  async function handleDelete(id) {
    const confirmed = window.confirm('Are you sure you want to delete this customer?')
    if (!confirmed) return

    try {
      const data = await deleteCustomer(id)
      if (data.success) {
        setMessage('Customer deleted successfully!')
        // Remove the customer from the local state (no need to re-fetch)
        setCustomers(customers.filter((c) => c.id !== id))
        // Clear the success message after 3 seconds
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (err) {
      setMessage('Failed to delete customer')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  return (
    <div className="customers-page">
      {/* --- Page Header with Add Button --- */}
      <div className="page-header">
        <h1>All Customers</h1>
        <button className="primary-btn" onClick={() => navigate('/add-customer')}>
          ➕ Add Customer
        </button>
      </div>

      {/* --- Success/Error Message --- */}
      {message && <div className="alert-message">{message}</div>}

      {/* --- Search & Filter Bar --- */}
      <div className="filter-bar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by name, email, or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="lead">Lead</option>
        </select>
      </div>

      {/* --- Customers Table --- */}
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading customers...</p>
        </div>
      ) : (
        <Table
          customers={customers}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={(customer) => setSelectedCustomer(customer)}
        />
      )}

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

export default Customers
