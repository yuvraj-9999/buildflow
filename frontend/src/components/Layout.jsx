import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import ThemeToggle from "./ThemeToggle";
import {
  FiGrid,
  FiMapPin,
  FiPackage,
  FiUsers,
  FiCreditCard,
  FiClipboard,
  FiMenu,
  FiX,
  FiLogOut,
} from "react-icons/fi";

const NAV_LINKS = [
  { to: "/dashboard",  label: "Dashboard",  Icon: FiGrid },
  { to: "/sites",      label: "Sites",       Icon: FiMapPin },
  { to: "/inventory",  label: "Inventory",   Icon: FiPackage },
  { to: "/workers",    label: "Workers",     Icon: FiUsers },
  { to: "/payments",   label: "Payments",    Icon: FiCreditCard },
  { to: "/attendance", label: "Attendance",  Icon: FiClipboard },
];

function Layout({ children, hideSiteSelect = false }) {
  const [sites, setSites] = useState([]);
  const [selectedSite, setSelectedSite] = useState(
    localStorage.getItem("siteId") || ""
  );
  const [activeSiteName, setActiveSiteName] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navigate = useNavigate();

  // ── Fetch sites ─────────────────────────────────────────
  const fetchSites = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await api.get("/sites");
      setSites(res.data || []);

      const siteId = localStorage.getItem("siteId");
      if (siteId) {
        const site = res.data?.find((s) => s._id === siteId);
        if (site) setActiveSiteName(site.name);
      }
    } catch (err) {
      console.log("Sites fetch error:", err);
      setSites([]);
    }
  };

  useEffect(() => {
    fetchSites();
  }, []);

  // ── Site change ──────────────────────────────────────────
  const handleSiteChange = (e) => {
    const siteId = e.target.value;
    setSelectedSite(siteId);
    localStorage.setItem("siteId", siteId);
    const site = sites.find((s) => s._id === siteId);
    if (site) setActiveSiteName(site.name);
    window.location.reload();
  };

  // ── Logout ───────────────────────────────────────────────
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <div className="min-h-screen bg-base-200">

      {/* ── MOBILE DRAWER BACKDROP ──────────────────────── */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={closeDrawer}
        />
      )}

      {/* ── MOBILE DRAWER PANEL ─────────────────────────── */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-base-100 shadow-2xl
          transform transition-transform duration-300 ease-in-out md:hidden
          ${drawerOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-base-300">
          <span className="text-lg font-bold text-base-content">BuildFlow</span>
          <button
            onClick={closeDrawer}
            className="btn btn-ghost btn-sm btn-square"
            aria-label="Close navigation menu"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="p-3 space-y-0.5">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={closeDrawer}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg
                hover:bg-base-200 active:bg-base-300
                font-medium text-sm text-base-content transition-colors duration-150"
            >
              <link.Icon className="w-4 h-4 flex-shrink-0 opacity-70" />
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Footer — site selector + logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-base-300 space-y-2">
          {!hideSiteSelect && (
            <select
              className="select select-bordered select-sm w-full"
              value={selectedSite}
              onChange={handleSiteChange}
            >
              <option value="">Select Site</option>
              {sites.map((site) => (
                <option key={site._id} value={site._id}>
                  {site.name}
                </option>
              ))}
            </select>
          )}
          <button
            onClick={handleLogout}
            className="btn btn-error btn-sm w-full flex items-center gap-2"
          >
            <FiLogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* ── STICKY NAVBAR ───────────────────────────────── */}
      <header className="navbar bg-base-100 shadow-md px-3 sm:px-4 sticky top-0 z-30">

        {/* Left: hamburger + logo */}
        <div className="flex-1 flex items-center gap-2 min-w-0">
          <button
            className="btn btn-ghost btn-sm btn-square md:hidden flex-shrink-0"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
          >
            <FiMenu className="w-5 h-5" />
          </button>

          <Link to="/" className="text-base sm:text-lg font-bold tracking-tight whitespace-nowrap text-base-content">
             BuildFlow
          </Link>
        </div>

        {/* Center: desktop nav links */}
        <nav className="hidden md:flex gap-1 flex-shrink-0">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="btn btn-ghost btn-sm text-xs flex items-center gap-1.5"
            >
              <link.Icon className="w-3.5 h-3.5" />
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: theme toggle + site select + logout */}
        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">

          <ThemeToggle />

          {/* Site selector — desktop only */}
          {!hideSiteSelect && (
            <select
              className="select select-bordered select-sm hidden md:block max-w-[150px]"
              value={selectedSite}
              onChange={handleSiteChange}
            >
              <option value="">Select Site</option>
              {sites.map((site) => (
                <option key={site._id} value={site._id}>
                  {site.name}
                </option>
              ))}
            </select>
          )}

          {/* Logout — desktop only (mobile uses drawer) */}
          <button
            onClick={handleLogout}
            className="btn btn-error btn-sm hidden md:inline-flex items-center gap-1.5"
          >
            <FiLogOut className="w-3.5 h-3.5" />
            Logout
          </button>

        </div>
      </header>

      {/* ── PAGE CONTENT ────────────────────────────────── */}
      <main className="p-3 sm:p-4 md:p-6">
        {children}
      </main>

    </div>
  );
}

export default Layout;