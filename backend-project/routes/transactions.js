import { Router } from "express";
import StockTransaction from "../models/StockTransaction.js";
import Product from "../models/Product.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const transaction = new StockTransaction(req.body);
    const saved = await transaction.save();

    const product = await Product.findById(req.body.product);
    if (product) {
      const delta =
        req.body.transactionType === "IN"
          ? req.body.quantityMoved
          : -req.body.quantityMoved;
      product.quantityInStock += delta;
      if (product.quantityInStock < 0) product.quantityInStock = 0;
      await product.save();
    }

    const populated = await StockTransaction.findById(saved._id)
      .populate("product")
      .populate("warehouse");
    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const transactions = await StockTransaction.find()
      .populate("product")
      .populate("warehouse")
      .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const transaction = await StockTransaction.findById(req.params.id)
      .populate("product")
      .populate("warehouse");
    if (!transaction)
      return res.status(404).json({ message: "Transaction not found" });
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const old = await StockTransaction.findById(req.params.id);
    if (!old)
      return res.status(404).json({ message: "Transaction not found" });

    const oldDelta =
      old.transactionType === "IN"
        ? old.quantityMoved
        : -old.quantityMoved;

    const updated = await StockTransaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate("product")
      .populate("warehouse");

    const product = await Product.findById(updated.product._id || updated.product);
    if (product) {
      const newDelta =
        updated.transactionType === "IN"
          ? updated.quantityMoved
          : -updated.quantityMoved;
      product.quantityInStock += newDelta - oldDelta;
      if (product.quantityInStock < 0) product.quantityInStock = 0;
      await product.save();
    }

    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const transaction = await StockTransaction.findById(req.params.id);
    if (!transaction)
      return res.status(404).json({ message: "Transaction not found" });

    const delta =
      transaction.transactionType === "IN"
        ? transaction.quantityMoved
        : -transaction.quantityMoved;

    await StockTransaction.findByIdAndDelete(req.params.id);

    const product = await Product.findById(transaction.product);
    if (product) {
      product.quantityInStock -= delta;
      if (product.quantityInStock < 0) product.quantityInStock = 0;
      await product.save();
    }

    res.json({ message: "Transaction deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
