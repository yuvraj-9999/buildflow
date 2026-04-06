import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [lowStock, setLowStock] = useState([]);

  // ⚠️ replace with a real siteId later (or fetch first site)
  const SITE_ID = localStorage.getItem("siteId");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 🔹 Site Summary
        const summaryRes = await api.get(`/sites/${SITE_ID}/summary`);
        setSummary(summaryRes.data);

        // 🔹 Low Stock
        const lowStockRes = await api.get("/inventory/low-stock");
        setLowStock(lowStockRes.data);

      } catch (err) {
        console.log(err);
      }
    };

    if (SITE_ID) fetchData();
  }, [SITE_ID]);

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      {/* 🔥 STATS CARDS */}
      {summary && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

          <div className="card bg-base-100 border p-4">
            <p className="text-sm opacity-60">Budget</p>
            <h2 className="text-xl font-bold">₹ {summary.budget}</h2>
          </div>

          <div className="card bg-base-100 border p-4">
            <p className="text-sm opacity-60">Spent</p>
            <h2 className="text-xl font-bold">₹ {summary.spent}</h2>
          </div>

          <div className="card bg-base-100 border p-4">
            <p className="text-sm opacity-60">Remaining</p>
            <h2 className="text-xl font-bold">₹ {summary.remaining}</h2>
          </div>

          <div className="card bg-base-100 border p-4">
            <p className="text-sm opacity-60">Used</p>
            <h2 className="text-xl font-bold">{summary.percentUsed}%</h2>
          </div>

        </div>
      )}

      {/* 🔥 LOW STOCK ALERT */}
      <div className="card bg-base-100 border p-4">
        <h3 className="font-semibold mb-3">Low Stock Alerts</h3>

        {lowStock.length === 0 ? (
          <p className="text-sm opacity-60">No low stock materials 🎉</p>
        ) : (
          <ul className="space-y-2">
            {lowStock.map((item) => (
              <li
                key={item._id}
                className="flex flex-col sm:flex-row sm:justify-between gap-2"
              >
                <span>{item.materialName}</span>
                <span className="badge badge-warning">
                  {item.quantity} left
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Layout>
  );
}

export default Dashboard;