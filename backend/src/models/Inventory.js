import mongoose, { mongo } from "mongoose";

const inventorySchema = new mongoose.Schema(
    {
        materialName: {
            type: String,
            required: true,
        },

        quantity: {
            type: Number,
            required: true,
            default: 0,
        },

        unit: {
            type: String,
            default: "units",
        },

        pricePerUnit: {
            type: Number,
            required: true,
        },

        totalCost: {
            type: Number,
            required: true,
        },

        site: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Site",
            required: true,
        },

        supplier: {
            type: String,
        },

        threshold: {
            type: Number,
            default: 10,
        },
    },

    { timestamps: true },
);

const Inventory = mongoose.model("Inventory", inventorySchema);

export default Inventory;