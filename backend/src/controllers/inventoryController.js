import Inventory from "../models/Inventory.js";
import InventoryTransaction from "../models/InventoryTransaction.js";
import Site from "../models/Site.js";

// 🔥 ADD MATERIAL
export const addMaterial = async (req, res) => {
  try {
    let {
      materialName,
      quantity,
      unit,
      pricePerUnit,
      siteId,
      supplier,
    } = req.body;

    // ✅ Convert to numbers (FIX)
    const qty = Number(quantity);
    const price = Number(pricePerUnit);

    if (!materialName || !qty || !unit || !price || !siteId) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const site = await Site.findById(siteId);

    if (!site) {
      return res.status(404).json({ message: "Site not found" });
    }

    if (site.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const totalCost = qty * price;

    let material = await Inventory.findOne({
      materialName,
      site: siteId,
    });

    if (material) {
      material.quantity += qty;
      material.totalCost += totalCost;
      material.pricePerUnit = price;

      await material.save();
    } else {
      material = await Inventory.create({
        materialName,
        quantity: qty,
        unit,
        pricePerUnit: price,
        totalCost,
        site: siteId,
        supplier,
      });
    }

    await InventoryTransaction.create({
      materialName,
      site: siteId,
      type: "in",
      quantity: qty,
      pricePerUnit: price,
      totalCost,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Material added successfully",
      material,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 USE MATERIAL
export const useMaterial = async (req, res) => {
  try {
    const { materialName, quantity, siteId } = req.body;

    const qty = Number(quantity);

    if (!materialName || !qty || !siteId) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const material = await Inventory.findOne({
      materialName,
      site: siteId,
    });

    if (!material) {
      return res.status(404).json({
        message: "Material not found",
      });
    }

    const site = await Site.findById(siteId);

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

    if (material.quantity < qty) {
      return res.status(400).json({
        message: "Not enough stock",
      });
    }

    const totalCost = qty * material.pricePerUnit;

    material.quantity -= qty;
    material.totalCost -= totalCost;

    await material.save();

    await InventoryTransaction.create({
      materialName,
      site: siteId,
      type: "out",
      quantity: qty,
      pricePerUnit: material.pricePerUnit,
      totalCost,
      createdBy: req.user._id,
    });

    // 🔥 Update site spending
    site.spent += totalCost;
    await site.save();

    res.json({
      message: "Material used successfully",
      material,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 GET INVENTORY
export const getInventory = async (req, res) => {
  try {
    const { siteId } = req.query;

    const userSites = await Site.find({ createdBy: req.user._id });
    const siteIds = userSites.map((site) => site._id);

    let filter = {
      site: { $in: siteIds },
    };

    // 🔥 FILTER BY SELECTED SITE
    if (siteId) {
      filter.site = siteId;
    }

    const materials = await Inventory.find(filter);

    res.json(materials);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 GET LOW STOCK (FIXED + ADDED BACK)
export const getLowStock = async (req, res) => {
  try {
    const threshold = 10; // you can change this

    const userSites = await Site.find({ createdBy: req.user._id });
    const siteIds = userSites.map((site) => site._id);

    const lowStock = await Inventory.find({
      site: { $in: siteIds },
      quantity: { $lte: threshold },
    });

    res.json(lowStock);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};