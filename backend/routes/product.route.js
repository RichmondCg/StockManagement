const express = require("express");
const router = express.Router();

//imports
const {
  getAllProducts,
  getProductById,
  addProduct,
  editProduct,
  deleteProduct,
} = require("../controllers/product.controller");

router.get("/get-products", getAllProducts);
router.get("/get-product/:id", getProductById);
router.post("/add-product", addProduct);
router.put("/edit-product/:id", editProduct);
router.delete("/delete-product/:id", deleteProduct);

module.exports = router;
