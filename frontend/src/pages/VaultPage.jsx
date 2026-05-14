import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import DashboardNav from "../components/DashboardNav";
import { getVaultItems, createVaultItem, deleteVaultItem } from "../services/api";

const categoryIcons = {
  CREDENTIAL: "streamline-plump:key-color",
  API_KEY: "streamline-plump:code-color",
  CERTIFICATE: "streamline-plump:certificate-color",
  SECRET: "streamline-plump:lock-color",
  OTHER: "streamline-plump:folder-color",
};

export default function VaultPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [revealed, setRevealed] = useState({});
  const [form, setForm] = useState({ name: "", category: "CREDENTIAL", encryptedValue: "", notes: "" });

  const load = async () => {
    try {
      const data = await getVaultItems();
      setItems(data.items);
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
      await createVaultItem(form);
      setForm({ name: "", category: "CREDENTIAL", encryptedValue: "", notes: "" });
      setShowForm(false);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this vault item?")) return;
    try {
      await deleteVaultItem(id);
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
            ENCRYPTED VAULT
          </h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm px-4 py-2">
            {showForm ? "CANCEL" : "+ ADD SECRET"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} className="card mb-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-white/70 text-xs font-medium mb-1 block">NAME</label>
                <input className="input w-full" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="text-white/70 text-xs font-medium mb-1 block">CATEGORY</label>
                <select className="input w-full" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  <option value="CREDENTIAL">CREDENTIAL</option>
                  <option value="API_KEY">API KEY</option>
                  <option value="CERTIFICATE">CERTIFICATE</option>
                  <option value="SECRET">SECRET</option>
                  <option value="OTHER">OTHER</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">VALUE</label>
              <textarea className="input w-full h-20 resize-none font-mono text-sm" value={form.encryptedValue} onChange={(e) => setForm({ ...form, encryptedValue: e.target.value })} required />
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">NOTES (OPTIONAL)</label>
              <input className="input w-full" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </div>
            <button type="submit" className="btn-primary text-sm px-6 py-2">STORE IN VAULT</button>
          </form>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="shimmer w-8 h-8 rounded-full" />
          </div>
        ) : items.length === 0 ? (
          <div className="card text-center py-12">
            <Icon icon="streamline-plump:lock-color" className="w-12 h-12 mx-auto mb-4" />
            <p className="text-white/60 text-sm">Vault is empty. Add your first secret.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item) => (
              <div key={item.id} className="card">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Icon icon={categoryIcons[item.category] || "streamline-plump:folder-color"} className="w-8 h-8" />
                    <div>
                      <h3 className="text-white font-bold text-sm" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{item.name}</h3>
                      <span className="pill text-xs mt-1">{item.category}</span>
                    </div>
                  </div>
                  <button onClick={() => handleDelete(item.id)} className="text-red-400/60 hover:text-red-400 transition-colors">
                    <Icon icon="streamline-plump:delete-1" className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-3">
                  <div className="flex items-center gap-2">
                    <code className="text-white/60 text-xs font-mono bg-white/5 px-2 py-1 rounded flex-1 overflow-hidden">
                      {revealed[item.id] ? item.encryptedValue : "••••••••••••••••"}
                    </code>
                    <button
                      onClick={() => setRevealed({ ...revealed, [item.id]: !revealed[item.id] })}
                      className="btn-secondary text-white/40 hover:text-white transition-colors"
                    >
                      <Icon icon={revealed[item.id] ? "streamline-plump:visible" : "streamline-plump:invisible"} className="w-4 h-4" />
                    </button>
                  </div>
                  {item.notes && <p className="text-white/40 text-xs mt-2">{item.notes}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}