import Order from "./pages/Order";
import Stock from "./pages/Stock";
import { BrowserRouter, Routes, Route, Link } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <table width="100%" border="1" cellPadding="15" cellSpacing="0">
        <tbody>
          <tr>
            <td width="200" vAlign="top" bgColor="#dbeafe">
              <h2>Menu</h2>
              <p>
                <Link to="/">Stock</Link>
              </p>
              <p>
                <Link to="/order">Order</Link>
              </p>
            </td>

            <td vAlign="top">
              <Routes>
                <Route path="/" element={<Stock />} />
                <Route path="/order" element={<Order />} />
              </Routes>
            </td>
          </tr>
        </tbody>
      </table>
    </BrowserRouter>
  );
}

export default App;
