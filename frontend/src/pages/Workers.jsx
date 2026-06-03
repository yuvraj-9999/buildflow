import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  FiUser,
  FiList,
  FiEdit2,
  FiPlus,
  FiSave,
  FiX,
  FiTrash2,
  FiPhone,
} from "react-icons/fi";

function Workers() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    role: "",
    skill: "",
    wageType: "daily",
    wage: "",
  });

  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const siteId = localStorage.getItem("siteId");
  const navigate = useNavigate();

  const fetchWorkers = async () => {
    if (!siteId) return;
    try {
      setLoading(true);
      const res = await api.get(`/workers?siteId=${siteId}`);
      setWorkers(res.data || []);
    } catch (err) {
      console.log(err);
      toast.error("Failed to fetch workers");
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
  }, [siteId, navigate]);

  const handleAddWorker = async (e) => {
    e.preventDefault();
    if (!form.name || !form.role || !form.wage) {
      return toast.error("Name, role, and wage are required");
    }
    try {
      if (editingId) {
        await api.put(`/workers/${editingId}`, {
          name: form.name,
          phone: form.phone,
          role: form.role,
          skill: form.skill,
          wageType: form.wageType,
          wage: Number(form.wage),
        });
        toast.success("Worker updated successfully");
        setEditingId(null);
      } else {
        await api.post("/workers", {
          ...form,
          wage: Number(form.wage),
          site: siteId,
        });
        toast.success("Worker added successfully");
      }
      setForm({ name: "", phone: "", role: "", skill: "", wageType: "daily", wage: "" });
      fetchWorkers();
    } catch (err) {
      console.log("ERROR:", err.response?.data);
      toast.error(err.response?.data?.message || "Error");
    }
  };

  const handleDeleteWorker = async (id) => {
    if (!window.confirm("Are you sure you want to delete this worker?")) return;
    try {
      await api.delete(`/workers/${id}`);
      toast.success("Worker deleted successfully");
      fetchWorkers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error deleting worker");
    }
  };

  const startEdit = (worker) => {
    setEditingId(worker._id);
    setForm({
      name: worker.name,
      phone: worker.phone || "",
      role: worker.role,
      skill: worker.skill || "",
      wageType: worker.wageType,
      wage: worker.wage,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ name: "", phone: "", role: "", skill: "", wageType: "daily", wage: "" });
  };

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
        <h2 className="text-2xl sm:text-3xl font-bold mb-1 text-base-content">Workers Management</h2>
        <p className="text-sm opacity-70 text-base-content">Manage workers for your construction site</p>
      </div>

      {/* ADD / EDIT FORM */}
      <div className="card bg-base-100 border border-base-300 shadow-sm p-4 sm:p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
          {editingId ? (
            <><FiEdit2 className="w-5 h-5 text-info" /> Edit Worker</>
          ) : (
            <><FiUser className="w-5 h-5 text-primary" /> Add New Worker</>
          )}
        </h3>

        <form onSubmit={handleAddWorker} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <input
              className="input input-bordered input-sm w-full"
              placeholder="Full Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              className="input input-bordered input-sm w-full"
              placeholder="Phone Number"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <input
              className="input input-bordered input-sm w-full"
              placeholder="Role (e.g., Foreman, Laborer) *"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              required
            />
            <input
              className="input input-bordered input-sm w-full"
              placeholder="Skill (optional)"
              value={form.skill}
              onChange={(e) => setForm({ ...form, skill: e.target.value })}
            />
            <select
              className="select select-bordered select-sm w-full"
              value={form.wageType}
              onChange={(e) => setForm({ ...form, wageType: e.target.value })}
            >
              <option value="daily">Daily Wage</option>
              <option value="monthly">Monthly Wage</option>
            </select>
            <input
              type="number"
              className="input input-bordered input-sm w-full"
              placeholder="Wage (₹) *"
              value={form.wage}
              onChange={(e) => setForm({ ...form, wage: e.target.value })}
              required
              step="0.01"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <button type="submit" className="btn btn-primary flex-1 btn-sm flex items-center gap-2">
              {editingId ? (
                <><FiSave className="w-4 h-4" /> Update Worker</>
              ) : (
                <><FiPlus className="w-4 h-4" /> Add Worker</>
              )}
            </button>
            {editingId && (
              <button type="button" className="btn btn-ghost btn-sm flex items-center gap-2" onClick={cancelEdit}>
                <FiX className="w-4 h-4" /> Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* WORKER LIST */}
      <div className="card bg-base-100 border border-base-300 shadow-sm p-4 sm:p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
          <FiList className="w-5 h-5 text-primary" />
          Worker List
        </h3>

        {loading ? (
          <div className="flex justify-center py-8">
            <span className="loading loading-spinner loading-md"></span>
          </div>
        ) : workers.length === 0 ? (
          <div className="text-center py-8 opacity-60 text-base-content">
            No workers added yet. Add your first worker above!
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="table table-sm w-full">
                <thead>
                  <tr className="border-b border-base-300 bg-base-200">
                    <th className="text-left font-bold text-base-content">Name</th>
                    <th className="text-left font-bold text-base-content">Phone</th>
                    <th className="text-left font-bold text-base-content">Role</th>
                    <th className="text-left font-bold text-base-content">Skill</th>
                    <th className="text-right font-bold text-base-content">Wage</th>
                    <th className="text-left font-bold text-base-content">Type</th>
                    <th className="text-right font-bold text-base-content">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {workers.map((worker) => (
                    <tr key={worker._id} className="border-b border-base-300 hover:bg-base-200 transition">
                      <td className="font-semibold text-base-content">{worker.name}</td>
                      <td className="text-sm opacity-70 text-base-content">
                        {worker.phone ? (
                          <span className="flex items-center gap-1">
                            <FiPhone className="w-3 h-3" /> {worker.phone}
                          </span>
                        ) : "—"}
                      </td>
                      <td>
                        <span className="badge badge-outline">{worker.role}</span>
                      </td>
                      <td className="text-sm opacity-70 text-base-content">{worker.skill || "—"}</td>
                      <td className="text-right font-semibold text-base-content">
                        ₹ {Number(worker.wage).toLocaleString("en-IN")}
                      </td>
                      <td>
                        <span className={`badge ${worker.wageType === "daily" ? "badge-info" : "badge-warning"}`}>
                          {worker.wageType}
                        </span>
                      </td>
                      <td className="text-right">
                        <div className="flex gap-1 justify-end">
                          <button
                            className="btn btn-sm btn-info flex items-center gap-1"
                            onClick={() => startEdit(worker)}
                          >
                            <FiEdit2 className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button
                            className="btn btn-sm btn-error flex items-center gap-1"
                            onClick={() => handleDeleteWorker(worker._id)}
                          >
                            <FiTrash2 className="w-3.5 h-3.5" /> Delete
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
              {workers.map((worker) => (
                <div key={worker._id} className="bg-base-200 rounded-xl p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-bold text-base-content">{worker.name}</p>
                      <p className="text-xs opacity-60 flex items-center gap-1 text-base-content">
                        {worker.phone ? <><FiPhone className="w-3 h-3" />{worker.phone}</> : "No phone"}
                      </p>
                    </div>
                    <span className={`badge badge-sm ${worker.wageType === "daily" ? "badge-info" : "badge-warning"}`}>
                      {worker.wageType}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-2">
                    <span className="badge badge-outline badge-sm">{worker.role}</span>
                    {worker.skill && (
                      <span className="badge badge-ghost badge-sm">{worker.skill}</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-primary text-sm">
                      ₹ {Number(worker.wage).toLocaleString("en-IN")}
                    </p>
                    <div className="flex gap-1">
                      <button
                        className="btn btn-xs btn-info flex items-center gap-1"
                        onClick={() => startEdit(worker)}
                      >
                        <FiEdit2 className="w-3 h-3" /> Edit
                      </button>
                      <button
                        className="btn btn-xs btn-error flex items-center gap-1"
                        onClick={() => handleDeleteWorker(worker._id)}
                      >
                        <FiTrash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SUMMARY */}
        {workers.length > 0 && (
          <div className="mt-6 pt-6 border-t border-base-300">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="stat bg-base-200 p-4 rounded-lg">
                <div className="stat-title text-sm text-base-content opacity-70">Total Workers</div>
                <div className="stat-value text-lg text-base-content">{workers.length}</div>
              </div>
              <div className="stat bg-base-200 p-4 rounded-lg">
                <div className="stat-title text-sm text-base-content opacity-70">Daily Wage Workers</div>
                <div className="stat-value text-lg text-base-content">
                  {workers.filter((w) => w.wageType === "daily").length}
                </div>
              </div>
              <div className="stat bg-base-200 p-4 rounded-lg">
                <div className="stat-title text-sm text-base-content opacity-70">Monthly Wage Workers</div>
                <div className="stat-value text-lg text-base-content">
                  {workers.filter((w) => w.wageType === "monthly").length}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Workers;