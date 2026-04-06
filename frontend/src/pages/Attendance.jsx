import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import toast from "react-hot-toast";

function Attendance() {
  const [workers, setWorkers] = useState([]);
  const [records, setRecords] = useState([]);
  const [summary, setSummary] = useState(null);

  const [form, setForm] = useState({
    worker: "",
    date: "",
    status: "present",
    startDate: "",
    endDate: "",
  });

  const siteId = localStorage.getItem("siteId");

  // FETCH WORKERS
  const fetchWorkers = async () => {
    if (!siteId) return;
    const res = await api.get(`/workers?siteId=${siteId}`);
    setWorkers(res.data);
  };

  // FETCH ATTENDANCE
  const fetchAttendance = async () => {
    if (!siteId) return;
    const res = await api.get(`/attendance?siteId=${siteId}`);
    setRecords(res.data);
  };

  useEffect(() => {
    fetchWorkers();
    fetchAttendance();
  }, [siteId]);

  // MARK ATTENDANCE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.worker || !form.date) {
      return toast.error("All fields required");
    }

    try {
      await api.post("/attendance", {
        workerId: form.worker,
        siteId,
        date: form.date,
        status: form.status,
      });

      toast.success("Attendance marked");

      setForm({ ...form, date: "" });

      fetchAttendance();

    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  // GET SUMMARY
  const fetchSummary = async () => {
    if (!form.worker || !form.startDate || !form.endDate) {
      return toast.error("Select worker & date range");
    }

    const res = await api.get(
      `/attendance/working-days/${form.worker}?startDate=${form.startDate}&endDate=${form.endDate}`
    );

    setSummary(res.data);
  };

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-4">Attendance</h2>

      {/* MARK */}
      <form onSubmit={handleSubmit} className="grid grid-cols-4 gap-4 mb-6">
        <select
          className="select select-bordered"
          onChange={(e) =>
            setForm({ ...form, worker: e.target.value })
          }
        >
          <option>Select Worker</option>
          {workers.map(w => (
            <option key={w._id} value={w._id}>{w.name}</option>
          ))}
        </select>

        <input
          type="date"
          className="input input-bordered"
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
        />

        <select
          className="select select-bordered"
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >
          <option value="present">Present</option>
          <option value="absent">Absent</option>
        </select>

        <button className="btn btn-primary">Mark</button>
      </form>

      {/* SUMMARY */}
      <div className="card bg-base-100 shadow-md border mb-6">
  <div className="card-body">

    {/* HEADER */}
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
      <h3 className="text-lg font-semibold">Worker Summary</h3>

      <button
        onClick={fetchSummary}
        className="btn btn-primary btn-sm mt-2 sm:mt-0"
      >
        Get Summary
      </button>
    </div>

    {/* FILTERS */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">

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
        onChange={(e) =>
          setForm({ ...form, startDate: e.target.value })
        }
      />

      <input
        type="date"
        className="input input-bordered w-full"
        onChange={(e) =>
          setForm({ ...form, endDate: e.target.value })
        }
      />

    </div>

    {/* RESULT */}
    {summary && (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

        <div className="bg-base-200 p-4 rounded-lg text-center">
          <p className="text-xs opacity-60">Present</p>
          <p className="text-xl font-bold text-success">
            {summary.presentDays}
          </p>
        </div>

        <div className="bg-base-200 p-4 rounded-lg text-center">
          <p className="text-xs opacity-60">Absent</p>
          <p className="text-xl font-bold text-error">
            {summary.absentDays}
          </p>
        </div>

        <div className="bg-base-200 p-4 rounded-lg text-center">
          <p className="text-xs opacity-60">Total Days</p>
          <p className="text-xl font-bold">
            {summary.totalDays}
          </p>
        </div>

        <div className="bg-primary text-primary-content p-4 rounded-lg text-center">
          <p className="text-xs opacity-80">Total Amount</p>
          <p className="text-2xl font-bold">
            ₹{summary.totalAmount}
          </p>
        </div>

      </div>
    )}

  </div>
</div>

      {/* TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>Worker</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map(r => (
            <tr key={r._id}>
              <td>{r.worker?.name}</td>
              <td>{new Date(r.date).toLocaleDateString()}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
}

export default Attendance;