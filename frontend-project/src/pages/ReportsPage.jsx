import { useState } from "react";
import api from "../api/axios.js";

function downloadCSV(data, columns, filename) {
  const header = columns.map((c) => c.label).join(",");
  const rows = data.map((row) =>
    columns.map((c) => {
      const val = row[c.key];
      const s = val == null ? "" : String(val);
      return s.includes(",") || s.includes('"') ? `"${s.replace(/"/g, '""')}"` : s;
    }).join(",")
  );
  const csv = [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ReportsPage() {
  const [report, setReport] = useState(null);
  const [period, setPeriod] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchReport = async (p) => {
    setError("");
    setLoading(true);
    setPeriod(p);
    try {
      const res = await api.get(`/reports/${p}`);
      setReport(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load report");
      setReport(null);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (data, columns, label) => {
    downloadCSV(data, columns, `${period}_${label}.csv`);
  };

  const handleDownloadAll = () => {
    if (!report) return;
    handleDownload(report.availableStock, [
      { key: "productCode", label: "Code" },
      { key: "product", label: "Product" },
      { key: "quantityInStock", label: "Qty in Stock" },
    ], "available_stock");
    handleDownload(report.stockIn, [
      { key: "productCode", label: "Code" },
      { key: "product", label: "Product" },
      { key: "quantity", label: "Total Qty In" },
    ], "stock_in");
    handleDownload(report.stockOut, [
      { key: "productCode", label: "Code" },
      { key: "product", label: "Product" },
      { key: "quantity", label: "Total Qty Out" },
    ], "stock_out");
  };

  const renderTable = (title, data, columns, csvLabel) => (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
        <h3 className="text-md font-semibold text-gray-200">{title}</h3>
        {data.length > 0 && (
          <button
            onClick={() => handleDownload(data, columns, csvLabel)}
            className="text-xs bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-3 py-1.5 rounded transition-colors"
          >
            Download CSV
          </button>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-gray-200">
          <thead>
            <tr className="bg-gray-750 text-gray-400 uppercase text-xs">
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 text-left">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-6 text-center text-gray-500"
                >
                  No data for this period
                </td>
              </tr>
            ) : (
              data.map((row, i) => (
                <tr key={i} className="hover:bg-gray-750 transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      {row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-100">Reports</h1>

      <div className="flex flex-wrap gap-3">
        {["daily", "weekly", "monthly"].map((p) => (
          <button
            key={p}
            onClick={() => fetchReport(p)}
            disabled={loading}
            className={`px-5 py-2 rounded font-semibold text-sm transition-colors capitalize ${
              period === p && report
                ? "bg-yellow-500 text-black"
                : "bg-gray-700 text-gray-200 hover:bg-gray-600"
            } disabled:opacity-50`}
          >
            {loading && period === p ? "Loading..." : p}
          </button>
        ))}
      </div>

      {error && (
        <div className="bg-red-900/40 border border-red-700 text-red-300 px-4 py-2 rounded text-sm">
          {error}
        </div>
      )}

      {report && (
        <>
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              Period:{" "}
              {new Date(report.dateRange.start).toLocaleDateString()} –{" "}
              {new Date(report.dateRange.end).toLocaleDateString()}
            </p>
            {report.availableStock.length > 0 && (
              <button
                onClick={handleDownloadAll}
                className="text-sm bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-4 py-2 rounded transition-colors"
              >
                Download All CSV
              </button>
            )}
          </div>

          <div className="space-y-6">
            {renderTable(
              "Available Stock",
              report.availableStock,
              [
                { key: "productCode", label: "Code" },
                { key: "product", label: "Product" },
                { key: "quantityInStock", label: "Qty in Stock" },
              ],
              "available_stock"
            )}

            {renderTable(
              "Stock-In Transactions",
              report.stockIn,
              [
                { key: "productCode", label: "Code" },
                { key: "product", label: "Product" },
                { key: "quantity", label: "Total Qty In" },
              ],
              "stock_in"
            )}

            {renderTable(
              "Stock-Out Transactions",
              report.stockOut,
              [
                { key: "productCode", label: "Code" },
                { key: "product", label: "Product" },
                { key: "quantity", label: "Total Qty Out" },
              ],
              "stock_out"
            )}
          </div>
        </>
      )}
    </div>
  );
}
