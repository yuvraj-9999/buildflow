import Worker from "../models/Worker.js";
import Site from "../models/Site.js";

export const createWorker = async (req, res) => {
    try {
        const { name, phone, role, skill, wageType, wage, site } = req.body;

        if (!name || !role || !wageType || !wage || !site) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const siteExists = await Site.findById(site);

        if (!siteExists) {
            return res.status(404).json({ message: "Site not found" });
        }

        if (siteExists.createdBy.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "Not Authorized" });
        }

        const worker = await Worker.create({
            name,
            phone,
            role,
            skill,
            wageType,
            wage,
            site,
        });

        res.status(201).json({
            message: "Worker created successfully",
            worker
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getWorkers = async (req, res) => {
    try {
        const { siteId } = req.query;

        const userSites = await Site.find({ createdBy: req.user._id });

        const siteIds = userSites.map(site => site._id);


        let filter = {
            site: { $in: siteIds },
        };

        if (siteId) {

            if (!siteIds.some(id => id.toString() === siteId)) {
                return res.status(401).json({
                    message: "Not authorized for this site",
                });
            }
            filter.site = siteId;
        }

        const workers = await Worker.find(filter).populate("site", "name");

        res.json(workers);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const deleteWorker = async (req, res) => {
    try {
        const worker = await Worker.findById(req.params.id);

        if (!worker) {
            return res.status(404).json({ message: "Worker not found" });
        }

        const site = await Site.findById(worker.site);

        if (site.createdBy.toString() !== req.user._id.toString()) {
            res.status(401).json({ message: "Not authorized" });
        }
        await worker.deleteOne();

        res.json({ message: "Worker deleted sucessfully" });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const updateWorker = async (req, res) => {
    try {
        const { name, phone, role, skill, wageType, wage } = req.body;

        const worker = await Worker.findById(req.params.id);

        if (!worker) {
            return res.status(404).json({ message: "Worker not found" });
        }

        const site = await Site.findById(worker.site);

        if (site.createdBy.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "Not authorized" });
        }

        worker.name = name || worker.name;
        worker.phone = phone || worker.phone;
        worker.role = role || worker.role;
        worker.skill = skill || worker.skill;
        worker.wageType = wageType || worker.wageType;
        worker.wage = wage || worker.wage;

        const updatedWorker = await worker.save();

        res.json({
            message: "Worker updated successfully",
            updatedWorker
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};