import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import toast from "react-hot-toast";

function Inventory() {
  const [form, setForm] = useState({
    materialName: "",
    quantity: "",
    unit: "",
    pricePerUnit: "",
    supplier: "",
  });

  const [useForm, setUseForm] = useState({
    materialName: "",
    quantity: "",
  });

  const [materials, setMaterials] = useState([]);

  const siteId = localStorage.getItem("siteId");

  // 🔥 FETCH INVENTORY
 const fetchInventory = async () => {
  try {
    const res = await api.get(`/inventory?siteId=${siteId}`);
    setMaterials(res.data);
  } catch (err) {
    console.log(err);
  }
};

  useEffect(() => {
    fetchInventory();
  }, []);

  // 🔥 ADD MATERIAL
  const handleAddMaterial = async (e) => {
    e.preventDefault();

    if (!form.materialName || !form.quantity || !form.pricePerUnit) {
      return toast.error("Please fill required fields");
    }

    try {
      await api.post("/inventory/add", {
        ...form,
        quantity: Number(form.quantity),
        pricePerUnit: Number(form.pricePerUnit),
        siteId,
      });

      toast.success("Material added");

      setForm({
        materialName: "",
        quantity: "",
        unit: "",
        pricePerUnit: "",
        supplier: "",
      });

      fetchInventory();

    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  // 🔥 USE MATERIAL
  const handleUseMaterial = async (e) => {
    e.preventDefault();

    if (!useForm.materialName || !useForm.quantity) {
      return toast.error("Please fill all fields");
    }

    try {
      await api.post("/inventory/use", {
        materialName: useForm.materialName,
        quantity: Number(useForm.quantity),
        siteId,
      });

      toast.success("Material used");

      setUseForm({
        materialName: "",
        quantity: "",
      });

      fetchInventory();

    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  return (
    <Layout>
      {/* HEADER */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Inventory</h2>
        <p className="text-sm opacity-60">
          Manage materials for selected site
        </p>
      </div>

      {/* ACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

        {/* ADD MATERIAL */}
        <div className="card bg-base-100 border p-4">
          <h3 className="font-semibold mb-4">Add Material</h3>

          <form onSubmit={handleAddMaterial} className="space-y-3">

            <input
              className="input input-bordered w-full"
              placeholder="Material Name"
              value={form.materialName}
              onChange={(e) =>
                setForm({ ...form, materialName: e.target.value })
              }
            />

            <input
              type="number"
              className="input input-bordered w-full"
              placeholder="Quantity"
              value={form.quantity}
              onChange={(e) =>
                setForm({ ...form, quantity: e.target.value })
              }
            />

            <input
              className="input input-bordered w-full"
              placeholder="Unit"
              value={form.unit}
              onChange={(e) =>
                setForm({ ...form, unit: e.target.value })
              }
            />

            <input
              type="number"
              className="input input-bordered w-full"
              placeholder="Price per unit"
              value={form.pricePerUnit}
              onChange={(e) =>
                setForm({ ...form, pricePerUnit: e.target.value })
              }
            />

            <input
              className="input input-bordered w-full"
              placeholder="Supplier"
              value={form.supplier}
              onChange={(e) =>
                setForm({ ...form, supplier: e.target.value })
              }
            />

            <button className="btn btn-primary w-full">
              Add Material
            </button>

          </form>
        </div>

        {/* USE MATERIAL */}
        <div className="card bg-base-100 border p-4">
          <h3 className="font-semibold mb-4">Use Material</h3>

          <form onSubmit={handleUseMaterial} className="space-y-3">

            <select
              className="select select-bordered w-full"
              value={useForm.materialName}
              onChange={(e) =>
                setUseForm({ ...useForm, materialName: e.target.value })
              }
            >
              <option value="">Select Material</option>
              {materials.map((item) => (
                <option key={item._id} value={item.materialName}>
                  {item.materialName}
                </option>
              ))}
            </select>

            <input
              type="number"
              className="input input-bordered w-full"
              placeholder="Quantity to use"
              value={useForm.quantity}
              onChange={(e) =>
                setUseForm({ ...useForm, quantity: e.target.value })
              }
            />

            <button className="btn btn-warning w-full">
              Use Material
            </button>

          </form>
        </div>

      </div>

      {/* TABLE */}
      <div className="card bg-base-100 border p-4">

        <h3 className="font-semibold mb-4">Current Inventory</h3>

        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>Material</th>
                <th>Quantity</th>
                <th>Unit</th>
                <th>Price</th>
                <th>Total Cost</th>
              </tr>
            </thead>

            <tbody>
              {materials.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center opacity-60">
                    No materials added yet
                  </td>
                </tr>
              ) : (
                materials.map((item) => (
                  <tr key={item._id}>
                    <td>{item.materialName}</td>
                    <td>{item.quantity}</td>
                    <td>{item.unit}</td>
                    <td>{item.pricePerUnit}</td>
                    <td>{item.totalCost}</td>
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

export default Inventory;