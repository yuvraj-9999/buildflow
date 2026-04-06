import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createPayment,
  getPayments,
  markAsPaid,
} from "../controllers/paymentController.js";

const router = express.Router();

router.post("/", protect, createPayment);
router.get("/", protect, getPayments);
router.put("/:id/pay", protect, markAsPaid);

export default router;