import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { login } from "../services/api";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(email, password);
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
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <Icon icon="streamline-plump:shield-check" className="w-8 h-8 text-[var(--accent)]" />
          <span className="text-gradient text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>SHIELDBOX</span>
        </Link>
        <div className="card">
          <h1 className="text-gradient text-white text-2xl font-bold mb-2 text-center" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            WELCOME BACK
          </h1>
          <p className="text-white/50 text-sm text-center mb-6">Log in to your dashboard</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 mb-4 text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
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
              <label className="text-white/70 text-xs font-medium mb-1 block">PASSWORD</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input w-full"
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full py-3 font-bold text-sm" disabled={loading}>
              {loading ? "AUTHENTICATING..." : "LOG IN"}
            </button>
          </form>

          <p className="text-white/50 text-sm text-center mt-6">
            No account yet?{" "}
            <Link to="/register" className="text-[var(--accent)] hover:underline font-medium">
              GET ACCESS
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}