import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  FiPackage, FiTool, FiBarChart2, FiPlus, FiArrowDown,
} from "react-icons/fi";

function Inventory() {
  const [form, setForm] = useState({ materialName: "", quantity: "", unit: "", pricePerUnit: "", supplier: "" });
  const [useForm, setUseForm] = useState({ materialName: "", quantity: "" });
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(false);
  const siteId = localStorage.getItem("siteId");
  const navigate = useNavigate();

  const fetchInventory = async () => {
    if (!siteId) return;
    try {
      setLoading(true);
      const res = await api.get(`/inventory?siteId=${siteId}`);
      setMaterials(res.data || []);
    } catch (err) { console.log(err); toast.error("Failed to fetch inventory"); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    if (!siteId) { toast.error("Please select a site first"); navigate("/sites"); return; }
    fetchInventory();
  }, [siteId, navigate]);

  const handleAddMaterial = async (e) => {
    e.preventDefault();
    if (!form.materialName || !form.quantity || !form.unit || !form.pricePerUnit)
      return toast.error("Please fill all required fields");
    try {
      await api.post("/inventory/add", { ...form, quantity: Number(form.quantity), pricePerUnit: Number(form.pricePerUnit), siteId });
      toast.success("Material added successfully");
      setForm({ materialName: "", quantity: "", unit: "", pricePerUnit: "", supplier: "" });
      fetchInventory();
    } catch (err) { toast.error(err.response?.data?.message || "Error adding material"); }
  };

  const handleUseMaterial = async (e) => {
    e.preventDefault();
    if (!useForm.materialName || !useForm.quantity) return toast.error("Please fill all fields");
    try {
      await api.post("/inventory/use", { materialName: useForm.materialName, quantity: Number(useForm.quantity), siteId });
      toast.success("Material used successfully");
      setUseForm({ materialName: "", quantity: "" });
      fetchInventory();
    } catch (err) { toast.error(err.response?.data?.message || "Error using material"); }
  };

  if (!siteId) return (
    <Layout><div className="alert alert-warning"><span>Please select a site from the navbar to continue</span></div></Layout>
  );

  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-1 text-base-content">Inventory Management</h2>
        <p className="text-sm opacity-70 text-base-content">Track and manage materials for your site</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
        {/* ADD MATERIAL */}
        <div className="card bg-base-100 border border-base-300 shadow-sm p-4 sm:p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
            <FiPackage className="w-5 h-5 text-primary" /> Add Material
          </h3>
          <form onSubmit={handleAddMaterial} className="space-y-3">
            <input className="input input-bordered w-full input-sm" placeholder="Material Name (e.g., Cement, Sand) *"
              value={form.materialName} onChange={(e) => setForm({ ...form, materialName: e.target.value })} required />
            <div className="grid grid-cols-2 gap-2">
              <input type="number" className="input input-bordered input-sm w-full" placeholder="Quantity *"
                value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required />
              <input className="input input-bordered input-sm w-full" placeholder="Unit (kg, m³, L) *"
                value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} required />
            </div>
            <input type="number" className="input input-bordered input-sm w-full" placeholder="Price per unit (₹) *"
              value={form.pricePerUnit} onChange={(e) => setForm({ ...form, pricePerUnit: e.target.value })} required step="0.01" />
            <input className="input input-bordered input-sm w-full" placeholder="Supplier (optional)"
              value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })} />
            <button type="submit" className="btn btn-primary w-full btn-sm flex items-center gap-2">
              <FiPlus className="w-4 h-4" /> Add Material
            </button>
          </form>
        </div>

        {/* USE MATERIAL */}
        <div className="card bg-base-100 border border-base-300 shadow-sm p-4 sm:p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
            <FiTool className="w-5 h-5 text-warning" /> Use Material
          </h3>
          <form onSubmit={handleUseMaterial} className="space-y-3">
            <select className="select select-bordered select-sm w-full" value={useForm.materialName}
              onChange={(e) => setUseForm({ ...useForm, materialName: e.target.value })} required>
              <option value="">Select Material *</option>
              {materials.map((item) => (
                <option key={item._id} value={item.materialName}>
                  {item.materialName} ({item.quantity} {item.unit})
                </option>
              ))}
            </select>
            <input type="number" className="input input-bordered input-sm w-full" placeholder="Quantity to use *"
              value={useForm.quantity} onChange={(e) => setUseForm({ ...useForm, quantity: e.target.value })} required step="0.01" />
            <button type="submit" className="btn btn-warning w-full btn-sm flex items-center gap-2">
              <FiArrowDown className="w-4 h-4" /> Use Material
            </button>
          </form>
        </div>
      </div>

      {/* INVENTORY TABLE */}
      <div className="card bg-base-100 border border-base-300 shadow-sm p-4 sm:p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-base-content">
          <FiBarChart2 className="w-5 h-5 text-primary" /> Current Inventory
        </h3>

        {loading ? (
          <div className="flex justify-center py-8"><span className="loading loading-spinner loading-md"></span></div>
        ) : materials.length === 0 ? (
          <div className="text-center py-8 opacity-60 text-base-content">No materials added yet. Create your first material above!</div>
        ) : (
          <>
            <div className="hidden sm:block overflow-x-auto">
              <table className="table table-sm w-full">
                <thead>
                  <tr className="border-b border-base-300 bg-base-200">
                    <th className="text-left font-bold text-base-content">Material</th>
                    <th className="text-right font-bold text-base-content">Quantity</th>
                    <th className="text-left font-bold text-base-content">Unit</th>
                    <th className="text-right font-bold text-base-content">Price/Unit</th>
                    <th className="text-right font-bold text-base-content">Total Cost</th>
                    <th className="text-left font-bold text-base-content">Supplier</th>
                  </tr>
                </thead>
                <tbody>
                  {materials.map((item) => (
                    <tr key={item._id} className="border-b border-base-300 hover:bg-base-200 transition">
                      <td className="font-semibold text-base-content">{item.materialName}</td>
                      <td className="text-right">
                        <span className={`badge ${item.quantity < 5 ? "badge-warning" : "badge-success"}`}>{item.quantity}</span>
                      </td>
                      <td className="text-base-content">{item.unit}</td>
                      <td className="text-right text-base-content">₹ {Number(item.pricePerUnit).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
                      <td className="text-right font-semibold text-primary">₹ {Number(item.totalCost).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
                      <td className="opacity-70 text-sm text-base-content">{item.supplier || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="sm:hidden space-y-3">
              {materials.map((item) => (
                <div key={item._id} className="bg-base-200 rounded-xl p-4">
                  <div className="flex items-start justify-between mb-1">
                    <p className="font-bold text-base-content">{item.materialName}</p>
                    <span className={`badge badge-sm ${item.quantity < 5 ? "badge-warning" : "badge-success"}`}>
                      {item.quantity} {item.unit}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="opacity-60 text-base-content">{item.supplier || "No supplier"}</span>
                    <span className="font-semibold text-primary">₹ {Number(item.totalCost).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                  </div>
                  <p className="text-xs opacity-50 mt-1 text-base-content">
                    ₹ {Number(item.pricePerUnit).toLocaleString("en-IN", { minimumFractionDigits: 2 })} / {item.unit}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        {materials.length > 0 && (
          <div className="mt-6 pt-6 border-t border-base-300">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="stat bg-base-200 p-4 rounded-lg">
                <div className="stat-title text-sm text-base-content opacity-70">Total Materials</div>
                <div className="stat-value text-lg text-base-content">{materials.length}</div>
              </div>
              <div className="stat bg-base-200 p-4 rounded-lg">
                <div className="stat-title text-sm text-base-content opacity-70">Total Stock Value</div>
                <div className="stat-value text-lg text-primary">
                  ₹ {materials.reduce((sum, m) => sum + (Number(m.totalCost) || 0), 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                </div>
              </div>
              <div className="stat bg-base-200 p-4 rounded-lg">
                <div className="stat-title text-sm text-base-content opacity-70">Low Stock Items</div>
                <div className="stat-value text-lg text-base-content">{materials.filter((m) => m.quantity < 5).length}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Inventory;