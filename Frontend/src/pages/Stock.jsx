import { useEffect, useState } from "react";
import api from "../api/api";
import ConfirmModal from "../components/ConfirmModal";

const Stock = () => {
  const [stock, setAllstock] = useState([]);
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [totalQty, setTotalQty] = useState("");

  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [modalError, setModalError] = useState("");
  const [loading, setLoading] = useState(false);

  const [deleteItem, setDeleteItem] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: "", asc: true });

  const showSuccess = (msg) => {
    setErrorMsg("");
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  const GetAllStock = async () => {
    try {
      const res = await api.get("/stock/");
      setAllstock(res.data.stock || []);
    } catch (error) {
      setErrorMsg(
        error.response?.data?.message || "Failed to fetch stock list"
      );
    }
  };

  useEffect(() => {
    GetAllStock();
  }, []);

  const openModal = () => {
    setName("");
    setTotalQty("");
    setModalError("");
    setShow(true);
  };

  const AddStock = async (e) => {
    e.preventDefault();
    setModalError("");

    if (!name.trim()) {
      setModalError("Name is required.");
      return;
    }

    if (!totalQty || Number(totalQty) <= 0) {
      setModalError("Qty must be greater than 0.");
      return;
    }

    setLoading(true);
    try {
      const data = {
        name: name.trim(),
        totalQty: Number(totalQty),
      };

      const res = await api.post("/stock/", data);

      setName("");
      setTotalQty("");
      setShow(false);
      showSuccess(res.data?.message || "Stock added successfully");
      GetAllStock();
    } catch (error) {
      setModalError(error.response?.data?.message || "Failed to add stock");
    } finally {
      setLoading(false);
    }
  };

  const confirmDeleteStock = async () => {
    if (!deleteItem) return;

    setDeleting(true);
    try {
      const res = await api.delete(`/stock/${deleteItem._id}`);
      setDeleteItem(null);
      showSuccess(res.data?.message || "Stock deleted successfully");
      GetAllStock();
    } catch (error) {
      setDeleteItem(null);
      setErrorMsg(error.response?.data?.message || "Failed to delete stock");
    } finally {
      setDeleting(false);
    }
  };

  const handleSort = (key) => {
    const asc = sortConfig.key === key ? !sortConfig.asc : true;
    setSortConfig({ key, asc });
  };

  const sortedStock = [...stock].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const valA = a[sortConfig.key];
    const valB = b[sortConfig.key];
    if (typeof valA === "string") {
      return sortConfig.asc
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    }
    return sortConfig.asc ? valA - valB : valB - valA;
  });

  return (
    <>
      <div className="panel-header">
        <span className="panel-title">Stock</span>
        <button type="button" className="btn-wire" onClick={openModal}>
          Add Stock
        </button>
      </div>

      {successMsg && (
        <div className="status-banner status-success">
          <span>{successMsg}</span>
          <button
            type="button"
            className="banner-close"
            onClick={() => setSuccessMsg("")}
          >
            &times;
          </button>
        </div>
      )}

      {errorMsg && (
        <div className="status-banner status-error">
          <span>{errorMsg}</span>
          <button
            type="button"
            className="banner-close"
            onClick={() => setErrorMsg("")}
          >
            &times;
          </button>
        </div>
      )}

      <table className="wire-table">
        <thead>
          <tr>
            <th className="sortable" onClick={() => handleSort("name")}>
              Stock Name <span className="sort-icon">&#8597;</span>
            </th>
            <th className="sortable" onClick={() => handleSort("avalibleQty")}>
              Stock Qty <span className="sort-icon">&#8597;</span>
            </th>
            <th className="sortable" onClick={() => handleSort("orderQty")}>
              Order Qty <span className="sort-icon">&#8597;</span>
            </th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {sortedStock.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty-row">
                No stock available. Click &quot;Add Stock&quot; to add one.
              </td>
            </tr>
          ) : (
            sortedStock.map((elem) => (
              <tr key={elem._id}>
                <td>{elem.name}</td>
                <td>{elem.avalibleQty}</td>
                <td>{elem.orderQty}</td>
                <td>
                  <button
                    type="button"
                    className="btn-delete"
                    onClick={() => setDeleteItem(elem)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {show && (
        <div className="modal-overlay">
          <div className="modal-box">
            <button
              type="button"
              className="modal-close"
              onClick={() => setShow(false)}
              aria-label="Close"
            >
              &times;
            </button>

            <h2 className="modal-title">Add Stock</h2>

            {modalError && <div className="modal-error">{modalError}</div>}

            <form onSubmit={AddStock} noValidate>
              <div className="form-row compact">
                <label htmlFor="stock-name">Name</label>
                <input
                  id="stock-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-row compact">
                <label htmlFor="stock-qty">Qty</label>
                <input
                  id="stock-qty"
                  type="number"
                  min="1"
                  value={totalQty}
                  onChange={(e) => setTotalQty(e.target.value)}
                  required
                />
              </div>

              <div className="modal-footer">
                <button
                  type="submit"
                  className="btn-wire btn-save"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteItem)}
        title="Confirm Delete"
        message={`Are you sure you want to delete "${deleteItem?.name}"?`}
        onConfirm={confirmDeleteStock}
        onCancel={() => setDeleteItem(null)}
        loading={deleting}
      />
    </>
  );
};

export default Stock;
