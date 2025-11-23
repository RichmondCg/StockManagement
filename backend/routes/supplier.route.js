const express = require("express");
const router = express.Router();

//supplier controller imports
const {
  getAllSuppliers,
  getSupplierById,
  addSupplier,
  editSupplier,
  deleteSupplier,
} = require("../controllers/supplier.controller");

//CRUD
router.get("/get-suppliers", getAllSuppliers);
router.get("/get-supplier/:id", getSupplierById);
router.post("/add-supplier", addSupplier);
router.put("/edit-supplier/:id", editSupplier);
router.delete("/delete-supplier/:id", deleteSupplier);

module.exports = router;
