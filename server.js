const express = require("express");

const app = express();

const dotenv = require("dotenv");

dotenv.config();

const inventoryRoutes = require("./routes/inventoryRoutes");
const errorHandler = require("./middleware/errorHandler");

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Inventory Management System API Is Working",
  });
});

app.use("/inventory", inventoryRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use(errorHandler);

app.listen(process.env.PORT, () => {
    console.log(`server is running on ${process.env.PORT}`);
});
