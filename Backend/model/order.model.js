import mongoose from "mongoose";

const OrderSchema = mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
    },

    stockid: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "stock",
      required: true,
    },

    orderQty: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { timestamps: true },
);

const Order = mongoose.model("Order", OrderSchema);

export default Order;
