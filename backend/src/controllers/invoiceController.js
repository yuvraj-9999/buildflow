import mongoose from "mongoose";
import Payment from "../models/Payment.js";
import PDFDocument from "pdfkit";

// 🔥 BUILD INVOICE DATA (CLEAN STRUCTURE)
const buildInvoiceData = (payment) => {
  return {
    invoiceId: payment._id,
    date: new Date(),

    worker: {
      name: payment.worker.name,
      wageType: payment.worker.wageType,
      wage: payment.worker.wage,
    },

    site: {
      name: payment.site.name,
      location: payment.site.location,
    },

    period: {
      from: payment.fromDate,
      to: payment.toDate,
    },

    totalDays: payment.totalDays,
    totalAmount: payment.amount,

    status: payment.status,
    paidAt: payment.paidAt,
  };
};



// 🔥 GET INVOICE (JSON VIEW)
export const generateInvoice = async (req, res) => {
  try {
    const { paymentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(paymentId)) {
      return res.status(400).json({ message: "Invalid payment ID" });
    }

    const payment = await Payment.findById(paymentId)
      .populate("worker", "name wage wageType")
      .populate("site", "name location createdBy");

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    if (payment.site.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const invoice = buildInvoiceData(payment);

    res.json(invoice);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 🔥 DOWNLOAD PDF (FINAL CORRECT VERSION)
export const downloadInvoicePdf = async (req, res) => {
  try {
    const { paymentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(paymentId)) {
      return res.status(400).json({ message: "Invalid payment ID" });
    }

    const payment = await Payment.findById(paymentId)
      .populate("worker", "name wage wageType")
      .populate("site", "name location createdBy");

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    if (payment.site.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const invoice = buildInvoiceData(payment);

    const doc = new PDFDocument({ margin: 40 });

    // 🔥 HEADERS (VERY IMPORTANT)
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=invoice-${invoice.invoiceId}.pdf`
    );

    doc.pipe(res);

    // =========================
    // 🎨 DESIGN STARTS HERE
    // =========================

    // HEADER
    doc
      .fontSize(22)
      .text("BuildFlow Invoice", { align: "center" })
      .moveDown();

    doc.fontSize(12);
    doc.text(`Invoice ID: ${invoice.invoiceId}`);
    doc.text(`Date: ${invoice.date.toLocaleDateString()}`);
    doc.moveDown();

    // WORKER
    doc.fontSize(14).text("Worker Details", { underline: true });
    doc.fontSize(12);
    doc.text(`Name: ${invoice.worker.name}`);
    doc.text(`Wage Type: ${invoice.worker.wageType}`);
    doc.text(`Wage: ₹${invoice.worker.wage}`);
    doc.moveDown();

    // SITE
    doc.fontSize(14).text("Site Details", { underline: true });
    doc.fontSize(12);
    doc.text(`Name: ${invoice.site.name}`);
    doc.text(`Location: ${invoice.site.location}`);
    doc.moveDown();

    // PERIOD
    doc.fontSize(14).text("Payment Period", { underline: true });
    doc.fontSize(12);
    doc.text(`From: ${new Date(invoice.period.from).toDateString()}`);
    doc.text(`To: ${new Date(invoice.period.to).toDateString()}`);
    doc.moveDown();

    // SUMMARY
    doc.fontSize(14).text("Summary", { underline: true });
    doc.fontSize(12);
    doc.text(`Total Days: ${invoice.totalDays}`);
    doc.text(`Total Amount: ₹${invoice.totalAmount}`);
    doc.text(`Status: ${invoice.status}`);

    if (invoice.paidAt) {
      doc.text(`Paid At: ${new Date(invoice.paidAt).toDateString()}`);
    }

    doc.moveDown(2);

    doc.text("Authorized Signature", { align: "right" });

    // 🔥 VERY IMPORTANT
    doc.end();

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};