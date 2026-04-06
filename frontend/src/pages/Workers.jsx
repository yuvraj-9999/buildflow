import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import toast from "react-hot-toast";

function Workers() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    role: "",
    wageType: "daily",
    wage: "",
  });

  const [workers, setWorkers] = useState([]);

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

  useEffect(() => {
    fetchWorkers();
  }, [siteId]);

  // 🔥 ADD WORKER
  const handleAddWorker = async (e) => {
    e.preventDefault();

    if (!siteId) {
      return toast.error("Please select a site first");
    }

    if (!form.name || !form.role || !form.wage) {
      return toast.error("Name, role and wage are required");
    }

    try {
      await api.post("/workers", {
        ...form,
        wage: Number(form.wage),
        site: siteId, // ✅ correct
      });

      toast.success("Worker added");

      setForm({
        name: "",
        phone: "",
        role: "",
        wageType: "daily",
        wage: "",
      });

      fetchWorkers();

    } catch (err) {
      console.log("ERROR:", err.response?.data);
      toast.error(err.response?.data?.message || "Error");
    }
  };

  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Workers</h2>
        <p className="text-sm opacity-60">
          Manage workers for selected site
        </p>
      </div>

      {!siteId && (
        <p className="text-red-500 mb-4">
          Please select a site from navbar first
        </p>
      )}

      {/* ADD WORKER */}
      <div className="card bg-base-100 border p-4 mb-6">
        <h3 className="font-semibold mb-4">Add Worker</h3>

        <form
          onSubmit={handleAddWorker}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <input
            className="input input-bordered"
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            className="input input-bordered"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <input
            className="input input-bordered"
            placeholder="Role"
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
          />

          <select
            className="select select-bordered"
            value={form.wageType}
            onChange={(e) =>
              setForm({ ...form, wageType: e.target.value })
            }
          >
            <option value="daily">Daily</option>
            <option value="monthly">Monthly</option>
          </select>

          <input
            type="number"
            className="input input-bordered"
            placeholder="Wage"
            value={form.wage}
            onChange={(e) =>
              setForm({ ...form, wage: e.target.value })
            }
          />

          <button className="btn btn-primary">
            Add Worker
          </button>
        </form>
      </div>

      {/* WORKER LIST */}
      <div className="card bg-base-100 border p-4">
        <h3 className="font-semibold mb-4">Worker List</h3>

        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Wage Type</th>
                <th>Wage</th>
              </tr>
            </thead>

            <tbody>
              {workers.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center opacity-60">
                    No workers added yet
                  </td>
                </tr>
              ) : (
                workers.map((worker) => (
                  <tr key={worker._id}>
                    <td>{worker.name}</td>
                    <td>{worker.phone}</td>
                    <td>{worker.role}</td>
                    <td>{worker.wageType}</td>
                    <td>{worker.wage}</td>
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

export default Workers;