import Order from "../model/order.model.js";
import Stock from "../model/stock.model.js";

export const AddOrder = async (req, res) => {
  try {
    const { customerName, orderQty, stockid } = req.body;

    if (!customerName || !orderQty || !stockid) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const stock = await Stock.findById(stockid);

    if (!stock) {
      return res.status(404).json({
        message: "Stock not found",
      });
    }

    if (Number(orderQty) > stock.avalibleQty) {
      return res.status(400).json({
        message: "Not enough stock available",
      });
    }

    const order = await Order.create({
      customerName,
      stockid,
      orderQty,
    });

    stock.avalibleQty -= Number(orderQty);
    stock.orderQty += Number(orderQty);
    await stock.save();


    return res.status(201).json({
      message: "Order successfully created",
      order,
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
    return res.status(200).json({
      message: "Delete order",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
