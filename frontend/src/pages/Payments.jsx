import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import toast from "react-hot-toast";

function Payments() {
  const [workers, setWorkers] = useState([]);
  const [payments, setPayments] = useState([]);

  const [form, setForm] = useState({
    worker: "",
    fromDate: "",
    toDate: "",
  });

  const siteId = localStorage.getItem("siteId");

  // 🔥 FETCH WORKERS
  const fetchWorkers = async () => {
    try {
      if (!siteId) return;

      const res = await api.get(`/workers?siteId=${siteId}`);
      setWorkers(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 FETCH PAYMENTS
  const fetchPayments = async () => {
    try {
      if (!siteId) return;

      const res = await api.get(`/payments?siteId=${siteId}`);
      setPayments(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchWorkers();
    fetchPayments();
  }, [siteId]);

  // 🔥 CREATE PAYMENT
  const handleCreate = async (e) => {
    e.preventDefault();

    if (!siteId) {
      return toast.error("Please select a site first");
    }

    if (!form.worker || !form.fromDate || !form.toDate) {
      return toast.error("All fields are required");
    }

    try {
      await api.post("/payments", {
        workerId: form.worker,
        siteId,
        fromDate: form.fromDate,
        toDate: form.toDate,
      });

      toast.success("Payment created");

      setForm({
        worker: "",
        fromDate: "",
        toDate: "",
      });

      fetchPayments();

    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  // 🔥 MARK AS PAID
  const markPaid = async (id) => {
    try {
      await api.put(`/payments/${id}/pay`);

      toast.success("Payment marked as paid");
      fetchPayments();

    } catch (err) {
      toast.error("Failed to update payment");
    }
  };

  // 🔥 DOWNLOAD INVOICE (FIXED ROUTE)
  const downloadInvoice = async (id) => {
    try {
      const res = await api.get(`/invoice/${id}/pdf`, {
        responseType: "blob",
      });

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `invoice-${id}.pdf`;

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

    } catch (err) {
      console.error(err);
      toast.error("Failed to download invoice");
    }
  };

  return (
    <Layout>
      {/* HEADER */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Payments</h2>
        <p className="text-sm opacity-60">
          Manage worker payments & invoices
        </p>
      </div>

      {!siteId && (
        <p className="text-red-500 mb-4">
          Please select a site first
        </p>
      )}

      {/* CREATE PAYMENT */}
      <div className="card bg-base-100 border shadow-sm p-4 mb-6">
        <h3 className="font-semibold mb-4">Create Payment</h3>

        <form
          onSubmit={handleCreate}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <select
            className="select select-bordered w-full"
            value={form.worker}
            onChange={(e) =>
              setForm({ ...form, worker: e.target.value })
            }
          >
            <option value="">Select Worker</option>
            {workers.map((w) => (
              <option key={w._id} value={w._id}>
                {w.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            className="input input-bordered w-full"
            value={form.fromDate}
            onChange={(e) =>
              setForm({ ...form, fromDate: e.target.value })
            }
          />

          <input
            type="date"
            className="input input-bordered w-full"
            value={form.toDate}
            onChange={(e) =>
              setForm({ ...form, toDate: e.target.value })
            }
          />

          <button className="btn btn-primary w-full">
            Create Payment
          </button>
        </form>
      </div>

      {/* PAYMENT TABLE */}
      <div className="card bg-base-100 border shadow-sm p-4">
        <h3 className="font-semibold mb-4">Payment Records</h3>

        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>Worker</th>
                <th>Days</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {payments.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center opacity-60">
                    No payments yet
                  </td>
                </tr>
              ) : (
                payments.map((p) => (
                  <tr key={p._id}>
                    <td>{p.worker?.name}</td>
                    <td>{p.totalDays}</td>
                    <td className="font-semibold">
                      ₹{p.amount}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          p.status === "paid"
                            ? "badge-success"
                            : "badge-warning"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>

                    <td className="flex gap-2 flex-wrap">
                      {p.status === "pending" && (
                        <button
                          onClick={() => markPaid(p._id)}
                          className="btn btn-xs btn-success"
                        >
                          Pay
                        </button>
                      )}

                      <button
                        onClick={() => downloadInvoice(p._id)}
                        className="btn btn-xs btn-primary"
                      >
                        Invoice
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>
      </div>
    </Layout>
  );
}

export default Payments;