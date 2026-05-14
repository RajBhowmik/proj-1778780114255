import { Router } from "express";
import prisma from "../config/db.js";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

router.use(authenticateToken);

// GET /api/access-policies
router.get("/", async (req, res) => {
  try {
    const policies = await prisma.accessPolicy.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
    });
    res.json({ policies });
  } catch (err) {
    console.error("List policies error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/access-policies/:id
router.get("/:id", async (req, res) => {
  try {
    const policy = await prisma.accessPolicy.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!policy) {
      return res.status(404).json({ error: "Access policy not found" });
    }
    res.json({ policy });
  } catch (err) {
    console.error("Get policy error:", err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/access-policies
router.post("/", async (req, res) => {
  try {
    const { name, description, resourceType, accessLevel, conditions } = req.body;

    if (!name || !description || !resourceType || !accessLevel) {
      return res.status(400).json({ error: "Name, description, resourceType, and accessLevel are required" });
    }

    const policy = await prisma.accessPolicy.create({
      data: {
        userId: req.user.id,
        name,
        description,
        resourceType,
        accessLevel,
        conditions: conditions || null,
      },
    });
    res.status(201).json({ policy });
  } catch (err) {
    console.error("Create policy error:", err);
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/access-policies/:id
router.put("/:id", async (req, res) => {
  try {
    const existing = await prisma.accessPolicy.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) {
      return res.status(404).json({ error: "Access policy not found" });
    }

    const { name, description, resourceType, accessLevel, isActive, conditions } = req.body;

    const policy = await prisma.accessPolicy.update({
      where: { id: req.params.id, userId: req.user.id },
      data: {
        ...(name !== undefined && { name }),
        ...(description !== undefined && { description }),
        ...(resourceType !== undefined && { resourceType }),
        ...(accessLevel !== undefined && { accessLevel }),
        ...(isActive !== undefined && { isActive }),
        ...(conditions !== undefined && { conditions }),
      },
    });
    res.json({ policy });
  } catch (err) {
    console.error("Update policy error:", err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/access-policies/:id
router.delete("/:id", async (req, res) => {
  try {
    const existing = await prisma.accessPolicy.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) {
      return res.status(404).json({ error: "Access policy not found" });
    }

    await prisma.accessPolicy.delete({ where: { id: req.params.id, userId: req.user.id } });
    res.json({ message: "Access policy deleted" });
  } catch (err) {
    console.error("Delete policy error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;