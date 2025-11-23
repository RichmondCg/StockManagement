const express = require("express");
const router = express.Router();
const {
  register,
  login,
  changePassword,
  deleteAccount,
} = require("../controllers/auth.controller");

router.post("/register", register);
router.post("/login", login);
router.put("/change-password", changePassword);
router.delete("/delete-user/:id", deleteAccount);
module.exports = router;
