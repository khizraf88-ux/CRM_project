// ============================================
// api.js — API Service Layer
// This file sets up Axios to communicate with the PHP backend.
// We create ONE axios instance with the base URL configured,
// so every API call automatically points to our backend.
//
// Connection Flow: React Component → api.js → PHP Backend → MySQL
// ============================================

import axios from 'axios'

// --- Create an Axios instance ---
// baseURL = where the PHP backend is running
// All API calls will be relative to this URL
const API = axios.create({
  baseURL: 'http://localhost:8000',    // PHP dev server address
  headers: {
    'Content-Type': 'application/json',  // We send/receive JSON data
  },
})

// ============================================
// AUTH API — Login / Logout
// ============================================

// Login: send email & password to PHP, get user data back
export const loginUser = async (email, password) => {
  const response = await API.post('/api/login.php', { email, password })
  return response.data
}

// ============================================
// CUSTOMERS API — CRUD Operations
// ============================================

// READ: Get all customers (with optional search and status filter)
export const getCustomers = async (search = '', status = 'all') => {
  const response = await API.get('/api/customers.php', {
    params: { search, status },   // These become ?search=...&status=... in the URL
  })
  return response.data
}

// CREATE: Add a new customer
export const createCustomer = async (customerData) => {
  const response = await API.post('/api/create.php', customerData)
  return response.data
}

// UPDATE: Edit an existing customer
export const updateCustomer = async (customerData) => {
  const response = await API.post('/api/update.php', customerData)
  return response.data
}

// DELETE: Remove a customer by ID
export const deleteCustomer = async (id) => {
  const response = await API.post('/api/delete.php', { id })
  return response.data
}

// Export the axios instance in case it's needed directly
export default API
