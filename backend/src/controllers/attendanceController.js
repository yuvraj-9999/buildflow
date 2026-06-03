import Attendance from "../models/Attendance.js";
import Worker from "../models/Worker.js";
import Site from "../models/Site.js";

export const markAttendance = async (req, res) => {
    try {
        const { workerId, siteId, date, status } = req.body;

        if (!workerId || !siteId || !date) {
            return res.status(400).json({
                message: "Please fill all the fields"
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

        if (worker.site.toString() !== siteId) {
            return res.status(400).json({
                message: "Worker does not belong to this site",
            });
        }

        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        const attendanceExists = await Attendance.findOne({
            worker: workerId,
            site: siteId,
            date: {
                $gte: startOfDay,
                $lte: endOfDay,
            },
        });

        if (attendanceExists) {
            return res.status(400).json({
                message: "Attendance already marked for this worker on this date",
            });
        }

        const attendance = await Attendance.create({
            worker: workerId,
            site: siteId,
            date,
            status,
        });

        res.status(201).json({
            message: "Attendance marked",
            attendance,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAttendance = async (req, res) => {
    try {
        const { workerId, siteId } = req.query;

        const userSites = await Site.find({ createdBy: req.user._id });
        const siteIds = userSites.map(site => site._id);

        let filter = {
            site: { $in: siteIds },
        };

        if (workerId) {
            filter.worker = workerId;
        }

        if (siteId) {
            filter.site = siteId;
        }

        const attendance = await Attendance.find(filter).populate("worker", "name").populate("site", "name");

        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getWorkingDays = async (req, res) => {
    try {
        const { workerId } = req.params;
        const { startDate, endDate } = req.query;

        const worker = await Worker.findById(workerId);

        if (!worker) {
            return res.status(404).json({ message: "Worker not found" });
        }

        const site = await Site.findById(worker.site);

        if (site.createdBy.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "Not authorized" });
        }

        let filter = {
            worker: workerId,
        };

        if (startDate && endDate) {
            const start = new Date(startDate);
            start.setHours(0, 0, 0, 0);

            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);

            filter.date = {
                $gte: start,
                $lte: end,
            };
        }

        const records = await Attendance.find(filter);

        const presentDays = records.filter(r => r.status === "present").length;
        const absentDays = records.filter(r => r.status === "absent").length;

        let totalAmount = 0;

        if (worker.wageType === "daily") {
            totalAmount = presentDays * worker.wage;
        } else {
            totalAmount = worker.wage; // monthly
        }

        res.json({
            workerId,
            workerName: worker.name,
            presentDays,
            absentDays,
            totalDays: records.length,
            totalAmount,
            wageType: worker.wageType,
            wage: worker.wage,
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};