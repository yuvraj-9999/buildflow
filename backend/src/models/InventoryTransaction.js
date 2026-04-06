import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
    {
        materialName: {
            type: String,
            required: true,
        },

        site: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Site",
            required: true,
        },
        
        type: {
            type: String,
            enum: ["in", "out"],
            required: true,
        },

        quantity: {
            type: Number,
            required: true,
        },

        totalCost: {
            type: Number,
            required: true,
        },

        date: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true },
);

export default mongoose.model("InventoryTransaction", transactionSchema);