import express from "express";
import { getInventory, addMaterial, useMaterial, getLowStock } from "../controllers/inventoryController.js";
import protect from "../middleware/authMiddleware.js"

const router = express.Router();

router.post("/add", protect, addMaterial);
router.get("/", protect, getInventory);
router.post("/use", protect, useMaterial);
router.get("/low-stock", protect, getLowStock);

export default router;