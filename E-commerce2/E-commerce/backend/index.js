const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// static folder for images
app.use("/uploads", express.static("uploads"));

// routes
const ProductRouter = require("./Router/ProductRouter");
app.use("/product", ProductRouter);

// database
mongoose
  .connect("mongodb://localhost:27017/E-commerce")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

// server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
