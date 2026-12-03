import express from "express";
import dotenv from "dotenv";
import DBConnect from "./Backend/config/db.config.js";
import StockRoute from "./Backend/routes/stock.route.js";
import OrderRouter from "./Backend/routes/oder.route.js";
import cors from "cors";

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.get("/", (req, res) => {
  res.send("server is running");
});
DBConnect();

app.use("/api/v1/stock", StockRoute);
app.use("/api/v1/order", OrderRouter);

app.listen(process.env.PORT, () => {
  console.log(`server is running ${process.env.PORT}`);
});
