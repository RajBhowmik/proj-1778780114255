import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

export default function Footer() {
  const footerLinks = [
    { section: "PRODUCT", links: ["Threat Radar", "Encrypted Vault", "Breach Alert", "Access Fortress", "Compliance Grid"] },
    { section: "COMPANY", links: ["About", "Careers", "Blog", "Press"] },
    { section: "SUPPORT", links: ["Docs", "Status", "Contact", "Security"] },
  ];

  const socials = [
    { icon: "mdi:twitter", label: "Twitter" },
    { icon: "mdi:github", label: "GitHub" },
    { icon: "mdi:linkedin", label: "LinkedIn" },
    { icon: "mdi:discord", label: "Discord" },
  ];

  return (
    <footer className="aurora-bg noise relative overflow-hidden border-t border-white/10">
      <div className="h-px w-full text-gradient" style={{ background: "var(--brand-glow)" }} />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Icon icon="streamline-plump:shield-check" className="w-6 h-6 text-[var(--accent)]" />
              <span className="text-gradient font-bold text-lg">SHIELDBOX</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Autonomous AI cybersecurity. Built for speed. Designed for SMBs.
            </p>
            <div className="flex gap-3 mt-4">
              {socials.map((s) => (
                <a key={s.label} href="#" className="text-white/40 hover:text-white transition-colors">
                  <Icon icon={s.icon} className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          {footerLinks.map((section) => (
            <div key={section.section}>
              <h4 className="text-white/90 text-xs font-bold tracking-widest mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                {section.section}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/50 hover:text-white text-sm transition-colors" style={{ fontFamily: "Inter, sans-serif" }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs" style={{ fontFamily: "Inter, sans-serif" }}>
            &copy; {new Date().getFullYear()} ShieldBox. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-white text-xs transition-colors">Privacy</a>
            <a href="#" className="text-white/40 hover:text-white text-xs transition-colors">Terms</a>
            <a href="#" className="text-white/40 hover:text-white text-xs transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}