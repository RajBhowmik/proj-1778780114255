import { Router } from "express";
import prisma from "../config/db.js";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

router.use(authenticateToken);

// GET /api/compliance
router.get("/", async (req, res) => {
  try {
    const checks = await prisma.complianceCheck.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
    });
    res.json({ checks });
  } catch (err) {
    console.error("List compliance error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/compliance/:id
router.get("/:id", async (req, res) => {
  try {
    const check = await prisma.complianceCheck.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!check) {
      return res.status(404).json({ error: "Compliance check not found" });
    }
    res.json({ check });
  } catch (err) {
    console.error("Get compliance error:", err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/compliance
router.post("/", async (req, res) => {
  try {
    const { framework, controlName, description, status, evidence, nextReview } = req.body;

    if (!framework || !controlName || !description) {
      return res.status(400).json({ error: "Framework, controlName, and description are required" });
    }

    const check = await prisma.complianceCheck.create({
      data: {
        userId: req.user.id,
        framework,
        controlName,
        description,
        status: status || "NOT_ASSESSED",
        evidence: evidence || null,
        nextReview: nextReview ? new Date(nextReview) : null,
      },
    });
    res.status(201).json({ check });
  } catch (err) {
    console.error("Create compliance error:", err);
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/compliance/:id
router.put("/:id", async (req, res) => {
  try {
    const existing = await prisma.complianceCheck.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) {
      return res.status(404).json({ error: "Compliance check not found" });
    }

    const { framework, controlName, description, status, evidence, lastAssessed, nextReview } = req.body;

    const check = await prisma.complianceCheck.update({
      where: { id: req.params.id, userId: req.user.id },
      data: {
        ...(framework !== undefined && { framework }),
        ...(controlName !== undefined && { controlName }),
        ...(description !== undefined && { description }),
        ...(status !== undefined && { status }),
        ...(evidence !== undefined && { evidence }),
        ...(lastAssessed !== undefined && { lastAssessed: new Date(lastAssessed) }),
        ...(nextReview !== undefined && { nextReview: new Date(nextReview) }),
      },
    });
    res.json({ check });
  } catch (err) {
    console.error("Update compliance error:", err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/compliance/:id
router.delete("/:id", async (req, res) => {
  try {
    const existing = await prisma.complianceCheck.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) {
      return res.status(404).json({ error: "Compliance check not found" });
    }

    await prisma.complianceCheck.delete({ where: { id: req.params.id, userId: req.user.id } });
    res.json({ message: "Compliance check deleted" });
  } catch (err) {
    console.error("Delete compliance error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;