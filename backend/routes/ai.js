import { Router } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

router.use(authenticateToken);

const getClient = () => {
  if (!process.env.ANTHROPIC_API_KEY) {
    return null;
  }
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
};

// POST /api/ai/analyze-threat
router.post("/analyze-threat", async (req, res) => {
  try {
    const { title, description, severity, source } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: "Title and description are required" });
    }

    const client = getClient();
    if (!client) {
      return res.json({
        analysis: `## Threat Analysis: ${title}\n\n**Severity:** ${severity || "UNKNOWN"}\n**Source:** ${source || "Unknown"}\n\n### Assessment\nThis threat has been flagged for review. The AI analysis service is not configured — add your ANTHROPIC_API_KEY to enable deep threat intelligence.\n\n### Recommended Actions\n1. Isolate affected systems immediately\n2. Review access logs for the past 72 hours\n3. Enable enhanced monitoring on related endpoints\n4. Notify your incident response contact`,
      });
    }

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `You are a cybersecurity threat analyst. Analyze this threat and provide actionable intelligence.\n\nThreat Title: ${title}\nDescription: ${description}\nSeverity: ${severity || "Unknown"}\nSource: ${source || "Unknown"}\n\nProvide:\n1. Threat classification and risk score (1-10)\n2. Attack vector analysis\n3. Potential impact assessment\n4. Immediate remediation steps\n5. Long-term prevention recommendations\n\nFormat your response in markdown.`,
        },
      ],
    });

    const analysis = message.content[0].text;
    res.json({ analysis });
  } catch (err) {
    console.error("AI analyze-threat error:", err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/ai/security-insights
router.post("/security-insights", async (req, res) => {
  try {
    const { threatCount, breachCount, complianceScore, recentThreats } = req.body;

    const client = getClient();
    if (!client) {
      return res.json({
        insights: `## Security Posture Overview\n\n**Active Threats:** ${threatCount || 0}\n**Breach Alerts:** ${breachCount || 0}\n**Compliance Score:** ${complianceScore || "N/A"}%\n\n### Key Findings\nAI insights require ANTHROPIC_API_KEY configuration. Based on your current metrics:\n\n1. ${threatCount > 5 ? "⚠️ High threat volume detected — prioritize critical items" : "✅ Threat levels within acceptable range"}\n2. ${breachCount > 0 ? "🔴 Active breaches require immediate attention" : "✅ No active breaches"}\n3. ${(complianceScore || 0) < 80 ? "⚠️ Compliance score below target — review gaps" : "✅ Compliance posture is strong"}\n\n### Recommendations\n- Review and update access policies weekly\n- Rotate vault credentials on a 90-day cycle\n- Schedule quarterly compliance audits`,
      });
    }

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `You are a cybersecurity advisor for an SMB. Provide security insights based on these metrics:\n\nActive Threats: ${threatCount || 0}\nBreach Alerts: ${breachCount || 0}\nCompliance Score: ${complianceScore || "Not assessed"}%\nRecent Threats: ${JSON.stringify(recentThreats || [])}\n\nProvide:\n1. Overall security posture assessment\n2. Top 3 priority actions\n3. Risk trend analysis\n4. Compliance gaps to address\n5. Quick wins for improvement\n\nFormat in markdown. Be specific and actionable.`,
        },
      ],
    });

    const insights = message.content[0].text;
    res.json({ insights });
  } catch (err) {
    console.error("AI security-insights error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;