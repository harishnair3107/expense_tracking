import express from "express";
import {
  createTransaction,
  getTransactions,
  deleteTransaction,
} from "./transaction.controller.js";
import authMiddleware from "../../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware); // All transaction routes require auth

router.post("/", createTransaction);
router.get("/", getTransactions);
router.delete("/:id", deleteTransaction);

export default router;
