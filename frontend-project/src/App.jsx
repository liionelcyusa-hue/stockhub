import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import WelcomePage from "./pages/WelcomePage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import WarehousePage from "./pages/WarehousePage.jsx";
import TransactionsPage from "./pages/TransactionsPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";

function ProtectedLayout() {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-900 px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/products" element={<ProductPage />} />
            <Route path="/warehouses" element={<WarehousePage />} />
            <Route path="/transactions" element={<TransactionsPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/*" element={<ProtectedLayout />} />
      </Routes>
    </BrowserRouter>
  );
}
