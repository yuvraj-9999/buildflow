import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api.js";
import toast from "react-hot-toast";
import { FiInfo } from "react-icons/fi";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword)
      return toast.error("All fields are required");
    if (formData.password.length < 6) return toast.error("Password must be at least 6 characters");
    if (formData.password !== formData.confirmPassword) return toast.error("Passwords do not match");
    try {
      setLoading(true);
      const res = await api.post("/auth/register", { name: formData.name, email: formData.email, password: formData.password });
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        toast.success("Account created successfully!");
        navigate("/sites");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Registration failed. Please try again.");
    } finally { setLoading(false); }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-base-300 to-base-200 p-4">
      <div className="card w-full max-w-sm sm:max-w-md bg-base-100 shadow-2xl p-6 sm:p-8 border border-base-300">
        <h1 className="text-3xl font-bold text-center text-primary mb-2">BuildFlow</h1>
        <p className="mb-8 text-sm text-center opacity-70 text-base-content">
          Create an account to manage construction operations
        </p>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="form-control">
            <label className="label"><span className="label-text font-semibold">Full Name</span></label>
            <input type="text" placeholder="John Doe" className="input input-bordered w-full"
              value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
          </div>
          <div className="form-control">
            <label className="label"><span className="label-text font-semibold">Email Address</span></label>
            <input type="email" placeholder="your@email.com" className="input input-bordered w-full"
              value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          </div>
          <div className="form-control">
            <label className="label"><span className="label-text font-semibold">Password</span></label>
            <input type="password" placeholder="At least 6 characters" className="input input-bordered w-full"
              value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
          </div>
          <div className="form-control">
            <label className="label"><span className="label-text font-semibold">Confirm Password</span></label>
            <input type="password" placeholder="Confirm your password" className="input input-bordered w-full"
              value={formData.confirmPassword} onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} required />
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? <><span className="loading loading-spinner loading-xs"></span> Creating Account...</> : "Create Account"}
          </button>
        </form>

        <div className="divider my-6">or</div>
        <p className="text-center text-sm text-base-content">
          Already have an account?{" "}
          <Link to="/" className="link link-primary font-semibold">Login here</Link>
        </p>

        <div className="alert alert-info mt-6 flex items-start gap-2">
          <FiInfo className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span className="text-xs">Use the same email for all team members to track projects together.</span>
        </div>
      </div>
    </div>
  );
}
