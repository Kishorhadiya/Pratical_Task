import Order from "../model/order.model.js";
import Stock from "../model/stock.model.js";

export const AddOrder = async (req, res) => {
  try {
    const { customerName, orderQty, stockid } = req.body;

    if (!customerName || !customerName.trim() || !orderQty || !stockid) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const qty = Number(orderQty);
    if (isNaN(qty) || qty <= 0) {
      return res.status(400).json({
        message: "Order quantity must be greater than 0",
      });
    }

    const stock = await Stock.findById(stockid);

    if (!stock) {
      return res.status(404).json({
        message: "Stock not found",
      });
    }

    if (qty > stock.avalibleQty) {
      return res.status(400).json({
        message: `Not enough stock available (Available: ${stock.avalibleQty})`,
      });
    }

    const order = await Order.create({
      customerName: customerName.trim(),
      stockid,
      orderQty: qty,
    });

    stock.avalibleQty -= qty;
    stock.orderQty += qty;
    await stock.save();

    return res.status(201).json({
      message: "Order placed successfully",
      order,
      stock,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const GetAllOrder = async (req, res) => {
  try {
    const order = await Order.find().populate("stockid");

    return res.status(200).json({
      message: "All orders fetched successfully",
      order: order
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const DeleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findByIdAndDelete(id);
    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    return res.status(200).json({
      message: "Order deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
