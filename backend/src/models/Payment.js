import mongoose, { mongo } from "mongoose";

const paymentSchema = new mongoose.Schema(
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

        amount: {
            type: Number,
            required: true,
        },

        totalDays: {
            type: Number,
            required: true,
        },

        fromDate: {
            type: Date,
            required: true,
        },
        
        toDate: {
            type: Date,
            required: true,
        },

        status: {
            type: String,
            enum: ["pending", "paid"],
            default: "pending",
        },

        paidAt: {
            type: Date,
        },
    },
    { timestamps: true },
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;