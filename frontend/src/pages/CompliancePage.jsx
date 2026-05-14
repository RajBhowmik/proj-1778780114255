import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import DashboardNav from "../components/DashboardNav";
import { getComplianceChecks, createComplianceCheck, updateComplianceCheck, deleteComplianceCheck } from "../services/api";

const statusColors = {
  COMPLIANT: "bg-green-500/20 text-green-400",
  NON_COMPLIANT: "bg-red-500/20 text-red-400",
  PARTIAL: "bg-yellow-500/20 text-yellow-400",
  NOT_ASSESSED: "bg-white/10 text-white/50",
};

const frameworkLabels = {
  SOC2: "SOC 2",
  GDPR: "GDPR",
  HIPAA: "HIPAA",
  PCI_DSS: "PCI DSS",
  ISO27001: "ISO 27001",
  NIST: "NIST",
};

export default function CompliancePage() {
  const [checks, setChecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ framework: "SOC2", controlName: "", description: "", status: "NOT_ASSESSED", evidence: "" });

  const load = async () => {
    try {
      const data = await getComplianceChecks();
      setChecks(data.checks);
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
      await createComplianceCheck(form);
      setForm({ framework: "SOC2", controlName: "", description: "", status: "NOT_ASSESSED", evidence: "" });
      setShowForm(false);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateComplianceCheck(id, { status, lastAssessed: new Date().toISOString() });
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this compliance check?")) return;
    try {
      await deleteComplianceCheck(id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const compliant = checks.filter((c) => c.status === "COMPLIANT").length;
  const score = checks.length > 0 ? Math.round((compliant / checks.length) * 100) : 0;

  const grouped = checks.reduce((acc, c) => {
    if (!acc[c.framework]) acc[c.framework] = [];
    acc[c.framework].push(c);
    return acc;
  }, {});

  return (
    <section className="aurora-bg noise relative overflow-hidden min-h-screen text-white">
      <DashboardNav />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-gradient text-3xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              COMPLIANCE GRID
            </h1>
            {checks.length > 0 && (
              <p className="text-white/50 text-sm mt-1">
                Overall score: <span className="count-up text-gradient font-bold tabular-nums">{score}%</span> ({compliant}/{checks.length} compliant)
              </p>
            )}
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm px-4 py-2">
            {showForm ? "CANCEL" : "+ ADD CHECK"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} className="card mb-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-white/70 text-xs font-medium mb-1 block">FRAMEWORK</label>
                <select className="input w-full" value={form.framework} onChange={(e) => setForm({ ...form, framework: e.target.value })}>
                  <option value="SOC2">SOC 2</option>
                  <option value="GDPR">GDPR</option>
                  <option value="HIPAA">HIPAA</option>
                  <option value="PCI_DSS">PCI DSS</option>
                  <option value="ISO27001">ISO 27001</option>
                  <option value="NIST">NIST</option>
                </select>
              </div>
              <div>
                <label className="text-white/70 text-xs font-medium mb-1 block">CONTROL NAME</label>
                <input className="input w-full" value={form.controlName} onChange={(e) => setForm({ ...form, controlName: e.target.value })} required />
              </div>
              <div>
                <label className="text-white/70 text-xs font-medium mb-1 block">STATUS</label>
                <select className="input w-full" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="NOT_ASSESSED">NOT ASSESSED</option>
                  <option value="COMPLIANT">COMPLIANT</option>
                  <option value="NON_COMPLIANT">NON COMPLIANT</option>
                  <option value="PARTIAL">PARTIAL</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">DESCRIPTION</label>
              <textarea className="input w-full h-16 resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            </div>
            <div>
              <label className="text-white/70 text-xs font-medium mb-1 block">EVIDENCE (OPTIONAL)</label>
              <input className="input w-full" value={form.evidence} onChange={(e) => setForm({ ...form, evidence: e.target.value })} />
            </div>
            <button type="submit" className="btn-primary text-sm px-6 py-2">ADD CHECK</button>
          </form>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="shimmer w-8 h-8 rounded-full" />
          </div>
        ) : checks.length === 0 ? (
          <div className="card text-center py-12">
            <Icon icon="streamline-plump:check-list-color" className="w-12 h-12 mx-auto mb-4" />
            <p className="text-white/60 text-sm">No compliance checks yet. Start tracking your frameworks.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(grouped).map(([framework, items]) => (
              <div key={framework}>
                <h2 className="text-white text-lg font-bold mb-3 flex items-center gap-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                  <Icon icon="streamline-plump:check-list-color" className="w-5 h-5" />
                  {frameworkLabels[framework] || framework}
                  <span className="text-white/40 text-xs font-normal">
                    ({items.filter((i) => i.status === "COMPLIANT").length}/{items.length})
                  </span>
                </h2>
                <div className="space-y-2">
                  {items.map((c) => (
                    <div key={c.id} className="card flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-white text-sm font-bold">{c.controlName}</h3>
                          <span className={`pill text-xs ${statusColors[c.status]}`}>{c.status.replace("_", " ")}</span>
                        </div>
                        <p className="text-white/50 text-xs">{c.description}</p>
                        {c.evidence && <p className="text-white/30 text-xs mt-1">Evidence: {c.evidence}</p>}
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <select className="input text-xs py-1 px-2" value={c.status} onChange={(e) => handleStatusUpdate(c.id, e.target.value)}>
                          <option value="NOT_ASSESSED">NOT ASSESSED</option>
                          <option value="COMPLIANT">COMPLIANT</option>
                          <option value="NON_COMPLIANT">NON COMPLIANT</option>
                          <option value="PARTIAL">PARTIAL</option>
                        </select>
                        <button onClick={() => handleDelete(c.id)} className="btn-secondary text-xs px-2 py-1">
                          <Icon icon="mdi:delete-outline" className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}