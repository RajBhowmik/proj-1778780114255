import { Router } from "express";
import prisma from "../config/db.js";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

router.use(authenticateToken);

// GET /api/vault
router.get("/", async (req, res) => {
  try {
    const items = await prisma.vaultItem.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
    });
    res.json({ items });
  } catch (err) {
    console.error("List vault error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/vault/:id
router.get("/:id", async (req, res) => {
  try {
    const item = await prisma.vaultItem.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!item) {
      return res.status(404).json({ error: "Vault item not found" });
    }
    res.json({ item });
  } catch (err) {
    console.error("Get vault item error:", err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/vault
router.post("/", async (req, res) => {
  try {
    const { name, category, encryptedValue, notes } = req.body;

    if (!name || !category || !encryptedValue) {
      return res.status(400).json({ error: "Name, category, and encryptedValue are required" });
    }

    const item = await prisma.vaultItem.create({
      data: {
        userId: req.user.id,
        name,
        category,
        encryptedValue,
        notes: notes || null,
      },
    });
    res.status(201).json({ item });
  } catch (err) {
    console.error("Create vault item error:", err);
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/vault/:id
router.put("/:id", async (req, res) => {
  try {
    const existing = await prisma.vaultItem.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) {
      return res.status(404).json({ error: "Vault item not found" });
    }

    const { name, category, encryptedValue, notes, lastRotated } = req.body;

    const item = await prisma.vaultItem.update({
      where: { id: req.params.id, userId: req.user.id },
      data: {
        ...(name !== undefined && { name }),
        ...(category !== undefined && { category }),
        ...(encryptedValue !== undefined && { encryptedValue }),
        ...(notes !== undefined && { notes }),
        ...(lastRotated !== undefined && { lastRotated: new Date(lastRotated) }),
      },
    });
    res.json({ item });
  } catch (err) {
    console.error("Update vault item error:", err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/vault/:id
router.delete("/:id", async (req, res) => {
  try {
    const existing = await prisma.vaultItem.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) {
      return res.status(404).json({ error: "Vault item not found" });
    }

    await prisma.vaultItem.delete({ where: { id: req.params.id, userId: req.user.id } });
    res.json({ message: "Vault item deleted" });
  } catch (err) {
    console.error("Delete vault item error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;