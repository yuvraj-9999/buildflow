import mongoose from "mongoose";

const workerSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        
        phone: {
            type: String,
        },

        role: {
            type: String,
            required: true,
        },

        skill: {
            type: String, //mason, electrician, helper, etc.
        },

        wageType: {
            type: String,
            enum: ["daily", "monthly"],
            required: true,
        },

        wage: {
            type: Number,
            required: true,
        },

        site: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Site",
            required: true,
        },

    },

    { timestamps: true },
);

const Worker = mongoose.model("Worker", workerSchema);

export default Worker;