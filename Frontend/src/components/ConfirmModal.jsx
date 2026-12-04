function ConfirmModal({
  open,
  title = "Confirm Delete",
  message,
  onConfirm,
  onCancel,
  loading = false,
}) {
  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button
          type="button"
          className="modal-close"
          onClick={onCancel}
          aria-label="Close"
        >
          &times;
        </button>

        <h3 className="modal-title">{title}</h3>
        <p className="confirm-text">{message}</p>

        <div className="modal-footer">
          <button
            type="button"
            className="btn-wire"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn-wire"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Yes, Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
