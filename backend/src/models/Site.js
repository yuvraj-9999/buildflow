import mongoose from "mongoose";

const siteSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        location: {
            type: String,
            required: true,
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },

        budget: {
            type: Number,
            required: true,
        },

        spent: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
);

const Site = mongoose.model("Site", siteSchema);

export default Site;