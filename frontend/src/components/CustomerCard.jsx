// ============================================
// CustomerCard.jsx — Customer Detail Modal/Card
// Shows detailed customer info in an overlay popup.
// Props:
//   - customer: the customer object to display
//   - onClose: function to close the modal
// ============================================

function CustomerCard({ customer, onClose }) {
  // If no customer is provided, don't render anything
  if (!customer) return null

  return (
    // Overlay backdrop — clicking it closes the modal
    <div className="modal-overlay" onClick={onClose}>
      {/* Modal content — stopPropagation prevents closing when clicking inside */}
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* Customer avatar (first letter of name) */}
        <div className="modal-avatar">
          {customer.name.charAt(0).toUpperCase()}
        </div>

        <h2 className="modal-name">{customer.name}</h2>

        <div className="modal-details">
          <div className="modal-detail-row">
            <span className="modal-label">📧 Email</span>
            <span className="modal-value">{customer.email}</span>
          </div>
          <div className="modal-detail-row">
            <span className="modal-label">📱 Phone</span>
            <span className="modal-value">{customer.phone || 'Not provided'}</span>
          </div>
          <div className="modal-detail-row">
            <span className="modal-label">🏢 Company</span>
            <span className="modal-value">{customer.company || 'Not provided'}</span>
          </div>
          <div className="modal-detail-row">
            <span className="modal-label">📌 Status</span>
            <span className={`status-badge status-${customer.status}`}>
              {customer.status}
            </span>
          </div>
          <div className="modal-detail-row">
            <span className="modal-label">📅 Added</span>
            <span className="modal-value">
              {new Date(customer.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomerCard
