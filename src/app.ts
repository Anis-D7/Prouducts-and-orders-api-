import "dotenv/config";
import express from "express";
import productsRouter from "./routes/products.route";
import ordersRouter from "./routes/orders.routes";
import { errorHandler } from "./middleware/errorHandler";
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use("/products", productsRouter);
app.use("/orders", ordersRouter);
app.use(errorHandler);
app.listen(PORT, () => {
  console.log(`Server is Running on port ${PORT}`);
});
