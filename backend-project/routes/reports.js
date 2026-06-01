import { Router } from "express";
import StockTransaction from "../models/StockTransaction.js";
import Product from "../models/Product.js";

const router = Router();

function getDateRange(period) {
  const now = new Date();
  let start;

  if (period === "daily") {
    start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  } else if (period === "weekly") {
    const dayOfWeek = now.getDay();
    const diff = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - diff);
  } else if (period === "monthly") {
    start = new Date(now.getFullYear(), now.getMonth(), 1);
  } else {
    return null;
  }

  return { start, end: now };
}

router.get("/:period", async (req, res) => {
  try {
    const { period } = req.params;

    if (!["daily", "weekly", "monthly"].includes(period)) {
      return res.status(400).json({ message: "Invalid period. Use daily, weekly, or monthly." });
    }

    const range = getDateRange(period);
    if (!range) {
      return res.status(400).json({ message: "Invalid period" });
    }

    const matchStage = {
      $match: {
        transactionDate: { $gte: range.start, $lte: range.end },
      },
    };

    const transactions = await StockTransaction.aggregate([
      matchStage,
      {
        $group: {
          _id: { product: "$product", type: "$transactionType" },
          totalQuantity: { $sum: "$quantityMoved" },
        },
      },
    ]);

    const productIds = [...new Set(transactions.map((t) => t._id.product))];
    const products = await Product.find({ _id: { $in: productIds } });
    const productMap = {};
    for (const p of products) {
      productMap[p._id.toString()] = p;
    }

    const stockIn = [];
    const stockOut = [];

    for (const t of transactions) {
      const p = productMap[t._id.product.toString()];
      if (!p) continue;
      const entry = {
        product: p.productName,
        productCode: p.productCode,
        quantity: t.totalQuantity,
      };
      if (t._id.type === "IN") stockIn.push(entry);
      else stockOut.push(entry);
    }

    const allProducts = await Product.find();
    const availableStock = allProducts.map((p) => ({
      product: p.productName,
      productCode: p.productCode,
      quantityInStock: p.quantityInStock,
    }));

    res.json({
      period,
      dateRange: { start: range.start, end: range.end },
      availableStock,
      stockIn,
      stockOut,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
