import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import DashboardNav from "../components/DashboardNav";
import { getAccessPolicies, createAccessPolicy, updateAccessPolicy, deleteAccessPolicy } from "../services/api";

const accessLevelColors = {
  READ: "bg-blue-500/20 text-blue-400",
  WRITE: "bg-green-500/20 text-green-400",
  ADMIN: "bg-purple-500/20 text-purple-400",
  DENY: "bg-red-500/20 text-red-400",
};

export default function AccessPage() {
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", resourceType: "ENDPOINT", accessLevel: "READ", conditions: "" });

  const load = async () => {
    try {
      const data = await getAccessPolicies();
      setPolicies(data.policies);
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
      await createAccessPolicy(form);
      setForm({ name: "", description: "", resourceType: "ENDPOINT", accessLevel: "READ", conditions: "" });
      setShowForm(false);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleToggle = async (id, isActive) => {
    try {
      await updateAccessPolicy(id, { isActive: !isActive });
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this policy?")) return;
    try {
      await deleteAccessPolicy(id);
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
            ACCESS FORTRESS
          </h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm px-4 py-2">
            {showForm ? "CANCEL" : "+ NEW POLICY"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} className="card mb-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-white/70 text-xs font-medium mb-1 block">POLICY NAME</label>
                <input className="input w-full" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="text-white/70 text-xs font-medium mb-1 block">RESOURCE TYPE</label>
                <select className="input w-full" value={form.resourceType} onChange={(e) => setForm({ ...form, resourceType: e.target.value })}>
                  <option value="ENDPOINT">ENDPOINT</option>
                  <option value="CLOUD">CLOUD</option>
                  <option value="NETWORK">NETWORK</option>
                  <option value="APPLICATION">APPLICATION</option>
                  <option value="DATA">DATA</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">DESCRIPTION</label>
              <textarea className="input w-full h-16 resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-white/70 text-xs font-medium mb-1 block">ACCESS LEVEL</label>
                <select className="input w-full" value={form.accessLevel} onChange={(e) => setForm({ ...form, accessLevel: e.target.value })}>
                  <option value="READ">READ</option>
                  <option value="WRITE">WRITE</option>
                  <option value="ADMIN">ADMIN</option>
                  <option value="DENY">DENY</option>
                </select>
              </div>
              <div>
                <label className="text-white/70 text-xs font-medium mb-1 block">CONDITIONS (OPTIONAL)</label>
                <input className="input w-full" value={form.conditions} onChange={(e) => setForm({ ...form, conditions: e.target.value })} placeholder="e.g. IP range, time window" />
              </div>
            </div>
            <button type="submit" className="btn-primary text-sm px-6 py-2">CREATE POLICY</button>
          </form>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="shimmer w-8 h-8 rounded-full" />
          </div>
        ) : policies.length === 0 ? (
          <div className="card text-center py-12">
            <Icon icon="streamline-plump:castle-color" className="w-12 h-12 mx-auto mb-4" />
            <p className="text-white/60 text-sm">No policies yet. Build your fortress.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {policies.map((p) => (
              <div key={p.id} className="card">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-white font-bold text-sm" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{p.name}</h3>
                      <span className={`pill text-xs ${accessLevelColors[p.accessLevel]}`}>{p.accessLevel}</span>
                    </div>
                    <p className="text-white/60 text-sm mb-2">{p.description}</p>
                    <div className="flex items-center gap-3 text-xs text-white/40">
                      <span>Resource: {p.resourceType}</span>
                      {p.conditions && <span>Conditions: {p.conditions}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleToggle(p.id, p.isActive)}
                      className={`pill text-xs ${p.isActive ? "bg-green-500/20 text-green-400" : "bg-white/10 text-white/40"}`}
                    >
                      {p.isActive ? "ACTIVE" : "DISABLED"}
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="text-red-400/60 hover:text-red-400 transition-colors">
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