import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js"
import protect from "./middleware/authMiddleware.js";
import siteRoutes from "./routes/siteRoutes.js";
import workerRoutes from "./routes/workerRoutes.js"
import attendanceRoutes from "./routes/attendanceRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import inventoryRoutes from "./routes/inventoryRoutes.js"
import invoiceRoutes from "./routes/invoiceRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/sites", siteRoutes);

app.use("/api/workers", workerRoutes);

app.use("/api/attendance", attendanceRoutes);

app.use("/api/payments", paymentRoutes);

app.use("/api/inventory", inventoryRoutes);

app.use("/api/invoice", invoiceRoutes);

app.use("/api/reports", reportRoutes);

app.get("/",(req,res)=>{
    res.send("API Running...");
});

app.get("/api/test", protect, (req,res)=>{
    res.json({
        message: "Protected route working", user: req.user
    });
});

export default app;