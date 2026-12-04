import Stock from "../model/stock.model.js";

export const Addstock = async (req, res) => {
  try {
    const { name, totalQty } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Stock name is required",
      });
    }

    if (!totalQty || Number(totalQty) <= 0 || isNaN(Number(totalQty))) {
      return res.status(400).json({
        message: "Stock quantity must be greater than 0",
      });
    }

    const cheackStock = await Stock.findOne({ name: name.trim() });

    if (cheackStock) {
      return res.status(400).json({
        message: "Stock name already exists",
      });
    }

    const stock = await Stock.create({
      name: name.trim(),
      totalQty: Number(totalQty),
      avalibleQty: Number(totalQty),
      orderQty: 0,
    });

    return res.status(200).json({
      message: "Stock created successfully",
      stock,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const GetAllStock = async (req, res) => {
  try {
    const stock = await Stock.find();
    return res.status(200).json({
      message: "All Stock",
      stock,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const StockDelete = async (req, res) => {
  try {
    const { id } = req.params;

    const stock = await Stock.findByIdAndDelete(id);

    if (!stock) {
      return res.status(404).json({
        message: "Stock not found",
      });
    }

    return res.status(200).json({
      message: "Stock deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
