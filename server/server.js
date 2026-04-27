import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectdb from "./config/db.js";
import authRoute from "./features/auth/auth.route.js";
import transactionRoute from "./features/transactions/transaction.route.js";

dotenv.config();

const app = express();

// Connect to Database
connectdb();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoute);
app.use("/api/transactions", transactionRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});