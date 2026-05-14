import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import DashboardNav from "../components/DashboardNav";
import { getThreats, getBreaches, getVaultItems, getComplianceChecks, getAccessPolicies, getSecurityInsights } from "../services/api";

export default function DashboardPage() {
  const [stats, setStats] = useState({ threats: 0, breaches: 0, vault: 0, compliance: 0, policies: 0 });
  const [insights, setInsights] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [t, b, v, c, a] = await Promise.all([
          getThreats().catch(() => ({ threats: [] })),
          getBreaches().catch(() => ({ alerts: [] })),
          getVaultItems().catch(() => ({ items: [] })),
          getComplianceChecks().catch(() => ({ checks: [] })),
          getAccessPolicies().catch(() => ({ policies: [] })),
        ]);

        const threatCount = t.threats.length;
        const breachCount = b.alerts.length;
        const complianceChecks = c.checks;
        const compliant = complianceChecks.filter((ch) => ch.status === "COMPLIANT").length;
        const complianceScore = complianceChecks.length > 0 ? Math.round((compliant / complianceChecks.length) * 100) : 0;

        setStats({
          threats: threatCount,
          breaches: breachCount,
          vault: v.items.length,
          compliance: complianceScore,
          policies: a.policies.length,
        });

        const insightsData = await getSecurityInsights({
          threatCount,
          breachCount,
          complianceScore,
          recentThreats: t.threats.slice(0, 5).map((th) => ({ title: th.title, severity: th.severity })),
        }).catch(() => ({ insights: "AI insights unavailable. Add ANTHROPIC_API_KEY to enable." }));

        setInsights(insightsData.insights);
      } catch (err) {
        console.error("Dashboard load error:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const cards = [
    { label: "ACTIVE THREATS", value: stats.threats, icon: "streamline-plump:radar-color", color: "text-red-400", link: "/dashboard/threats" },
    { label: "BREACH ALERTS", value: stats.breaches, icon: "streamline-plump:lightning-color", color: "text-orange-400", link: "/dashboard/breaches" },
    { label: "VAULT ITEMS", value: stats.vault, icon: "streamline-plump:lock-color", color: "text-blue-400", link: "/dashboard/vault" },
    { label: "COMPLIANCE", value: `${stats.compliance}%`, icon: "streamline-plump:check-list-color", color: "text-green-400", link: "/dashboard/compliance" },
    { label: "ACCESS POLICIES", value: stats.policies, icon: "streamline-plump:castle-color", color: "text-purple-400", link: "/dashboard/access" },
  ];

  return (
    <section className="aurora-bg noise relative overflow-hidden min-h-screen text-white">
      <DashboardNav />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-gradient text-3xl font-bold mb-8" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
          COMMAND CENTER
        </h1>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="shimmer w-8 h-8 rounded-full" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
              {cards.map((c) => (
                <Link key={c.label} to={c.link} className="card hover:scale-[1.02] transition-transform">
                  <Icon icon={c.icon} className="w-8 h-8 mb-2" />
                  <p className={`count-up text-gradient text-3xl font-bold tabular-nums ${c.color}`} style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                    {c.value}
                  </p>
                  <p className="text-white/50 text-xs mt-1 tracking-wider">{c.label}</p>
                </Link>
              ))}
            </div>

            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <Icon icon="streamline-plump:robot-color" className="w-6 h-6" />
                <h2 className="text-white text-lg font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                  AI SECURITY INSIGHTS
                </h2>
              </div>
              <div className="text-white/70 text-sm leading-relaxed whitespace-pre-wrap" style={{ fontFamily: "Inter, sans-serif" }}>
                {insights || "No insights yet. Add data to your modules to generate AI analysis."}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}