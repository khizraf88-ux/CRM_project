// ============================================
// AddCustomer.jsx — Add New Customer Form
// A form to create a new customer.
// On submit, it sends data to PHP backend via api.js.
// Includes: validation, error handling, success feedback.
// ============================================

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createCustomer } from '../services/api'

function AddCustomer() {
  // Form state — one state variable for each input field
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    status: 'active',
  })

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const navigate = useNavigate()

  // --- Handle Input Changes ---
  // This single function handles ALL input fields using the "name" attribute
  function handleChange(e) {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    // Clear the error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' })
    }
  }

  // --- Validate the form ---
  function validate() {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format'
    return newErrors
  }

  // --- Handle Form Submit ---
  async function handleSubmit(e) {
    e.preventDefault()

    // Validate first
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const data = await createCustomer(formData)
      if (data.success) {
        setMessage('Customer created successfully! ✅')
        // Clear the form
        setFormData({ name: '', email: '', phone: '', company: '', status: 'active' })
        // Redirect to customers list after 1.5 seconds
        setTimeout(() => navigate('/customers'), 1500)
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Failed to create customer'
      setMessage(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-page">
      <div className="form-card">
        <h2 className="form-title">Add New Customer</h2>
        <p className="form-subtitle">Fill in the details below to add a new customer.</p>

        {/* Success/Error message */}
        {message && <div className="alert-message">{message}</div>}

        <form onSubmit={handleSubmit} className="customer-form">
          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          {/* Phone Field */}
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              name="phone"
              type="text"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          {/* Company Field */}
          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Enter company name"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          {/* Status Dropdown */}
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="lead">Lead</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={() => navigate('/customers')}>
              Cancel
            </button>
            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? 'Creating...' : 'Add Customer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddCustomer
