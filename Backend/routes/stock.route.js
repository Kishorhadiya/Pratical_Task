import express from "express";
import {
  Addstock,
  GetAllStock,
  StockDelete,
} from "../controller/stock.controller.js";

const StockRoute = express.Router();

StockRoute.post("/", Addstock);
StockRoute.get("/", GetAllStock);
StockRoute.delete("/:id", StockDelete);

export default StockRoute;
