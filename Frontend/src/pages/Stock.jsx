import React, { useEffect, useState } from "react";
import axios from "axios";

const Stock = () => {
  const [stock, setAllstock] = useState([]);
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [totalQty, setTotalQty] = useState("");

  const GetAllStock = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/v1/stock/");
      setAllstock(res.data.stock);
    } catch (error) {
      console.log(error);
    }
  };

  const AddStock = async () => {
    try {
      const data = {
        name,
        totalQty: Number(totalQty),
      };

      const res = await axios.post("http://localhost:5000/api/v1/stock/", data);

      console.log(res.data);

      setName("");
      setTotalQty("");
      setShow(false);
      GetAllStock();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    GetAllStock();
  }, []);

  const StockDelete = async (id) => {
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/v1/stock/${id}`,
      );
      console.log(res.data);
      GetAllStock();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <h2>All Stock</h2>

      <table border="1" cellPadding="15">
        <thead>
          <tr>
            <th colSpan="4">
              <button onClick={() => setShow(true)}>+ Add to Stock</button>
            </th>
          </tr>

          <tr>
            <th>Name</th>
            <th>Total Quantity</th>
            <th>Order Quantity</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {stock.map((elem) => (
            <tr key={elem._id}>
              <td>{elem.name}</td>
              <td>{elem.totalQty}</td>
              <td>{elem.orderQty}</td>
              <td>
                <button onClick={() => StockDelete(elem._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {show && (
        <div className="modal">
          <div className="modal-content">
            <h2>Add New Stock</h2>

            <input
              type="text"
              placeholder="Enter Stock Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="number"
              placeholder="Enter Total Quantity"
              value={totalQty}
              onChange={(e) => setTotalQty(e.target.value)}
            />

            <button onClick={AddStock}>Add Stock</button>

            <button onClick={() => setShow(false)}>Cancel</button>
          </div>
        </div>
      )}

      <style>
        {`
          .modal {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .modal-content {
            background: white;
            padding: 25px;
            width: 350px;
            border-radius: 10px;
            display: flex;
            flex-direction: column;
            gap: 15px;
          }

          .modal-content input {
            padding: 10px;
          }

          .modal-content button {
            padding: 10px;
            cursor: pointer;
          }
        `}
      </style>
    </>
  );
};

export default Stock;
