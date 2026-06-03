import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api.js";
import toast from "react-hot-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      return toast.error("Please fill in all fields");
    }

    try {
      setLoading(true);
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        toast.success("Login successful!");
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error);
      toast.error("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-base-300 to-base-200 p-4">
      <div className="card w-full max-w-sm sm:max-w-md bg-base-100 shadow-2xl p-6 sm:p-8 border border-base-300">
        {/* LOGO & TITLE */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-primary mb-2">
          BuildFlow
        </h1>
        <p className="mb-8 text-sm text-center opacity-70">
          Construction Management System
        </p>

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Email Address</span>
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              className="input input-bordered w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Password</span>
            </label>
            <input
              type="password"
              placeholder="Your password"
              className="input input-bordered w-full"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="loading loading-spinner loading-xs"></span>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        {/* DIVIDER */}
        <div className="divider my-6">or</div>

        {/* REGISTER LINK */}
        <p className="text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="link link-primary font-semibold">
            Create one here
          </Link>
        </p>

        
      </div>
    </div>
  );
}