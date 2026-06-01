import mongoose from "mongoose";

const stockTransactionSchema = new mongoose.Schema(
  {
    transactionDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    quantityMoved: {
      type: Number,
      required: true,
      min: 1,
    },
    transactionType: {
      type: String,
      required: true,
      enum: ["IN", "OUT"],
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    warehouse: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Warehouse",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("StockTransaction", stockTransactionSchema);
