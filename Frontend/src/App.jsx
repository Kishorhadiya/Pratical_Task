import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import Order from "./pages/Order";
import Stock from "./pages/Stock";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <aside className="sidebar">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            Stock
          </NavLink>
          <NavLink
            to="/order"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            Order
          </NavLink>
        </aside>

        <main className="main-panel">
          <Routes>
            <Route path="/" element={<Stock />} />
            <Route path="/order" element={<Order />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
