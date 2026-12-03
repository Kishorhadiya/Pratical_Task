// import React, { useEffect } from "react";
// import { useState } from "react";
// import axios from "axios";
// import { useParams } from "react-router";
// import { useNavigate } from "react-router";

// function Order() {
//   const [customerName, setCustomerName] = useState("");
//   const [stockname, setStockName] = useState("");
//   const [orderQty, setOrderQty] = useState("");
//   const [allorder, setAllorder] = useState([]);

//   const navigate = useNavigate();
//   const { id } = useParams();
//   const GetAllData = async () => {
//     try {
//       const res = await axios.get(`http://localhost:5000/api/v1/order/`);

//       setAllorder(res.data.order);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     GetAllData();
//   }, []);

//   const AddOrder = async () => {
//     try {
//       const data = { customerName, stockname, orderQty };
//       const res = await axios.post(
//         `http://localhost:5000/api/v1/order/`,
//         data,
//         { withCredentials: true },
//       );

//       console.log(res.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const DeleteOrder = async (id) => {
//     try {
//       const res = await axios.delete(
//         `http://localhost:5000/api/v1/order/${id}`,
//         { withCredentials: true },
//       );
//       console.log("Order are Deleted..");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <>
//       <table border="1px" cellPadding="15">
//         <thead>
//           <tr>
//             <th>customer</th>
//             <th>stockName</th>
//             <th>OrderQty</th>
//             <th>Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {allorder.map((elem) => {
//             return (
//               <tr key={elem._id}>
//                 <td>{elem.customerName}</td>
//                 <td>{elem.stockid?.name || "Stock Deleted"}</td>
//                 <td>{elem.orderQty}</td>
//                 <td>
//                   <button onClick={() => DeleteOrder(elem._id)}>Delete</button>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </>
//   );
// }

// export default Order;


import React, { useEffect, useState } from "react";
import axios from "axios";

function Order() {
  const [customerName, setCustomerName] = useState("");
  const [stockid, setStockid] = useState("");
  const [orderQty, setOrderQty] = useState("");
  const [allorder, setAllorder] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [show, setShow] = useState(false);

  const GetAllData = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/v1/order/`);
      setAllorder(res.data.order);
    } catch (error) {
      console.log(error);
    }
  };

  const GetAllStock = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/v1/stock/`);
      setStocks(res.data.stock);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    GetAllData();
    GetAllStock();
  }, []);

  const AddOrder = async () => {
    try {
      const data = { customerName, stockid, orderQty: Number(orderQty) };

      const res = await axios.post(
        `http://localhost:5000/api/v1/order/`,
        data,
      );

      console.log(res.data);

      setCustomerName("");
      setStockid("");
      setOrderQty("");
      setShow(false);
      GetAllData();
      GetAllStock();
    } catch (error) {
      console.log(error);
    }
  };

  const DeleteOrder = async (id) => {
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/v1/order/${id}`,
      );

      console.log("Order are Deleted..");
      GetAllData();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <table border="1px" cellPadding="15">
        <thead>
          <tr>
            <th colSpan="4">
              <button onClick={() => setShow(true)}>
                Add Order
              </button>
            </th>
          </tr>

          <tr>
            <th>customer</th>
            <th>stockName</th>
            <th>OrderQty</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {allorder.map((elem) => {
            return (
              <tr key={elem._id}>
                <td>{elem.customerName}</td>
                <td>{elem.stockid?.name || "Stock Deleted"}</td>
                <td>{elem.orderQty}</td>
                <td>
                  <button onClick={() => DeleteOrder(elem._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {show && (
        <div className="modal">
          <div className="modal-content">
            <h2>Add New Order</h2>

            Customer Name:
            <input
              type="text"
              placeholder="Enter Customer Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />

            Stock Name:
            <select
              value={stockid}
              onChange={(e) => setStockid(e.target.value)}
            >
              <option value="">Select Stock</option>
              {stocks.map((item) => {
                if (item.avalibleQty > 0) {
                  return (
                    <option key={item._id} value={item._id}>
                      {item.name} ({item.avalibleQty})
                    </option>
                  );
                }
                return null;
              })}
            </select>

            Order Quantity:
            <input
              type="number"
              placeholder="Enter Order Quantity"
              value={orderQty}
              onChange={(e) => setOrderQty(e.target.value)}
            />

            <button onClick={AddOrder}>
              Add Order
            </button>

            <button onClick={() => setShow(false)}>
              Cancel
            </button>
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

          .modal-content input,
          .modal-content select {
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
}

export default Order;
