import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Layout({ children }) {
  const [sites, setSites] = useState([]);
  const [selectedSite, setSelectedSite] = useState(
    localStorage.getItem("siteId") || ""
  );

  const navigate = useNavigate();

  // 🔥 FETCH SITES (SAFE)
  const fetchSites = async () => {
    try {
      const token = localStorage.getItem("token");

      // 🔴 if no token → don't call API
      if (!token) return;

      const res = await api.get("/sites");
      setSites(res.data || []);

    } catch (err) {
      console.log("Sites fetch error:", err);
      setSites([]); // prevent crash
    }
  };

  useEffect(() => {
    fetchSites();
  }, []);

  // 🔥 HANDLE SITE CHANGE
  const handleSiteChange = (e) => {
    const siteId = e.target.value;
    setSelectedSite(siteId);
    localStorage.setItem("siteId", siteId);

    window.location.reload();
  };

  // 🔥 LOGOUT
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-base-200">

      {/* NAVBAR */}
      <div className="navbar bg-base-100 shadow-md px-4">

        {/* LEFT */}
        <div className="flex-1">
          <Link to="/" className="text-xl font-bold">
            BuildFlow
          </Link>
        </div>

        {/* CENTER NAV */}
        <div className="hidden md:flex gap-4">
          <Link to="/dashboard" className="btn btn-ghost btn-sm">
            Dashboard
          </Link>
          <Link to="/inventory" className="btn btn-ghost btn-sm">
            Inventory
          </Link>
          <Link to="/workers" className="btn btn-ghost btn-sm">
            Workers
          </Link>
          <Link to="/payments" className="btn btn-ghost btn-sm">
            Payments
          </Link>
          <Link to="/attendance" className="btn btn-ghost btn-sm">
            Attendance
          </Link>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">

          {/* SITE SELECT */}
          <select
            className="select select-bordered select-sm"
            value={selectedSite}
            onChange={handleSiteChange}
          >
            <option value="">Select Site</option>

            {sites.length > 0 &&
              sites.map((site) => (
                <option key={site._id} value={site._id}>
                  {site.name}
                </option>
              ))}
          </select>

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="btn btn-error btn-sm"
          >
            Logout
          </button>

        </div>
      </div>

      {/* MOBILE NAV */}
      <div className="md:hidden flex justify-around bg-base-100 p-2 border-t">
        <Link to="/dashboard" className="btn btn-ghost btn-xs">Home</Link>
        <Link to="/inventory" className="btn btn-ghost btn-xs">Inventory</Link>
        <Link to="/workers" className="btn btn-ghost btn-xs">Workers</Link>
        <Link to="/payments" className="btn btn-ghost btn-xs">
          Payments
        </Link>
        <Link to="/attendance" className="btn btn-ghost btn-xs">
          Attendance
        </Link>
      </div>

      {/* CONTENT */}
      <div className="p-4">
        {children}
      </div>

    </div>
  );
}

export default Layout;