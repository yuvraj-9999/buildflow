import express from "express";
import { generateInvoice, downloadInvoicePdf } from "../controllers/invoiceController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:paymentId", protect, generateInvoice);

router.get("/:paymentId/pdf", protect, downloadInvoicePdf);

export default router;