import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "FEATURES", href: "#features" },
    { label: "PRICING", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="glass-nav aurora-bg noise relative overflow-hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-3">
      <Link to="/" className="flex items-center gap-2">
        <Icon icon="streamline-plump:shield-check" className="w-7 h-7 text-[var(--accent)]" />
        <span className="text-gradient text-xl font-bold tracking-tight" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
          SHIELDBOX
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="text-white/70 hover:text-white text-sm font-medium tracking-wide transition-colors"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {l.label}
          </a>
        ))}
        <Link to="/login" className="btn-secondary text-sm px-4 py-2">
          LOG IN
        </Link>
        <Link to="/register" className="btn-primary text-sm px-5 py-2">
          GET ACCESS
        </Link>
      </div>

      <button
        className="md:hidden text-white"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <Icon icon={menuOpen ? "streamline-plump:delete-1" : "streamline-plump:navigation-menu-4"} className="w-6 h-6" />
      </button>

      {menuOpen && (
        <div className="absolute top-full left-0 right-0 glass-nav md:hidden flex flex-col p-4 gap-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-white/70 hover:text-white text-sm font-medium py-2"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <Link to="/login" className="btn-secondary text-sm px-4 py-2 text-center" onClick={() => setMenuOpen(false)}>
            LOG IN
          </Link>
          <Link to="/register" className="btn-primary text-sm px-5 py-2 text-center" onClick={() => setMenuOpen(false)}>
            GET ACCESS
          </Link>
        </div>
      )}
    </nav>
  );
}