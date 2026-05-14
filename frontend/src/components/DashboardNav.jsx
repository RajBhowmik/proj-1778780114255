import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";

const navItems = [
  { path: "/dashboard", label: "OVERVIEW", icon: "streamline-plump:dashboard-3" },
  { path: "/dashboard/threats", label: "THREATS", icon: "streamline-plump:radar" },
  { path: "/dashboard/vault", label: "VAULT", icon: "streamline-plump:lock-2" },
  { path: "/dashboard/breaches", label: "BREACHES", icon: "streamline-plump:alert-triangle" },
  { path: "/dashboard/access", label: "ACCESS", icon: "streamline-plump:castle" },
  { path: "/dashboard/compliance", label: "COMPLIANCE", icon: "streamline-plump:check-list" },
];

export default function DashboardNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("shieldbox_user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("shieldbox_token");
    localStorage.removeItem("shieldbox_user");
    navigate("/");
  };

  return (
    <section className="aurora-bg noise relative overflow-hidden">
      <nav className="glass-nav sticky top-0 z-40 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2">
              <Icon icon="streamline-plump:shield-check" className="w-6 h-6 text-[var(--accent)]" />
              <span className="text-gradient text-lg font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                SHIELDBOX
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    location.pathname === item.path
                      ? "bg-white/10 text-white"
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon icon={item.icon} className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/60 text-xs hidden sm:block">{user.name || user.email || ""}</span>
            <button onClick={handleLogout} className="btn-secondary text-xs px-3 py-1.5">
              LOG OUT
            </button>
          </div>
        </div>
        {/* Mobile nav */}
        <div className="flex md:hidden items-center gap-1 mt-2 overflow-x-auto pb-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                location.pathname === item.path
                  ? "bg-white/10 text-white"
                  : "text-white/50 hover:text-white"
              }`}
            >
              <Icon icon={item.icon} className="w-3.5 h-3.5" />
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </section>
  );
}