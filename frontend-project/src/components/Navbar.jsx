import { Link, useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/products", label: "Product" },
  { path: "/warehouses", label: "Warehouse" },
  { path: "/transactions", label: "Transactions" },
  { path: "/reports", label: "Reports" },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 border-b border-yellow-500/30 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-3">
        <Link to="/" className="text-yellow-400 font-bold text-xl tracking-wide">
          StockHub
        </Link>

        <div className="flex items-center gap-1 flex-wrap">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                location.pathname === item.path
                  ? "bg-yellow-500 text-black"
                  : "text-gray-300 hover:text-yellow-400 hover:bg-gray-800"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={handleLogout}
            className="ml-2 px-3 py-2 rounded text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-gray-800 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
