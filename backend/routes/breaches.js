import { Router } from "express";
import prisma from "../config/db.js";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

router.use(authenticateToken);

// GET /api/breaches
router.get("/", async (req, res) => {
  try {
    const alerts = await prisma.breachAlert.findMany({
      where: { userId: req.user.id },
      orderBy: { detectedAt: "desc" },
    });
    res.json({ alerts });
  } catch (err) {
    console.error("List breaches error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/breaches/:id
router.get("/:id", async (req, res) => {
  try {
    const alert = await prisma.breachAlert.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!alert) {
      return res.status(404).json({ error: "Breach alert not found" });
    }
    res.json({ alert });
  } catch (err) {
    console.error("Get breach error:", err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/breaches
router.post("/", async (req, res) => {
  try {
    const { title, description, severity, affectedAssets, remediationSteps } = req.body;

    if (!title || !description || !severity || !affectedAssets) {
      return res.status(400).json({ error: "Title, description, severity, and affectedAssets are required" });
    }

    const alert = await prisma.breachAlert.create({
      data: {
        userId: req.user.id,
        title,
        description,
        severity,
        affectedAssets,
        remediationSteps: remediationSteps || null,
      },
    });
    res.status(201).json({ alert });
  } catch (err) {
    console.error("Create breach error:", err);
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/breaches/:id
router.put("/:id", async (req, res) => {
  try {
    const existing = await prisma.breachAlert.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) {
      return res.status(404).json({ error: "Breach alert not found" });
    }

    const { title, description, severity, status, affectedAssets, remediationSteps, acknowledgedAt, resolvedAt } = req.body;

    const alert = await prisma.breachAlert.update({
      where: { id: req.params.id, userId: req.user.id },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(severity !== undefined && { severity }),
        ...(status !== undefined && { status }),
        ...(affectedAssets !== undefined && { affectedAssets }),
        ...(remediationSteps !== undefined && { remediationSteps }),
        ...(acknowledgedAt !== undefined && { acknowledgedAt: new Date(acknowledgedAt) }),
        ...(resolvedAt !== undefined && { resolvedAt: new Date(resolvedAt) }),
      },
    });
    res.json({ alert });
  } catch (err) {
    console.error("Update breach error:", err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/breaches/:id
router.delete("/:id", async (req, res) => {
  try {
    const existing = await prisma.breachAlert.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) {
      return res.status(404).json({ error: "Breach alert not found" });
    }

    await prisma.breachAlert.delete({ where: { id: req.params.id, userId: req.user.id } });
    res.json({ message: "Breach alert deleted" });
  } catch (err) {
    console.error("Delete breach error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;