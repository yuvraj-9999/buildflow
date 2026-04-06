import mongoose from "mongoose";
import InventoryTransaction from "../models/InventoryTransaction.js";
import Site from "../models/Site.js";

export const getSiteReport = async (req, res) => {
  try {
    const { siteId } = req.params;

    const site = await Site.findById(siteId);

    if (!site) {
      return res.status(404).json({ message: "Site not found" });
    }

    if (site.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // 🔹 Total Purchased (IN)
    const totalIn = await InventoryTransaction.aggregate([
      {
        $match: {
          site: new mongoose.Types.ObjectId(siteId),
          type: "in",
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$totalCost" },
        },
      },
    ]);

    // 🔹 Total Used (OUT)
    const totalOut = await InventoryTransaction.aggregate([
      {
        $match: {
          site: new mongoose.Types.ObjectId(siteId),
          type: "out",
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$totalCost" },
        },
      },
    ]);

    res.json({
      siteName: site.name,
      totalPurchased: totalIn[0]?.total || 0,
      totalUsed: totalOut[0]?.total || 0,
      currentSpent: site.spent,
      budget: site.budget,
      remaining: site.budget - site.spent,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};