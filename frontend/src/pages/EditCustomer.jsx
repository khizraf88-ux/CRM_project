// ============================================
// EditCustomer.jsx — Edit Existing Customer Form
// Similar to AddCustomer, but pre-fills the form with existing data.
// We receive the customer data via React Router's location.state.
// ============================================

import { useState, useEffect } from 'react'
import { useNavigate, useLocation, useParams } from 'react-router-dom'
import { updateCustomer, getCustomers } from '../services/api'

function EditCustomer() {
  const navigate = useNavigate()
  const location = useLocation()
  const { id } = useParams()              // Get the :id from the URL

  // Try to get customer data from navigation state (passed from Customers page)
  const passedCustomer = location.state?.customer

  // Form state
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    email: '',
    phone: '',
    company: '',
    status: 'active',
  })

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  // Pre-fill form when component loads
  useEffect(() => {
    if (passedCustomer) {
      // If customer data was passed via navigation state, use it
      setFormData({
        id: passedCustomer.id,
        name: passedCustomer.name || '',
        email: passedCustomer.email || '',
        phone: passedCustomer.phone || '',
        company: passedCustomer.company || '',
        status: passedCustomer.status || 'active',
      })
    } else {
      // If no data was passed (e.g., user directly entered the URL),
      // fetch all customers and find the matching one
      fetchCustomer()
    }
  }, [])

  async function fetchCustomer() {
    try {
      const data = await getCustomers()
      if (data.success) {
        const found = data.customers.find((c) => c.id == id)
        if (found) {
          setFormData({
            id: found.id,
            name: found.name,
            email: found.email,
            phone: found.phone || '',
            company: found.company || '',
            status: found.status,
          })
        }
      }
    } catch (err) {
      console.error('Failed to fetch customer:', err)
    }
  }

  function handleChange(e) {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: '' })
  }

  function validate() {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format'
    return newErrors
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const data = await updateCustomer(formData)
      if (data.success) {
        setMessage('Customer updated successfully! ✅')
        setTimeout(() => navigate('/customers'), 1500)
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Failed to update customer'
      setMessage(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-page">
      <div className="form-card">
        <h2 className="form-title">Edit Customer</h2>
        <p className="form-subtitle">Update customer information below.</p>

        {message && <div className="alert-message">{message}</div>}

        <form onSubmit={handleSubmit} className="customer-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name" name="name" type="text"
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email" name="email" type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone" name="phone" type="text"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input
              id="company" name="company" type="text"
              placeholder="Enter company name"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" value={formData.status} onChange={handleChange}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="lead">Lead</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={() => navigate('/customers')}>
              Cancel
            </button>
            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? 'Updating...' : 'Update Customer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditCustomer
