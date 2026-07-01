// ============================================
// Table.jsx — Reusable Data Table Component
// Displays customer data in rows with action buttons.
// Props:
//   - customers: array of customer objects
//   - onEdit: function called when "Edit" is clicked
//   - onDelete: function called when "Delete" is clicked
//   - onView: function called when a row is clicked (optional)
// ============================================

function Table({ customers, onEdit, onDelete, onView }) {
  // If no customers, show a friendly message
  if (!customers || customers.length === 0) {
    return (
      <div className="table-empty">
        <span className="table-empty-icon">📭</span>
        <p>No customers found</p>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        {/* --- Table Header --- */}
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        {/* --- Table Body --- */}
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id} onClick={() => onView && onView(customer)}>
              {/* Customer name with avatar initial */}
              <td>
                <div className="table-user">
                  <span className="table-avatar">
                    {customer.name.charAt(0).toUpperCase()}
                  </span>
                  {customer.name}
                </div>
              </td>
              <td>{customer.email}</td>
              <td>{customer.phone || '—'}</td>
              <td>{customer.company || '—'}</td>
              <td>
                {/* Status badge with dynamic color */}
                <span className={`status-badge status-${customer.status}`}>
                  {customer.status}
                </span>
              </td>
              <td>
                <div className="table-actions">
                  <button
                    className="action-btn edit-btn"
                    onClick={(e) => { e.stopPropagation(); onEdit(customer); }}
                    title="Edit customer"
                  >
                    ✏️
                  </button>
                  <button
                    className="action-btn delete-btn"
                    onClick={(e) => { e.stopPropagation(); onDelete(customer.id); }}
                    title="Delete customer"
                  >
                    🗑️
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table
