import Transaction from "./transaction.model.js";

// Create a new transaction
export const createTransaction = async (req, res) => {
  try {
    const { type, category, amount, date, note } = req.body;
    const transaction = await Transaction.create({
      userId: req.userId,
      type,
      category,
      amount: parseFloat(amount),
      date,
      note: note || "",
    });
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all transactions for the logged-in user
export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId }).sort({
      createdAt: -1,
    });
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a transaction
export const deleteTransaction = async (req, res) => {
  try {
    const tx = await Transaction.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!tx) return res.status(404).json({ message: "Transaction not found" });
    res.status(200).json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
