const pool = require("../config/dbConnect");

const getAllOrders = async (req, res) => {
  try {
    const query = "SELECT * FROM orders";
    const [results] = await pool.query(query);

    if (results.length === 0) {
      return res.status(400).json({ message: "No orders yet" });
    }

    return res
      .status(200)
      .json({ message: "Successful fetching order", data: results });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = "SELECT * FROM orders WHERE id = ?";

    await pool.query(query, [id]);
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

const addOrder = async (req, res) => {
  const { productId, supplierId, quantity } = req.body;
  try {
    const query =
      "INSERT INTO orders (product_id, supplier_id, quantity) VALUES (?, ?, ?)";
    const [result] = await pool.query(query, [productId, supplierId, quantity]);
    if (result.affectedRows === 0) {
      return res.status(400).json({ message: "Adding error" });
    }
    return res.status(201).json({ message: "Order added successfully!" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const updateOrder = async (req, res) => {};

const deleteOrder = async (req, res) => {};

module.exports = {
  getAllOrders,
  getOrderById,
  addOrder,
  updateOrder,
  deleteOrder,
};
