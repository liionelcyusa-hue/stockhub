import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";

export default function WelcomePage() {
  const [stats, setStats] = useState({ products: 0, warehouses: 0, transactions: 0 });
  const [user, setUser] = useState("");

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "{}");
    setUser(u.username || "User");

    Promise.all([
      api.get("/products"),
      api.get("/warehouses"),
      api.get("/transactions"),
    ]).then(([p, w, t]) => {
      setStats({
        products: p.data.length,
        warehouses: w.data.length,
        transactions: t.data.length,
      });
    }).catch(() => {});
  }, []);

  const cards = [
    { label: "Products", count: stats.products, path: "/products", color: "border-yellow-500" },
    { label: "Warehouses", count: stats.warehouses, path: "/warehouses", color: "border-yellow-500" },
    { label: "Transactions", count: stats.transactions, path: "/transactions", color: "border-yellow-500" },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-100">
          Welcome back, <span className="text-yellow-400">{user}</span>
        </h1>
        <p className="text-gray-400 mt-1">StockHub Ltd – Kigali, Rwanda</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {cards.map((card) => (
          <Link
            key={card.label}
            to={card.path}
            className={`bg-gray-800 rounded-lg border ${card.color} border-l-4 p-5 hover:bg-gray-750 transition-colors`}
          >
            <p className="text-gray-400 text-sm">{card.label}</p>
            <p className="text-3xl font-bold text-gray-100 mt-1">{card.count}</p>
          </Link>
        ))}
      </div>

      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-200 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/products"
            className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-3 text-gray-200 transition-colors"
          >
            <span className="font-medium">+</span> Add Product
          </Link>
          <Link
            to="/warehouses"
            className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-3 text-gray-200 transition-colors"
          >
            <span className="font-medium">+</span> Add Warehouse
          </Link>
          <Link
            to="/transactions"
            className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-3 text-gray-200 transition-colors"
          >
            <span className="font-medium">+</span> New Transaction
          </Link>
          <Link
            to="/reports"
            className="bg-gray-700 hover:bg-gray-600 rounded px-4 py-3 text-gray-200 transition-colors"
          >
            <span className="font-medium">+</span> View Reports
          </Link>
        </div>
      </div>
    </div>
  );
}
