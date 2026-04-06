import express from "express"
import { getAttendance, getWorkingDays, markAttendance } from "../controllers/attendanceController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, markAttendance);
router.get("/", protect, getAttendance);
router.get("/working-days/:workerId", protect, getWorkingDays);

export default router;