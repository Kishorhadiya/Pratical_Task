import {
  AddOrder,
  GetAllOrder,
  DeleteOrder,
} from "../controller/order.controller.js";
import express from "express";

const OrderRouter = express.Router();

OrderRouter.post("/", AddOrder);
OrderRouter.get("/", GetAllOrder);
OrderRouter.delete("/:id", DeleteOrder);

export default OrderRouter;
