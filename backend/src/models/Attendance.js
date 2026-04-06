import mongoose, { Types } from "mongoose";

const attendanceSchema = new mongoose.Schema(
    {
        worker: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Worker",
            required: true,
        },

        site: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Site",
            required: true,
        },

        date: {
            type: Date,
            required: true,
        },

        status: {
            type: String,
            enum: ["present", "absent"],
            default: "present",
        },
    },
    { timestamps: true },
);

const Attendance = mongoose.model("Attendance", attendanceSchema);

export default Attendance;