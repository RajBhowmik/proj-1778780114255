import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import DashboardNav from "../components/DashboardNav";
import { getThreats, createThreat, updateThreat, deleteThreat, analyzeThreat } from "../services/api";

const severityColors = {
  LOW: "bg-green-500/20 text-green-400",
  MEDIUM: "bg-yellow-500/20 text-yellow-400",
  HIGH: "bg-orange-500/20 text-orange-400",
  CRITICAL: "bg-red-500/20 text-red-400",
};

const statusColors = {
  ACTIVE: "bg-red-500/20 text-red-400",
  INVESTIGATING: "bg-yellow-500/20 text-yellow-400",
  MITIGATED: "bg-blue-500/20 text-blue-400",
  RESOLVED: "bg-green-500/20 text-green-400",
};

export default function ThreatsPage() {
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [analyzing, setAnalyzing] = useState(null);
  const [analysis, setAnalysis] = useState("");
  const [form, setForm] = useState({ title: "", description: "", severity: "MEDIUM", source: "" });

  const load = async () => {
    try {
      const data = await getThreats();
      setThreats(data.threats);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createThreat(form);
      setForm({ title: "", description: "", severity: "MEDIUM", source: "" });
      setShowForm(false);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateThreat(id, { status, ...(status === "RESOLVED" ? { resolvedAt: new Date().toISOString() } : {}) });
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this threat?")) return;
    try {
      await deleteThreat(id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAnalyze = async (threat) => {
    setAnalyzing(threat.id);
    setAnalysis("");
    try {
      const data = await analyzeThreat({
        title: threat.title,
        description: threat.description,
        severity: threat.severity,
        source: threat.source,
      });
      setAnalysis(data.analysis);
      await updateThreat(threat.id, { aiAnalysis: data.analysis });
      load();
    } catch (err) {
      setAnalysis("Analysis failed: " + err.message);
    }
  };

  return (
    <section className="aurora-bg noise relative overflow-hidden min-h-screen text-white">
      <DashboardNav />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-gradient text-3xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            THREAT RADAR
          </h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm px-4 py-2">
            {showForm ? "CANCEL" : "+ NEW THREAT"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} className="card mb-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-white/70 text-xs font-medium mb-1 block">TITLE</label>
                <input className="input w-full" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div>
                <label className="text-white/70 text-xs font-medium mb-1 block">SOURCE</label>
                <input className="input w-full" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} required />
              </div>
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">DESCRIPTION</label>
              <textarea className="input w-full h-24 resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">SEVERITY</label>
              <select className="input w-full" value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })}>
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
                <option value="CRITICAL">CRITICAL</option>
              </select>
            </div>
            <button type="submit" className="btn-primary text-sm px-6 py-2">LOG THREAT</button>
          </form>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="shimmer w-8 h-8 rounded-full" />
          </div>
        ) : threats.length === 0 ? (
          <div className="card text-center py-12">
            <Icon icon="streamline-plump:radar-color" className="w-12 h-12 mx-auto mb-4" />
            <p className="text-white/60 text-sm">Nothing here yet — drops incoming.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {threats.map((t) => (
              <div key={t.id} className="card">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h3 className="text-white font-bold text-sm" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{t.title}</h3>
                      <span className={`pill text-xs ${severityColors[t.severity]}`}>{t.severity}</span>
                      <span className={`pill text-xs ${statusColors[t.status]}`}>{t.status}</span>
                    </div>
                    <p className="text-white/60 text-sm mb-2">{t.description}</p>
                    <p className="text-white/40 text-xs">Source: {t.source} · Detected: {new Date(t.detectedAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => handleAnalyze(t)} className="btn-secondary text-xs px-3 py-1" disabled={analyzing === t.id}>
                      {analyzing === t.id ? "..." : "AI SCAN"}
                    </button>
                    <select
                      className="input text-xs py-1 px-2"
                      value={t.status}
                      onChange={(e) => handleStatusUpdate(t.id, e.target.value)}
                    >
                      <option value="ACTIVE">ACTIVE</option>
                      <option value="INVESTIGATING">INVESTIGATING</option>
                      <option value="MITIGATED">MITIGATED</option>
                      <option value="RESOLVED">RESOLVED</option>
                    </select>
                    <button onClick={() => handleDelete(t.id)} className="text-red-400/60 hover:text-red-400 transition-colors">
                      <Icon icon="streamline-plump:delete-1" className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {(analyzing === t.id && analysis) && (
                  <div className="mt-4 p-4 rounded-lg bg-white/5 border border-white/10">
                    <p className="text-white/70 text-sm whitespace-pre-wrap">{analysis}</p>
                  </div>
                )}
                {t.aiAnalysis && analyzing !== t.id && (
                  <details className="mt-3">
                    <summary className="text-[var(--accent)] text-xs cursor-pointer hover:underline">VIEW AI ANALYSIS</summary>
                    <div className="mt-2 p-3 rounded-lg bg-white/5 text-white/70 text-sm whitespace-pre-wrap">{t.aiAnalysis}</div>
                  </details>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}