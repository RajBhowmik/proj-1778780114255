import { Router } from "express";
import prisma from "../config/db.js";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

router.use(authenticateToken);

// GET /api/threats
router.get("/", async (req, res) => {
  try {
    const threats = await prisma.threat.findMany({
      where: { userId: req.user.id },
      orderBy: { detectedAt: "desc" },
    });
    res.json({ threats });
  } catch (err) {
    console.error("List threats error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/threats/:id
router.get("/:id", async (req, res) => {
  try {
    const threat = await prisma.threat.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!threat) {
      return res.status(404).json({ error: "Threat not found" });
    }
    res.json({ threat });
  } catch (err) {
    console.error("Get threat error:", err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/threats
router.post("/", async (req, res) => {
  try {
    const { title, description, severity, source } = req.body;

    if (!title || !description || !severity || !source) {
      return res.status(400).json({ error: "Title, description, severity, and source are required" });
    }

    const threat = await prisma.threat.create({
      data: {
        userId: req.user.id,
        title,
        description,
        severity,
        source,
      },
    });
    res.status(201).json({ threat });
  } catch (err) {
    console.error("Create threat error:", err);
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/threats/:id
router.put("/:id", async (req, res) => {
  try {
    const existing = await prisma.threat.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) {
      return res.status(404).json({ error: "Threat not found" });
    }

    const { title, description, severity, status, source, aiAnalysis, resolvedAt } = req.body;

    const threat = await prisma.threat.update({
      where: { id: req.params.id, userId: req.user.id },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(severity !== undefined && { severity }),
        ...(status !== undefined && { status }),
        ...(source !== undefined && { source }),
        ...(aiAnalysis !== undefined && { aiAnalysis }),
        ...(resolvedAt !== undefined && { resolvedAt: new Date(resolvedAt) }),
      },
    });
    res.json({ threat });
  } catch (err) {
    console.error("Update threat error:", err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/threats/:id
router.delete("/:id", async (req, res) => {
  try {
    const existing = await prisma.threat.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) {
      return res.status(404).json({ error: "Threat not found" });
    }

    await prisma.threat.delete({ where: { id: req.params.id, userId: req.user.id } });
    res.json({ message: "Threat deleted" });
  } catch (err) {
    console.error("Delete threat error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;