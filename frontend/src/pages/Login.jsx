// ============================================
// Login.jsx — Login Page
// This is the first page users see.
// They enter email + password → we send it to PHP → PHP checks MySQL.
// On success, we store user data in localStorage and redirect.
// ============================================

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../services/api'

function Login() {
  // State for form inputs
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // State for error messages and loading
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault()          // Prevent page reload on form submit
    setError('')                // Clear previous errors

    // --- Simple Validation ---
    if (!email || !password) {
      setError('Please enter both email and password')
      return
    }

    setLoading(true)

    try {
      // Send login request to PHP backend via api.js
      const data = await loginUser(email, password)

      if (data.success) {
        // Save user data in localStorage (persists across page refreshes)
        localStorage.setItem('crm_user', JSON.stringify(data.user))
        // Redirect to dashboard
        navigate('/')
      }
    } catch (err) {
      // Show error message from backend, or a generic one
      const message = err.response?.data?.error || 'Login failed. Please try again.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      {/* Decorative background shapes */}
      <div className="login-shape login-shape-1"></div>
      <div className="login-shape login-shape-2"></div>

      <div className="login-card">
        <div className="login-header">
          <span className="login-logo">📊</span>
          <h1>CRM Login</h1>
          <p>Sign in to manage your customers</p>
        </div>

        {/* Error message display */}
        {error && <div className="login-error">{error}</div>}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="admin@crm.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Demo credentials hint */}
        <div className="login-hint">
          <p>Demo: <strong>admin@crm.com</strong> / <strong>admin123</strong></p>
        </div>
      </div>
    </div>
  )
}

export default Login
