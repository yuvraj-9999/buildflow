import express from "express";
import { createSite, deleteSite, getSites, updateSite, getSiteSummary } from "../controllers/siteController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getSites);
router.post("/", protect, createSite);
router.delete("/:id", protect, deleteSite);
router.put("/:id", protect, updateSite);
router.get("/:id/summary", protect, getSiteSummary);

export default router;