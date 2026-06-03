import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  FiDollarSign,
  FiTrendingDown,
  FiCheckCircle,
  FiBarChart2,
  FiUsers,
  FiPackage,
  FiClock,
  FiAlertTriangle,
} from "react-icons/fi";

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [lowStock, setLowStock] = useState([]);
  const [loading, setLoading] = useState(false);
  const siteId = localStorage.getItem("siteId");
  const navigate = useNavigate();

  useEffect(() => {
    if (!siteId) {
      toast.error("Please select a site first");
      navigate("/sites");
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);

        const summaryRes = await api.get(`/sites/${siteId}/summary`);
        setSummary(summaryRes.data);

        const lowStockRes = await api.get(`/inventory/low-stock?siteId=${siteId}`);
        setLowStock(lowStockRes.data || []);
      } catch (err) {
        console.log(err);
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [siteId, navigate]);

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[60vh]">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      </Layout>
    );
  }

  if (!siteId) {
    return (
      <Layout>
        <div className="alert alert-warning">
          <span>Please select a site from the navbar to continue</span>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* HEADER */}
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-1 text-base-content">Dashboard</h2>
        <p className="text-sm opacity-70 text-base-content">Overview of your construction site</p>
      </div>

      {/* PRIMARY STATS CARDS */}
      {summary && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5">

          <div className="card bg-base-100 border border-base-300 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm opacity-60 font-semibold text-base-content">Budget</p>
                <h2 className="text-lg sm:text-2xl font-bold text-primary">
                  ₹ {summary.budget?.toLocaleString() || "N/A"}
                </h2>
              </div>
              
            </div>
          </div>

          <div className="card bg-base-100 border border-base-300 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm opacity-60 font-semibold text-base-content">Spent</p>
                <h2 className="text-lg sm:text-2xl font-bold text-error">
                  ₹ {summary.spent?.toLocaleString() || "0"}
                </h2>
              </div>
              <div className="p-2 rounded-lg bg-error/10">
                <FiTrendingDown className="w-6 h-6 sm:w-8 sm:h-8 text-error" />
              </div>
            </div>
          </div>

          <div className="card bg-base-100 border border-base-300 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm opacity-60 font-semibold text-base-content">Remaining</p>
                <h2 className="text-lg sm:text-2xl font-bold text-success">
                  ₹ {summary.remaining?.toLocaleString() || "N/A"}
                </h2>
              </div>
              <div className="p-2 rounded-lg bg-success/10">
                <FiCheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-success" />
              </div>
            </div>
          </div>

          <div className="card bg-base-100 border border-base-300 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm opacity-60 font-semibold text-base-content">Used %</p>
                <h2 className="text-lg sm:text-2xl font-bold text-warning">
                  {summary.percentUsed || 0}%
                </h2>
              </div>
              <div className="p-2 rounded-lg bg-warning/10">
                <FiBarChart2 className="w-6 h-6 sm:w-8 sm:h-8 text-warning" />
              </div>
            </div>
          </div>

        </div>
      )}

      {/* SECONDARY STATS */}
      {summary && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-5">

          <div className="card bg-base-100 border border-base-300 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-info/10">
                <FiUsers className="w-5 h-5 text-info" />
              </div>
              <div>
                <p className="text-sm opacity-60 text-base-content">Total Workers</p>
                <h2 className="text-3xl font-bold text-base-content">{summary.workers || 0}</h2>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 border border-base-300 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-secondary/10">
                <FiPackage className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-sm opacity-60 text-base-content">Total Materials</p>
                <h2 className="text-3xl font-bold text-base-content">{summary.materials || 0}</h2>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 border border-base-300 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <FiClock className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-sm opacity-60 text-base-content">Pending Payments</p>
                <h2 className="text-3xl font-bold text-base-content">{summary.pendingPayments || 0}</h2>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* LOW STOCK ALERT */}
      <div className="card bg-base-100 border border-base-300 p-4 sm:p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
          <FiAlertTriangle className="w-5 h-5 text-warning" />
          Low Stock Alerts
        </h3>

        {lowStock.length === 0 ? (
          <div className="alert alert-success">
            <FiCheckCircle className="w-5 h-5" />
            <span>No low stock materials — everything is well stocked!</span>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="border-b border-base-300">
                    <th className="text-left text-base-content">Material</th>
                    <th className="text-left text-base-content">Current Stock</th>
                    <th className="text-left text-base-content">Unit</th>
                    <th className="text-right text-base-content">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {lowStock.map((item) => (
                    <tr key={item._id} className="border-b border-base-300 hover:bg-base-200">
                      <td className="font-semibold text-base-content">{item.materialName}</td>
                      <td>
                        <span className="badge badge-warning">{item.quantity}</span>
                      </td>
                      <td className="text-base-content">{item.unit}</td>
                      <td className="text-right">
                        <a href="/inventory" className="btn btn-sm btn-primary">
                          Restock
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile card list */}
            <div className="sm:hidden space-y-2">
              {lowStock.map((item) => (
                <div key={item._id} className="bg-base-200 rounded-lg p-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm text-base-content">{item.materialName}</p>
                    <p className="text-xs opacity-60 text-base-content">
                      <span className="badge badge-warning badge-sm mr-1">{item.quantity}</span>
                      {item.unit}
                    </p>
                  </div>
                  <a href="/inventory" className="btn btn-xs btn-primary flex-shrink-0">
                    Restock
                  </a>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}

export default Dashboard;