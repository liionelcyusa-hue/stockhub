import { useState, useEffect, useCallback } from "react";
import api from "../api/axios.js";

const INITIAL = {
  productCode: "",
  productName: "",
  category: "",
  quantityInStock: "",
  unitPrice: "",
  supplierName: "",
  dateReceived: "",
};

export default function ProductPage() {
  const [form, setForm] = useState(INITIAL);
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const fetchProducts = useCallback(async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch {
      //
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm(INITIAL);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      const payload = {
        ...form,
        quantityInStock: Number(form.quantityInStock),
        unitPrice: Number(form.unitPrice),
        dateReceived: form.dateReceived || undefined,
      };
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
        setMessage({ type: "success", text: "Product updated" });
      } else {
        await api.post("/products", payload);
        setMessage({ type: "success", text: "Product added successfully" });
      }
      resetForm();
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

  const handleEdit = (p) => {
    setForm({
      productCode: p.productCode,
      productName: p.productName,
      category: p.category,
      quantityInStock: p.quantityInStock,
      unitPrice: p.unitPrice,
      supplierName: p.supplierName,
      dateReceived: p.dateReceived ? p.dateReceived.slice(0, 10) : "",
    });
    setEditingId(p._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      setMessage({ type: "success", text: "Product deleted" });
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
      <div>
        <h1 className="text-2xl font-bold text-gray-100 mb-6">
          {editingId ? "Edit Product" : "Add Product"}
        </h1>

        {message && (
          <div
            className={`mb-4 px-4 py-2 rounded text-sm ${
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Product Code *</label>
              <input
                type="text"
                name="productCode"
                value={form.productCode}
                onChange={handleChange}
                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Product Name *</label>
              <input
                type="text"
                name="productName"
                value={form.productName}
                onChange={handleChange}
                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Category *</label>
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Quantity in Stock *</label>
              <input
                type="number"
                name="quantityInStock"
                value={form.quantityInStock}
                onChange={handleChange}
                min="0"
                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Unit Price *</label>
              <input
                type="number"
                name="unitPrice"
                value={form.unitPrice}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Supplier Name *</label>
              <input
                type="text"
                name="supplierName"
                value={form.supplierName}
                onChange={handleChange}
                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Date Received</label>
              <input
                type="date"
                name="dateReceived"
                value={form.dateReceived}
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
                {loading ? "Saving..." : editingId ? "Update Product" : "Add Product"}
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
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-100 mb-4">
          All Products ({products.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-gray-200">
            <thead>
              <tr className="bg-gray-750 text-gray-400 uppercase text-xs">
                <th className="px-3 py-3 text-left">Code</th>
                <th className="px-3 py-3 text-left">Name</th>
                <th className="px-3 py-3 text-left">Category</th>
                <th className="px-3 py-3 text-right">Qty</th>
                <th className="px-3 py-3 text-right">Price</th>
                <th className="px-3 py-3 text-left">Supplier</th>
                <th className="px-3 py-3 text-left">Date Received</th>
                <th className="px-3 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {products.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-3 py-8 text-center text-gray-500">
                    No products yet
                  </td>
                </tr>
              )}
              {products.map((p) => (
                <tr key={p._id} className="hover:bg-gray-750 transition-colors">
                  <td className="px-3 py-3">{p.productCode}</td>
                  <td className="px-3 py-3">{p.productName}</td>
                  <td className="px-3 py-3">{p.category}</td>
                  <td className="px-3 py-3 text-right">{p.quantityInStock}</td>
                  <td className="px-3 py-3 text-right">{p.unitPrice?.toFixed(2)}</td>
                  <td className="px-3 py-3">{p.supplierName}</td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {p.dateReceived
                      ? new Date(p.dateReceived).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="px-3 py-3 text-center whitespace-nowrap">
                    <button
                      onClick={() => handleEdit(p)}
                      className="text-yellow-400 hover:text-yellow-300 mr-3 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p._id)}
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
