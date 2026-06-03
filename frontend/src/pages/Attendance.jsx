import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  FiClipboard, FiBarChart2, FiList,
  FiCheckCircle, FiXCircle, FiCalendar, FiDollarSign,
} from "react-icons/fi";

function Attendance() {
  const [workers, setWorkers] = useState([]);
  const [records, setRecords] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ worker: "", date: "", status: "present", startDate: "", endDate: "" });
  const siteId = localStorage.getItem("siteId");
  const navigate = useNavigate();

  const fetchWorkers = async () => {
    if (!siteId) return;
    try {
      const res = await api.get(`/workers?siteId=${siteId}`);
      setWorkers(res.data || []);
    } catch (err) { console.log(err); toast.error("Failed to fetch workers"); }
  };

  const fetchAttendance = async () => {
    if (!siteId) return;
    try {
      const res = await api.get(`/attendance?siteId=${siteId}`);
      setRecords(res.data || []);
    } catch (err) { console.log(err); toast.error("Failed to fetch attendance records"); }
  };

  useEffect(() => {
    if (!siteId) { toast.error("Please select a site first"); navigate("/sites"); return; }
    fetchWorkers(); fetchAttendance();
  }, [siteId, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.worker || !form.date) return toast.error("Please select worker and date");
    try {
      await api.post("/attendance", { workerId: form.worker, siteId, date: form.date, status: form.status });
      toast.success("Attendance marked successfully");
      setForm({ ...form, date: "", worker: "", status: "present" });
      fetchAttendance();
    } catch (err) { toast.error(err.response?.data?.message || "Failed to mark attendance"); }
  };

  const fetchSummary = async () => {
    if (!form.worker || !form.startDate || !form.endDate) return toast.error("Please select worker and date range");
    try {
      setLoading(true);
      const res = await api.get(`/attendance/working-days/${form.worker}?startDate=${form.startDate}&endDate=${form.endDate}`);
      setSummary(res.data);
    } catch (err) { toast.error(err.response?.data?.message || "Failed to fetch summary"); }
    finally { setLoading(false); }
  };

  if (!siteId) return (
    <Layout><div className="alert alert-warning"><span>Please select a site from the navbar to continue</span></div></Layout>
  );

  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-1 text-base-content">Attendance Management</h2>
        <p className="text-sm opacity-70 text-base-content">Track worker attendance and generate payment summaries</p>
      </div>

      {/* MARK ATTENDANCE */}
      <div className="card bg-base-100 border border-base-300 shadow-sm p-4 sm:p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
          <FiClipboard className="w-5 h-5 text-primary" /> Mark Attendance
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <select className="select select-bordered select-sm w-full" value={form.worker}
              onChange={(e) => setForm({ ...form, worker: e.target.value })} required>
              <option value="">Select Worker *</option>
              {workers.map((w) => <option key={w._id} value={w._id}>{w.name}</option>)}
            </select>
            <input type="date" className="input input-bordered input-sm w-full" value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })} required />
            <select className="select select-bordered select-sm w-full" value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
            </select>
            <button type="submit" className="btn btn-primary btn-sm w-full flex items-center gap-2">
              <FiClipboard className="w-4 h-4" /> Mark Attendance
            </button>
          </div>
        </form>
      </div>

      {/* WORKER SUMMARY */}
      <div className="card bg-base-100 border border-base-300 shadow-sm p-4 sm:p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
          <FiBarChart2 className="w-5 h-5 text-primary" /> Worker Summary
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4">
          <select className="select select-bordered select-sm w-full" value={form.worker}
            onChange={(e) => setForm({ ...form, worker: e.target.value })}>
            <option value="">Select Worker *</option>
            {workers.map((w) => <option key={w._id} value={w._id}>{w.name}</option>)}
          </select>
          <input type="date" className="input input-bordered input-sm w-full" value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
          <input type="date" className="input input-bordered input-sm w-full" value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
          <button type="button" onClick={fetchSummary}
            className="btn btn-secondary btn-sm w-full flex items-center gap-2" disabled={loading}>
            {loading ? <><span className="loading loading-spinner loading-xs"></span> Loading...</>
              : <><FiBarChart2 className="w-4 h-4" /> Generate Summary</>}
          </button>
        </div>

        {summary && (
          <div className="space-y-4 mt-4 pt-4 border-t border-base-300">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="card bg-base-100 border border-base-300 p-3 sm:p-4">
                <div className="flex items-center gap-2 mb-1">
                  <FiCheckCircle className="w-4 h-4 text-success" />
                  <p className="text-xs opacity-60 font-semibold text-base-content">Present</p>
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-success">{summary.presentDays}</p>
              </div>
              <div className="card bg-base-100 border border-base-300 p-3 sm:p-4">
                <div className="flex items-center gap-2 mb-1">
                  <FiXCircle className="w-4 h-4 text-error" />
                  <p className="text-xs opacity-60 font-semibold text-base-content">Absent</p>
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-error">{summary.absentDays}</p>
              </div>
              <div className="card bg-base-100 border border-base-300 p-3 sm:p-4">
                <div className="flex items-center gap-2 mb-1">
                  <FiCalendar className="w-4 h-4 text-info" />
                  <p className="text-xs opacity-60 font-semibold text-base-content">Total Days</p>
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-info">{summary.totalDays}</p>
              </div>
              <div className="card bg-base-100 border border-base-300 p-3 sm:p-4">
                <div className="flex items-center gap-2 mb-1">
                  <FiDollarSign className="w-4 h-4 text-secondary" />
                  <p className="text-xs opacity-60 font-semibold text-base-content">Wage</p>
                </div>
                <p className="text-lg sm:text-2xl font-bold text-secondary">
                  ₹ {Number(summary.totalAmount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>
            <div className="bg-base-200 p-4 rounded-xl text-sm space-y-1">
              <p className="text-base-content"><strong>Worker:</strong> {summary.workerName}</p>
              <p className="text-base-content"><strong>Wage Type:</strong> {summary.wageType === "daily" ? "Daily" : "Monthly"}</p>
              <p className="text-base-content"><strong>Daily Rate:</strong> ₹ {Number(summary.wage).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
            </div>
          </div>
        )}
      </div>

      {/* ATTENDANCE RECORDS */}
      <div className="card bg-base-100 border border-base-300 shadow-sm p-4 sm:p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
          <FiList className="w-5 h-5 text-primary" /> Recent Attendance Records
        </h3>
        {records.length === 0 ? (
          <div className="text-center py-8 opacity-60 text-base-content">No attendance records yet</div>
        ) : (
          <>
            <div className="hidden sm:block overflow-x-auto">
              <table className="table table-sm w-full">
                <thead>
                  <tr className="border-b border-base-300 bg-base-200">
                    <th className="text-left font-bold text-base-content">Worker</th>
                    <th className="text-left font-bold text-base-content">Date</th>
                    <th className="text-center font-bold text-base-content">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {records.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 20).map((r) => (
                    <tr key={r._id} className="border-b border-base-300 hover:bg-base-200 transition">
                      <td className="font-semibold text-base-content">{r.worker?.name || "Unknown"}</td>
                      <td className="text-sm text-base-content">{new Date(r.date).toLocaleDateString("en-IN")}</td>
                      <td className="text-center">
                        {r.status === "present"
                          ? <span className="badge badge-success gap-1"><FiCheckCircle className="w-3 h-3" /> Present</span>
                          : <span className="badge badge-error gap-1"><FiXCircle className="w-3 h-3" /> Absent</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="sm:hidden space-y-2">
              {records.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 20).map((r) => (
                <div key={r._id} className="flex items-center justify-between bg-base-200 rounded-lg px-4 py-3">
                  <div>
                    <p className="font-semibold text-sm text-base-content">{r.worker?.name || "Unknown"}</p>
                    <p className="text-xs opacity-60 text-base-content">{new Date(r.date).toLocaleDateString("en-IN")}</p>
                  </div>
                  {r.status === "present"
                    ? <span className="badge badge-success badge-sm gap-1"><FiCheckCircle className="w-3 h-3" /> Present</span>
                    : <span className="badge badge-error badge-sm gap-1"><FiXCircle className="w-3 h-3" /> Absent</span>}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}

export default Attendance;