import { useState, useEffect, useCallback } from "react";
import api from "../api/axios.js";

const INITIAL_FORM = {
  transactionDate: "",
  quantityMoved: "",
  transactionType: "IN",
  product: "",
  warehouse: "",
};

export default function TransactionsPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTransactions = useCallback(async () => {
    try {
      const res = await api.get("/transactions");
      setTransactions(res.data);
    } catch {
      //
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch {
      //
    }
  }, []);

  const fetchWarehouses = useCallback(async () => {
    try {
      const res = await api.get("/warehouses");
      setWarehouses(res.data);
    } catch {
      //
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
    fetchProducts();
    fetchWarehouses();
  }, [fetchTransactions, fetchProducts, fetchWarehouses]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      const payload = {
        ...form,
        quantityMoved: Number(form.quantityMoved),
        transactionDate: form.transactionDate || undefined,
      };

      if (editingId) {
        await api.put(`/transactions/${editingId}`, payload);
        setMessage({ type: "success", text: "Transaction updated" });
      } else {
        await api.post("/transactions", payload);
        setMessage({ type: "success", text: "Transaction created" });
      }

      resetForm();
      fetchTransactions();
      fetchProducts();
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Operation failed",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (t) => {
    setForm({
      transactionDate: t.transactionDate
        ? t.transactionDate.slice(0, 10)
        : "",
      quantityMoved: t.quantityMoved,
      transactionType: t.transactionType,
      product: t.product?._id || t.product,
      warehouse: t.warehouse?._id || t.warehouse,
    });
    setEditingId(t._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    try {
      await api.delete(`/transactions/${id}`);
      setMessage({ type: "success", text: "Transaction deleted" });
      fetchTransactions();
      fetchProducts();
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Delete failed",
      });
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold text-gray-100">
        {editingId ? "Edit Transaction" : "New Transaction"}
      </h1>

      {message && (
        <div
          className={`px-4 py-2 rounded text-sm ${
            message.type === "success"
              ? "bg-green-900/40 border border-green-700 text-green-300"
              : "bg-red-900/40 border border-red-700 text-red-300"
          }`}
        >
          {message.text}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 rounded-lg border border-gray-700 p-6 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Product *</label>
            <select
              name="product"
              value={form.product}
              onChange={handleChange}
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
              required
            >
              <option value="">Select product</option>
              {products.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.productName} ({p.productCode})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Warehouse *</label>
            <select
              name="warehouse"
              value={form.warehouse}
              onChange={handleChange}
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
              required
            >
              <option value="">Select warehouse</option>
              {warehouses.map((w) => (
                <option key={w._id} value={w._id}>
                  {w.warehouseName} ({w.warehouseCode})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Type *</label>
            <select
              name="transactionType"
              value={form.transactionType}
              onChange={handleChange}
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
              required
            >
              <option value="IN">IN</option>
              <option value="OUT">OUT</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Quantity *</label>
            <input
              type="number"
              name="quantityMoved"
              value={form.quantityMoved}
              onChange={handleChange}
              min="1"
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Date</label>
            <input
              type="date"
              name="transactionDate"
              value={form.transactionDate}
              onChange={handleChange}
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
            />
          </div>

          <div className="flex items-end gap-2">
            <button
              type="submit"
              disabled={loading}
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-4 py-2 rounded transition-colors disabled:opacity-50"
            >
              {loading
                ? "Saving..."
                : editingId
                ? "Update"
                : "Add Transaction"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-600 hover:bg-gray-500 text-gray-200 px-4 py-2 rounded transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </form>

      <div>
        <h2 className="text-xl font-bold text-gray-100 mb-4">
          All Transactions
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-gray-200">
            <thead>
              <tr className="bg-gray-750 text-gray-400 uppercase text-xs">
                <th className="px-3 py-3 text-left">Date</th>
                <th className="px-3 py-3 text-left">Product</th>
                <th className="px-3 py-3 text-left">Warehouse</th>
                <th className="px-3 py-3 text-left">Type</th>
                <th className="px-3 py-3 text-right">Qty</th>
                <th className="px-3 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {transactions.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-3 py-8 text-center text-gray-500">
                    No transactions yet
                  </td>
                </tr>
              )}
              {transactions.map((t) => (
                <tr key={t._id} className="hover:bg-gray-750 transition-colors">
                  <td className="px-3 py-3 whitespace-nowrap">
                    {new Date(t.transactionDate).toLocaleDateString()}
                  </td>
                  <td className="px-3 py-3">
                    {t.product?.productName || "N/A"}
                  </td>
                  <td className="px-3 py-3">
                    {t.warehouse?.warehouseName || "N/A"}
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${
                        t.transactionType === "IN"
                          ? "bg-green-900/50 text-green-300"
                          : "bg-red-900/50 text-red-300"
                      }`}
                    >
                      {t.transactionType}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right">{t.quantityMoved}</td>
                  <td className="px-3 py-3 text-center">
                    <button
                      onClick={() => handleEdit(t)}
                      className="text-yellow-400 hover:text-yellow-300 mr-3 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(t._id)}
                      className="text-red-400 hover:text-red-300 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
