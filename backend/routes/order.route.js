const express = require("express");
const router = express.Router();

const {
  getAllOrders,
  getOrderById,
  addOrder,
  updateOrder,
  deleteOrder,
} = require("../controllers/order.controller");

router.get("/get-orders", getAllOrders);
router.get("/get-order", getOrderById);
router.post("/add-order", addOrder);
router.put("/update-order", updateOrder);
router.delete("/delete-order", deleteOrder);

module.exports = router;
