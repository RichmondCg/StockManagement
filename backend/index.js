const express = require("express");
require("dotenv").config();
const cors = require("cors");
const db = require("./config/dbConnect");
const app = express();

//routes
const authRoute = require("./routes/auth.route");
const supplierRoute = require("./routes/supplier.route");
const productRoute = require("./routes/product.route");
const orderRoute = require("./routes/order.route");
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//use routes
app.use("/", authRoute);
app.use("/", supplierRoute);
app.use("/", productRoute);
app.use("/", orderRoute);

app.listen(process.env.PORT, () => {
  console.log("Server is running on port " + process.env.PORT);
});
