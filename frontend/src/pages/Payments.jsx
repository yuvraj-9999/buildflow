import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  FiCreditCard,
  FiList,
  FiCheckCircle,
  FiClock,
  FiTrendingUp,
  FiPlus,
  FiCheck,
  FiFileText,
  FiUser,
  FiCalendar,
  FiDollarSign,
} from "react-icons/fi";

function Payments() {
  const [workers, setWorkers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({ worker: "", fromDate: "", toDate: "" });

  const siteId = localStorage.getItem("siteId");
  const navigate = useNavigate();

  const fetchWorkers = async () => {
    try {
      if (!siteId) return;
      const res = await api.get(`/workers?siteId=${siteId}`);
      setWorkers(res.data || []);
    } catch (err) {
      console.log(err);
      toast.error("Failed to fetch workers");
    }
  };

  const fetchPayments = async () => {
    try {
      if (!siteId) return;
      setLoading(true);
      const res = await api.get(`/payments?siteId=${siteId}`);
      setPayments(res.data || []);
    } catch (err) {
      console.log(err);
      toast.error("Failed to fetch payments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!siteId) {
      toast.error("Please select a site first");
      navigate("/sites");
      return;
    }
    fetchWorkers();
    fetchPayments();
  }, [siteId, navigate]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.worker || !form.fromDate || !form.toDate) {
      return toast.error("All fields are required");
    }
    if (new Date(form.fromDate) > new Date(form.toDate)) {
      return toast.error("From date must be before To date");
    }
    try {
      await api.post("/payments", {
        workerId: form.worker,
        siteId,
        fromDate: form.fromDate,
        toDate: form.toDate,
      });
      toast.success("Payment created successfully");
      setForm({ worker: "", fromDate: "", toDate: "" });
      fetchPayments();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create payment");
    }
  };

  const markPaid = async (id) => {
    try {
      await api.put(`/payments/${id}/pay`);
      toast.success("Payment marked as paid successfully");
      fetchPayments();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update payment");
    }
  };

  const downloadInvoice = async (id) => {
    try {
      const res = await api.get(`/invoice/${id}/pdf`, { responseType: "blob" });
      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `invoice-${id}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.success("Invoice downloaded successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to download invoice");
    }
  };

  const calculateSummary = () => ({
    totalPayments: payments.length,
    totalAmount: payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0),
    paidAmount: payments.filter((p) => p.status === "paid").reduce((sum, p) => sum + (Number(p.amount) || 0), 0),
    pendingAmount: payments.filter((p) => p.status === "pending").reduce((sum, p) => sum + (Number(p.amount) || 0), 0),
    paidCount: payments.filter((p) => p.status === "paid").length,
    pendingCount: payments.filter((p) => p.status === "pending").length,
  });

  if (!siteId) {
    return (
      <Layout>
        <div className="alert alert-warning">
          <span>Please select a site from the navbar to continue</span>
        </div>
      </Layout>
    );
  }

  const summary = calculateSummary();

  return (
    <Layout>
      {/* HEADER */}
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-1 text-base-content">Payments Management</h2>
        <p className="text-sm opacity-70 text-base-content">
          Create and manage worker payments with automatic calculations
        </p>
      </div>

      {/* SUMMARY STATS */}
      {payments.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-5">
          <div className="card bg-base-100 border border-base-300 p-3 sm:p-4">
            <p className="text-xs opacity-60 font-semibold text-base-content">Total</p>
            <p className="text-xl sm:text-2xl font-bold text-primary">{summary.totalPayments}</p>
          </div>
          <div className="card bg-base-100 border border-base-300 p-3 sm:p-4">
            <p className="text-xs opacity-60 font-semibold text-base-content">Amount</p>
            <p className="text-base sm:text-2xl font-bold text-secondary">
              ₹ {summary.totalAmount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="card bg-base-100 border border-base-300 p-3 sm:p-4">
            <div className="flex items-center gap-1 mb-1">
              <FiCheckCircle className="w-3.5 h-3.5 text-success" />
              <p className="text-xs opacity-60 font-semibold text-base-content">Paid</p>
            </div>
            <p className="text-base sm:text-2xl font-bold text-success">
              ₹ {summary.paidAmount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs opacity-60 text-base-content">{summary.paidCount} payments</p>
          </div>
          <div className="card bg-base-100 border border-base-300 p-3 sm:p-4">
            <div className="flex items-center gap-1 mb-1">
              <FiClock className="w-3.5 h-3.5 text-warning" />
              <p className="text-xs opacity-60 font-semibold text-base-content">Pending</p>
            </div>
            <p className="text-base sm:text-2xl font-bold text-warning">
              ₹ {summary.pendingAmount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs opacity-60 text-base-content">{summary.pendingCount} payments</p>
          </div>
          <div className="card bg-base-100 border border-base-300 p-3 sm:p-4 col-span-2 sm:col-span-1">
            <div className="flex items-center gap-1 mb-1">
              <FiTrendingUp className="w-3.5 h-3.5 text-info" />
              <p className="text-xs opacity-60 font-semibold text-base-content">Paid Rate</p>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-info">
              {summary.totalPayments > 0
                ? Math.round((summary.paidCount / summary.totalPayments) * 100)
                : 0}%
            </p>
          </div>
        </div>
      )}

      {/* CREATE PAYMENT FORM */}
      <div className="card bg-base-100 border border-base-300 shadow-sm p-4 sm:p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
          <FiCreditCard className="w-5 h-5 text-primary" />
          Create Payment
        </h3>
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <select
              className="select select-bordered select-sm w-full"
              value={form.worker}
              onChange={(e) => setForm({ ...form, worker: e.target.value })}
              required
            >
              <option value="">Select Worker *</option>
              {workers.map((w) => (
                <option key={w._id} value={w._id}>
                  {w.name} — {w.wageType === "daily" ? "Daily" : "Monthly"} (₹{w.wage})
                </option>
              ))}
            </select>
            <input
              type="date"
              className="input input-bordered input-sm w-full"
              value={form.fromDate}
              onChange={(e) => setForm({ ...form, fromDate: e.target.value })}
              required
            />
            <input
              type="date"
              className="input input-bordered input-sm w-full"
              value={form.toDate}
              onChange={(e) => setForm({ ...form, toDate: e.target.value })}
              required
            />
            <button type="submit" className="btn btn-primary btn-sm w-full flex items-center gap-2">
              <FiPlus className="w-4 h-4" />
              Create Payment
            </button>
          </div>
          <p className="text-xs opacity-60 flex items-center gap-1 text-base-content">
            
            Payment amount is calculated automatically based on worker attendance
          </p>
        </form>
      </div>

      {/* PAYMENT RECORDS */}
      <div className="card bg-base-100 border border-base-300 shadow-sm p-4 sm:p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
          <FiList className="w-5 h-5 text-primary" />
          Payment Records
        </h3>

        {loading ? (
          <div className="flex justify-center py-8">
            <span className="loading loading-spinner loading-md"></span>
          </div>
        ) : payments.length === 0 ? (
          <div className="text-center py-8 opacity-60 text-base-content">
            No payments created yet. Create your first payment above!
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="table table-sm w-full">
                <thead>
                  <tr className="border-b border-base-300 bg-base-200">
                    <th className="text-left font-bold text-base-content">
                      <span className="flex items-center gap-1"><FiUser className="w-3.5 h-3.5" />Worker</span>
                    </th>
                    <th className="text-left font-bold text-base-content">
                      <span className="flex items-center gap-1"><FiCalendar className="w-3.5 h-3.5" />Period</span>
                    </th>
                    <th className="text-right font-bold text-base-content">Days</th>
                    <th className="text-right font-bold text-base-content">Amount</th>
                    <th className="text-center font-bold text-base-content">Status</th>
                    <th className="text-right font-bold text-base-content">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {payments
                    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                    .map((p) => (
                      <tr key={p._id} className="border-b border-base-300 hover:bg-base-200 transition">
                        <td className="font-semibold text-base-content">{p.worker?.name || "Unknown"}</td>
                        <td className="text-sm opacity-70 text-base-content">
                          {new Date(p.fromDate).toLocaleDateString("en-IN")} –{" "}
                          {new Date(p.toDate).toLocaleDateString("en-IN")}
                        </td>
                        <td className="text-right">
                          <span className="badge badge-outline">{p.totalDays}</span>
                        </td>
                        <td className="text-right font-semibold text-primary">
                          ₹ {Number(p.amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </td>
                        <td className="text-center">
                          {p.status === "paid" ? (
                            <span className="badge badge-success gap-1">
                              <FiCheckCircle className="w-3 h-3" /> Paid
                            </span>
                          ) : (
                            <span className="badge badge-warning gap-1">
                              <FiClock className="w-3 h-3" /> Pending
                            </span>
                          )}
                        </td>
                        <td className="text-right">
                          <div className="flex gap-1 justify-end">
                            {p.status === "pending" && (
                              <button
                                onClick={() => markPaid(p._id)}
                                className="btn btn-xs btn-success flex items-center gap-1"
                              >
                                <FiCheck className="w-3 h-3" /> Pay
                              </button>
                            )}
                            <button
                              onClick={() => downloadInvoice(p._id)}
                              className="btn btn-xs btn-info flex items-center gap-1"
                            >
                              <FiFileText className="w-3 h-3" /> Invoice
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            {/* Mobile card list */}
            <div className="sm:hidden space-y-3">
              {payments
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .map((p) => (
                  <div key={p._id} className="bg-base-200 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-bold text-base-content">{p.worker?.name || "Unknown"}</p>
                        <p className="text-xs opacity-60 text-base-content">
                          {new Date(p.fromDate).toLocaleDateString("en-IN")} – {new Date(p.toDate).toLocaleDateString("en-IN")}
                          {" · "}{p.totalDays} days
                        </p>
                      </div>
                      {p.status === "paid" ? (
                        <span className="badge badge-success badge-sm gap-1">
                          <FiCheckCircle className="w-3 h-3" /> Paid
                        </span>
                      ) : (
                        <span className="badge badge-warning badge-sm gap-1">
                          <FiClock className="w-3 h-3" /> Pending
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-primary">
                        ₹ {Number(p.amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </p>
                      <div className="flex gap-1">
                        {p.status === "pending" && (
                          <button
                            onClick={() => markPaid(p._id)}
                            className="btn btn-xs btn-success flex items-center gap-1"
                          >
                            <FiCheck className="w-3 h-3" /> Pay
                          </button>
                        )}
                        <button
                          onClick={() => downloadInvoice(p._id)}
                          className="btn btn-xs btn-info flex items-center gap-1"
                        >
                          <FiFileText className="w-3 h-3" /> Invoice
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}

export default Payments;