import express from "express";
import { getSiteReport } from "../controllers/reportController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/site/:siteId", protect, getSiteReport);

export default router;