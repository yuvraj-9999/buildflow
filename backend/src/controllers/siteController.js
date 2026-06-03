import Site from "../models/Site.js";
import Worker from "../models/Worker.js";
import Inventory from "../models/Inventory.js";
import Payment from "../models/Payment.js";

export const createSite = async (req, res) => {
    try {
        const { name, location, budget } = req.body;

        if(!name || !location || !budget){
            return res.status(400).json({
                message: "Please fill all the fields"
            });
        }

        const site = await Site.create({
            name,
            location,
            budget,
            createdBy: req.user._id,
        });

        res.status(201).json({
            message: "Site created successfully",
            site
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getSites = async (req, res) => {
    try {
        const sites = await Site.find({ createdBy: req.user._id });

        if(sites.length === 0){
            return res.status(404).json({ message: "No sites found"});
        }
        
        res.json(sites);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const deleteSite = async (req, res) => {
    try {
        const site = await Site.findById(req.params.id);

        if(!site){
            return res.status(404).json({ message: "Site not found" });
        }

        if(site.createdBy.toString() !== req.user._id.toString()){
            return res.status(401).json({ message: "Not authorized" });
        }

        await site.deleteOne();

        res.json({ message: "Site deleted successfully" });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const updateSite = async (req, res) => {
    try {
        const { name, location } = req.body;

        const site = await Site.findById(req.params.id);

        if(!site){
            return res.status(404).json({ message: "Site not found" });
        }

        if(site.createdBy.toString() !== req.user._id.toString()){
            return res.status(401).json({ message: "not authorized" });
        }

        site.name = name || site.name;
        site.location = location || site.location;

        const updatedSite = await site.save();

        res.json({
            message: "Site Update",
            updatedSite
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getSiteSummary = async (req, res) => {
  try {
    const site = await Site.findById(req.params.id);

    if (!site) {
      return res.status(404).json({
        message: "Site not found",
      });
    }

    if (site.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    // Get counts for workers, materials, and pending payments
    const workersCount = await Worker.countDocuments({ site: req.params.id });
    const materialsCount = await Inventory.countDocuments({ site: req.params.id });
    const pendingPaymentsCount = await Payment.countDocuments({ site: req.params.id, status: "pending" });

    const remaining = site.budget - site.spent;

    const percentUsed =
      site.budget > 0 ? (site.spent / site.budget) * 100 : 0;

    res.json({
      budget: site.budget,
      spent: site.spent,
      remaining,
      percentUsed: Number(percentUsed.toFixed(2)),
      workers: workersCount,
      materials: materialsCount,
      pendingPayments: pendingPaymentsCount,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};