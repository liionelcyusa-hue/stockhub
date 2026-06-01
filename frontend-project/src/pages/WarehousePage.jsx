import { useState, useEffect, useCallback } from "react";
import api from "../api/axios.js";

const INITIAL = {
  warehouseCode: "",
  warehouseName: "",
  warehouseLocation: "",
};

export default function WarehousePage() {
  const [form, setForm] = useState(INITIAL);
  const [warehouses, setWarehouses] = useState([]);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const fetchWarehouses = useCallback(async () => {
    try {
      const res = await api.get("/warehouses");
      setWarehouses(res.data);
    } catch {
      //
    }
  }, []);

  useEffect(() => {
    fetchWarehouses();
  }, [fetchWarehouses]);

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
      if (editingId) {
        await api.put(`/warehouses/${editingId}`, form);
        setMessage({ type: "success", text: "Warehouse updated" });
      } else {
        await api.post("/warehouses", form);
        setMessage({ type: "success", text: "Warehouse added successfully" });
      }
      resetForm();
      fetchWarehouses();
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Operation failed",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (w) => {
    setForm({
      warehouseCode: w.warehouseCode,
      warehouseName: w.warehouseName,
      warehouseLocation: w.warehouseLocation,
    });
    setEditingId(w._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this warehouse?")) return;
    try {
      await api.delete(`/warehouses/${id}`);
      setMessage({ type: "success", text: "Warehouse deleted" });
      fetchWarehouses();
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
          {editingId ? "Edit Warehouse" : "Add Warehouse"}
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
              <label className="block text-sm text-gray-300 mb-1">Warehouse Code *</label>
              <input
                type="text"
                name="warehouseCode"
                value={form.warehouseCode}
                onChange={handleChange}
                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Warehouse Name *</label>
              <input
                type="text"
                name="warehouseName"
                value={form.warehouseName}
                onChange={handleChange}
                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Location *</label>
              <input
                type="text"
                name="warehouseLocation"
                value={form.warehouseLocation}
                onChange={handleChange}
                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:border-yellow-500"
                required
              />
            </div>
            <div className="flex items-end gap-2">
              <button
                type="submit"
                disabled={loading}
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-4 py-2 rounded transition-colors disabled:opacity-50"
              >
                {loading ? "Saving..." : editingId ? "Update Warehouse" : "Add Warehouse"}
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
          All Warehouses ({warehouses.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-gray-200">
            <thead>
              <tr className="bg-gray-750 text-gray-400 uppercase text-xs">
                <th className="px-3 py-3 text-left">Code</th>
                <th className="px-3 py-3 text-left">Name</th>
                <th className="px-3 py-3 text-left">Location</th>
                <th className="px-3 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {warehouses.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-3 py-8 text-center text-gray-500">
                    No warehouses yet
                  </td>
                </tr>
              )}
              {warehouses.map((w) => (
                <tr key={w._id} className="hover:bg-gray-750 transition-colors">
                  <td className="px-3 py-3">{w.warehouseCode}</td>
                  <td className="px-3 py-3">{w.warehouseName}</td>
                  <td className="px-3 py-3">{w.warehouseLocation}</td>
                  <td className="px-3 py-3 text-center whitespace-nowrap">
                    <button
                      onClick={() => handleEdit(w)}
                      className="text-yellow-400 hover:text-yellow-300 mr-3 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(w._id)}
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
