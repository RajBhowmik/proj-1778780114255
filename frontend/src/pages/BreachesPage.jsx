import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import DashboardNav from "../components/DashboardNav";
import { getBreaches, createBreach, updateBreach, deleteBreach } from "../services/api";

const severityColors = {
  LOW: "bg-green-500/20 text-green-400",
  MEDIUM: "bg-yellow-500/20 text-yellow-400",
  HIGH: "bg-orange-500/20 text-orange-400",
  CRITICAL: "bg-red-500/20 text-red-400",
};

const statusColors = {
  NEW: "bg-red-500/20 text-red-400",
  ACKNOWLEDGED: "bg-yellow-500/20 text-yellow-400",
  INVESTIGATING: "bg-blue-500/20 text-blue-400",
  REMEDIATED: "bg-green-500/20 text-green-400",
  CLOSED: "bg-white/10 text-white/50",
};

export default function BreachesPage() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", severity: "HIGH", affectedAssets: "", remediationSteps: "" });

  const load = async () => {
    try {
      const data = await getBreaches();
      setAlerts(data.alerts);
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
      await createBreach(form);
      setForm({ title: "", description: "", severity: "HIGH", affectedAssets: "", remediationSteps: "" });
      setShowForm(false);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const updates = { status };
      if (status === "ACKNOWLEDGED") updates.acknowledgedAt = new Date().toISOString();
      if (status === "CLOSED") updates.resolvedAt = new Date().toISOString();
      await updateBreach(id, updates);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this breach alert?")) return;
    try {
      await deleteBreach(id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <section className="aurora-bg noise relative overflow-hidden min-h-screen text-white">
      <DashboardNav />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-gradient text-3xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            BREACH ALERTS
          </h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm px-4 py-2">
            {showForm ? "CANCEL" : "+ LOG BREACH"}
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
                <label className="text-white/70 text-xs font-medium mb-1 block">SEVERITY</label>
                <select className="input w-full" value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })}>
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                  <option value="CRITICAL">CRITICAL</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">DESCRIPTION</label>
              <textarea className="input w-full h-20 resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">AFFECTED ASSETS</label>
              <input className="input w-full" value={form.affectedAssets} onChange={(e) => setForm({ ...form, affectedAssets: e.target.value })} required placeholder="e.g. Production DB, Auth Service" />
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">REMEDIATION STEPS (OPTIONAL)</label>
              <textarea className="input w-full h-16 resize-none" value={form.remediationSteps} onChange={(e) => setForm({ ...form, remediationSteps: e.target.value })} />
            </div>
            <button type="submit" className="btn-primary text-sm px-6 py-2">LOG BREACH</button>
          </form>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="shimmer w-8 h-8 rounded-full" />
          </div>
        ) : alerts.length === 0 ? (
          <div className="card text-center py-12">
            <Icon icon="streamline-plump:lightning-color" className="w-12 h-12 mx-auto mb-4" />
            <p className="text-white/60 text-sm">No breach alerts. Stay vigilant.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {alerts.map((a) => (
              <div key={a.id} className="card">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h3 className="text-white font-bold text-sm" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{a.title}</h3>
                      <span className={`pill text-xs ${severityColors[a.severity]}`}>{a.severity}</span>
                      <span className={`pill text-xs ${statusColors[a.status]}`}>{a.status}</span>
                    </div>
                    <p className="text-white/60 text-sm mb-1">{a.description}</p>
                    <p className="text-white/40 text-xs">Assets: {a.affectedAssets}</p>
                    {a.remediationSteps && (
                      <p className="text-white/40 text-xs mt-1">Remediation: {a.remediationSteps}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <select className="input text-xs py-1 px-2" value={a.status} onChange={(e) => handleStatusUpdate(a.id, e.target.value)}>
                      <option value="NEW">NEW</option>
                      <option value="ACKNOWLEDGED">ACKNOWLEDGED</option>
                      <option value="INVESTIGATING">INVESTIGATING</option>
                      <option value="REMEDIATED">REMEDIATED</option>
                      <option value="CLOSED">CLOSED</option>
                    </select>
                    <button onClick={() => handleDelete(a.id)} className="text-red-400/60 hover:text-red-400 transition-colors">
                      <Icon icon="streamline-plump:delete-1" className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}