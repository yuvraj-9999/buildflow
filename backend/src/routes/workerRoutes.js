import express from "express"
import { createWorker, deleteWorker, getWorkers, updateWorker } from "../controllers/workerController.js";
import protect from "../middleware/authMiddleware.js"

const router = express.Router();

router.post("/", protect, createWorker);
router.get("/", protect, getWorkers)
router.delete("/:id", protect, deleteWorker);
router.put("/:id", protect, updateWorker);

export default router;