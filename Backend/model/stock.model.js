import mongoose from "mongoose";

const StockSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique:true
    },

    totalQty: {
      type: Number,
      required: true,
      min:1
    },

    avalibleQty: {
      type: Number,
      required: true,
    },

    orderQty: {
      type: Number,
      default:0
    },
  },
  { timeStep: true },
);

const Stock = mongoose.model("stock", StockSchema);

export default Stock;
