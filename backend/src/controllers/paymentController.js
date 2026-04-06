import Payment from "../models/Payment.js";
import Worker from "../models/Worker.js";
import Site from "../models/Site.js";
import Attendance from "../models/Attendance.js";

// 🔥 CREATE PAYMENT (AUTO CALCULATION)
export const createPayment = async (req, res) => {
  try {
    const { workerId, siteId, fromDate, toDate } = req.body;

    if (!workerId || !siteId || !fromDate || !toDate) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const worker = await Worker.findById(workerId);
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }

    const site = await Site.findById(siteId);
    if (!site) {
      return res.status(404).json({ message: "Site not found" });
    }

    if (site.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // 🔥 DATE RANGE
    const start = new Date(fromDate);
    start.setHours(0, 0, 0, 0);

    const end = new Date(toDate);
    end.setHours(23, 59, 59, 999);

    // 🔥 GET ATTENDANCE
    const records = await Attendance.find({
      worker: workerId,
      site: siteId,
      date: {
        $gte: start,
        $lte: end,
      },
    });

    const presentDays = records.filter(r => r.status === "present").length;

    let amount = 0;

    if (worker.wageType === "daily") {
      amount = presentDays * worker.wage;
    } else {
      amount = worker.wage;
    }

    const payment = await Payment.create({
      worker: workerId,
      site: siteId,
      fromDate,
      toDate,
      totalDays: presentDays,
      amount,
      status: "pending",
    });

    res.status(201).json({
      message: "Payment created",
      payment,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 GET PAYMENTS
export const getPayments = async (req, res) => {
  try {
    const { siteId } = req.query;

    const userSites = await Site.find({ createdBy: req.user._id });
    const siteIds = userSites.map(s => s._id);

    let filter = { site: { $in: siteIds } };

    if (siteId) {
      filter.site = siteId;
    }

    const payments = await Payment.find(filter)
      .populate("worker", "name")
      .sort({ createdAt: -1 });

    res.json(payments);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 MARK PAID
export const markAsPaid = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    payment.status = "paid";
    payment.paidAt = new Date();

    await payment.save();

    res.json({
      message: "Payment marked as paid",
      payment,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};