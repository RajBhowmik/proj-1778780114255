import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { register } from "../services/api";
import Hero3D from "../components/Hero3D";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await register(email, password, name, company);
      localStorage.setItem("shieldbox_token", data.token);
      localStorage.setItem("shieldbox_user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Couldn't connect. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="aurora-bg noise relative overflow-hidden min-h-screen flex items-center justify-center px-6">
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-90"><Hero3D /></div>
      <div className="w-full max-w-md relative z-10">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <Icon icon="streamline-plump:shield-check" className="w-8 h-8 text-[var(--accent)]" />
          <span className="text-gradient text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>SHIELDBOX</span>
        </Link>
        <div className="card">
          <h1 className="text-gradient text-white text-2xl font-bold mb-2 text-center" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            JOIN THE DROP
          </h1>
          <p className="text-white/50 text-sm text-center mb-6">Create your account — limited slots</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 mb-4 text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">NAME</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input w-full"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">EMAIL</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input w-full"
                placeholder="you@company.com"
                required
              />
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">COMPANY (OPTIONAL)</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="input w-full"
                placeholder="Your company"
              />
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">PASSWORD</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input w-full"
                placeholder="Min 8 characters"
                required
                minLength={8}
              />
            </div>
            <button type="submit" className="btn-primary magnetic pulse-glow w-full py-3 font-bold text-sm" disabled={loading}>
              {loading ? "CREATING ACCOUNT..." : "GET ACCESS"}
            </button>
          </form>

          <p className="text-white/50 text-sm text-center mt-6">
            Already in?{" "}
            <Link to="/login" className="text-[var(--accent)] hover:underline font-medium">
              LOG IN
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}