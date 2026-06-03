import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  FiMapPin,
  FiList,
  FiEdit2,
  FiPlus,
  FiSave,
  FiX,
  FiTrash2,
  FiCheck,
  FiDollarSign,
} from "react-icons/fi";

function Sites() {
  const [form, setForm] = useState({ name: "", location: "", budget: "" });
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  const fetchSites = async () => {
    try {
      setLoading(true);
      const res = await api.get("/sites");
      setSites(res.data || []);
    } catch (err) {
      console.log("Error fetching sites:", err);
      toast.error("Failed to fetch sites");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSites(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name || !form.location || !form.budget) {
      return toast.error("All fields are required");
    }
    try {
      await api.post("/sites", {
        name: form.name,
        location: form.location,
        budget: Number(form.budget),
      });
      toast.success("Site created successfully");
      setForm({ name: "", location: "", budget: "" });
      fetchSites();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error creating site");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!form.name || !form.location) {
      return toast.error("Name and location are required");
    }
    try {
      await api.put(`/sites/${editingId}`, {
        name: form.name,
        location: form.location,
      });
      toast.success("Site updated successfully");
      setForm({ name: "", location: "", budget: "" });
      setEditingId(null);
      fetchSites();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error updating site");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this site?")) return;
    try {
      await api.delete(`/sites/${id}`);
      toast.success("Site deleted successfully");
      localStorage.removeItem("siteId");
      fetchSites();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error deleting site");
    }
  };

  const handleSelectSite = (siteId) => {
    localStorage.setItem("siteId", siteId);
    toast.success("Site selected");
    setTimeout(() => navigate("/dashboard"), 500);
  };

  const startEdit = (site) => {
    setEditingId(site._id);
    setForm({ name: site.name, location: site.location, budget: site.budget });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ name: "", location: "", budget: "" });
  };

  return (
    <Layout hideSiteSelect={true}>
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold mb-1 text-base-content">Sites Management</h1>
        <p className="text-sm opacity-70 text-base-content">Create, manage, and select construction sites</p>
      </div>

      {/* CREATE / EDIT FORM */}
      <div className="card bg-base-100 border border-base-300 shadow-sm p-4 sm:p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
          {editingId ? (
            <><FiEdit2 className="w-5 h-5 text-info" /> Edit Site</>
          ) : (
            <><FiMapPin className="w-5 h-5 text-primary" /> Create New Site</>
          )}
        </h3>

        <form onSubmit={editingId ? handleUpdate : handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Site Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Location *"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              required
            />
            {!editingId && (
              <input
                type="number"
                className="input input-bordered w-full"
                placeholder="Budget (₹) *"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                required
              />
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <button type="submit" className="btn btn-primary flex-1 flex items-center gap-2">
              {editingId ? (
                <><FiSave className="w-4 h-4" /> Update Site</>
              ) : (
                <><FiPlus className="w-4 h-4" /> Create Site</>
              )}
            </button>
            {editingId && (
              <button type="button" className="btn btn-ghost flex items-center gap-2" onClick={cancelEdit}>
                <FiX className="w-4 h-4" /> Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* SITES LIST */}
      <div className="card bg-base-100 border border-base-300 shadow-sm p-4 sm:p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
          <FiList className="w-5 h-5 text-primary" />
          My Sites
        </h3>

        {loading ? (
          <div className="flex justify-center py-8">
            <span className="loading loading-spinner loading-md"></span>
          </div>
        ) : sites.length === 0 ? (
          <div className="text-center py-8">
            <p className="opacity-60 mb-2 text-base-content">No sites created yet</p>
            <p className="text-sm opacity-50 text-base-content">Create your first site above to get started</p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="border-b border-base-300 bg-base-200">
                    <th className="text-left font-semibold text-base-content">Site Name</th>
                    <th className="text-left font-semibold text-base-content">Location</th>
                    <th className="text-right font-semibold text-base-content">Budget</th>
                    <th className="text-right font-semibold text-base-content">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sites.map((site) => (
                    <tr key={site._id} className="border-b border-base-300 hover:bg-base-200 transition">
                      <td className="font-semibold text-base-content">{site.name}</td>
                      <td className="opacity-70 text-base-content">
                        <span className="flex items-center gap-1">
                          <FiMapPin className="w-3.5 h-3.5 flex-shrink-0" />
                          {site.location}
                        </span>
                      </td>
                      <td className="text-right font-semibold text-base-content">
                        <span className="flex items-center justify-end gap-1">
                          
                          ₹ {site.budget?.toLocaleString() || "N/A"}
                        </span>
                      </td>
                      <td className="text-right">
                        <div className="flex gap-1 justify-end">
                          <button
                            className="btn btn-sm btn-success flex items-center gap-1"
                            onClick={() => handleSelectSite(site._id)}
                          >
                            <FiCheck className="w-3.5 h-3.5" /> Select
                          </button>
                          <button
                            className="btn btn-sm btn-info flex items-center gap-1"
                            onClick={() => startEdit(site)}
                          >
                            <FiEdit2 className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button
                            className="btn btn-sm btn-error flex items-center gap-1"
                            onClick={() => handleDelete(site._id)}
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
              {sites.map((site) => (
                <div key={site._id} className="bg-base-200 rounded-xl p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-bold text-base-content">{site.name}</p>
                      <p className="text-sm opacity-60 flex items-center gap-1 text-base-content">
                        <FiMapPin className="w-3 h-3" /> {site.location}
                      </p>
                    </div>
                    <p className="font-semibold text-sm text-primary">
                      ₹ {site.budget?.toLocaleString() || "N/A"}
                    </p>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      className="btn btn-xs btn-success flex-1 flex items-center gap-1"
                      onClick={() => handleSelectSite(site._id)}
                    >
                      <FiCheck className="w-3 h-3" /> Select
                    </button>
                    <button
                      className="btn btn-xs btn-info flex items-center gap-1"
                      onClick={() => startEdit(site)}
                    >
                      <FiEdit2 className="w-3 h-3" /> Edit
                    </button>
                    <button
                      className="btn btn-xs btn-error flex items-center gap-1"
                      onClick={() => handleDelete(site._id)}
                    >
                      <FiTrash2 className="w-3 h-3" /> Delete
                    </button>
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

export default Sites;
