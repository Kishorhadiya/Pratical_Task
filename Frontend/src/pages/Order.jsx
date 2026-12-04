import { useEffect, useState } from "react";
import api from "../api/api";
import ConfirmModal from "../components/ConfirmModal";

function Order() {
  const [customerName, setCustomerName] = useState("");
  const [stockid, setStockid] = useState("");
  const [orderQty, setOrderQty] = useState("");
  const [allorder, setAllorder] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [show, setShow] = useState(false);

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

  const GetAllData = async () => {
    try {
      const res = await api.get("/order/");
      setAllorder(res.data.order || []);
    } catch (error) {
      setErrorMsg(error.response?.data?.message || "Failed to fetch orders");
    }
  };

  const GetAllStock = async () => {
    try {
      const res = await api.get("/stock/");
      setStocks(res.data.stock || []);
    } catch (error) {
      setErrorMsg(error.response?.data?.message || "Failed to fetch stock");
    }
  };

  useEffect(() => {
    GetAllData();
    GetAllStock();
  }, []);

  const openModal = () => {
    setCustomerName("");
    setStockid("");
    setOrderQty("");
    setModalError("");
    setShow(true);
  };

  const AddOrder = async (e) => {
    e.preventDefault();
    setModalError("");

    if (!customerName.trim()) {
      setModalError("Customer Name is required.");
      return;
    }

    if (!stockid) {
      setModalError("Stock is required.");
      return;
    }

    const qty = Number(orderQty);
    if (!orderQty || isNaN(qty) || qty <= 0) {
      setModalError("Order Qty must be greater than 0.");
      return;
    }

    const selectedStock = stocks.find((s) => s._id === stockid);
    if (selectedStock && qty > selectedStock.avalibleQty) {
      setModalError(
        `Not enough stock available (Available: ${selectedStock.avalibleQty}).`
      );
      return;
    }

    setLoading(true);
    try {
      const data = {
        customerName: customerName.trim(),
        stockid,
        orderQty: qty,
      };

      const res = await api.post("/order/", data);

      setCustomerName("");
      setStockid("");
      setOrderQty("");
      setShow(false);
      showSuccess(res.data?.message || "Order placed successfully");
      GetAllData();
      GetAllStock();
    } catch (error) {
      setModalError(error.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  const confirmDeleteOrder = async () => {
    if (!deleteItem) return;

    setDeleting(true);
    try {
      const res = await api.delete(`/order/${deleteItem._id}`);
      setDeleteIdClean();
      showSuccess(res.data?.message || "Order deleted successfully");
      GetAllData();
    } catch (error) {
      setDeleteIdClean();
      setErrorMsg(error.response?.data?.message || "Failed to delete order");
    } finally {
      setDeleting(false);
    }
  };

  const setDeleteIdClean = () => setDeleteItem(null);

  const handleSort = (key) => {
    const asc = sortConfig.key === key ? !sortConfig.asc : true;
    setSortConfig({ key, asc });
  };

  const sortedOrders = [...allorder].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const valA =
      sortConfig.key === "stockName"
        ? a.stockid?.name || ""
        : a[sortConfig.key];
    const valB =
      sortConfig.key === "stockName"
        ? b.stockid?.name || ""
        : b[sortConfig.key];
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
        <span className="panel-title">Order</span>
        <button type="button" className="btn-wire" onClick={openModal}>
          Add Order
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
            <th className="sortable" onClick={() => handleSort("customerName")}>
              Customer <span className="sort-icon">&#8597;</span>
            </th>
            <th className="sortable" onClick={() => handleSort("stockName")}>
              Stock Name <span className="sort-icon">&#8597;</span>
            </th>
            <th className="sortable" onClick={() => handleSort("orderQty")}>
              Order Qty <span className="sort-icon">&#8597;</span>
            </th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {sortedOrders.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty-row">
                No orders yet. Click &quot;Add Order&quot; to place one.
              </td>
            </tr>
          ) : (
            sortedOrders.map((elem) => (
              <tr key={elem._id}>
                <td>{elem.customerName}</td>
                <td>{elem.stockid?.name || "Stock Deleted"}</td>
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

            <h2 className="modal-title">Add Order</h2>

            {modalError && <div className="modal-error">{modalError}</div>}

            <form onSubmit={AddOrder} noValidate>
              <div className="form-row">
                <label htmlFor="customer-name">Customer Name</label>
                <input
                  id="customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </div>

              <div className="form-row">
                <label htmlFor="order-stock">Stock</label>
                <select
                  id="order-stock"
                  value={stockid}
                  onChange={(e) => setStockid(e.target.value)}
                  required
                >
                  <option value="">Select Stock</option>
                  {stocks.map((item) =>
                    item.avalibleQty > 0 ? (
                      <option key={item._id} value={item._id}>
                        {item.name} ({item.avalibleQty})
                      </option>
                    ) : null
                  )}
                </select>
              </div>

              <div className="form-row">
                <label htmlFor="order-qty">Order Qty</label>
                <input
                  id="order-qty"
                  type="number"
                  min="1"
                  value={orderQty}
                  onChange={(e) => setOrderQty(e.target.value)}
                  required
                />
              </div>

              <div className="modal-footer">
                <button
                  type="submit"
                  className="btn-wire btn-save wide"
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
        message={`Are you sure you want to delete the order for "${deleteItem?.customerName}"?`}
        onConfirm={confirmDeleteOrder}
        onCancel={setDeleteIdClean}
        loading={deleting}
      />
    </>
  );
}

export default Order;
