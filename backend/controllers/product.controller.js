const pool = require("../config/dbConnect");

const getAllProducts = async (req, res) => {
  try {
    const query = "SELECT * FROM products";
    const [rows] = await pool.query(query);
    if (rows.length === 0) {
      return res.status(404).json({ message: "No products found" });
    }

    res
      .status(200)
      .json({ message: "Successfully retreive products", data: rows });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

const getProductById = async (req, res) => {
  const { id } = req.params;
  try {
    const query = "SELECT * FROM products WHERE id = ?";
    const [rows] = await pool.query(query, [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "No product found" });
    }
    return res
      .status(200)
      .json({ message: "Successful fetching product", data: rows });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

const addProduct = async (req, res) => {
  const { name, description, price, quantity } = req.body;

  try {
    const query =
      "INSERT INTO products (name, description, price, quantity) VALUES (?, ?, ?, ?)";
    const [result] = await pool.query(query, [
      name,
      description,
      price,
      quantity,
    ]);
    if (result.affectedRows === 0) {
      return res.status(400).json({ message: "No product added" });
    }

    return res.status(200).json({ message: "Product added successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

const editProduct = async (req, res) => {
  const { id } = req.params;
  const { name, description, price, quantity } = req.body;

  try {
    const query =
      "UPDATE FROM products SET name = ?, description = ?, price = ?, quantity = ? WHERE id = ?";

    if (!name || !description || !price || !quantity) {
      return req.status(400).json({ message: "All fields are required" });
    }
    const [results] = await pool.query(query, [
      name,
      description,
      price,
      quantity,
      id,
    ]);

    if (results.affectedRows === 0) {
      return res.status(400).json({ message: "No changes!" });
    }

    return res.status(200).json({ message: "Successfully update product" });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const query = "DELETE FROM products WHERE id = ?";
    const [result] = await pool.query(query, [id]);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: "No products found for deletion" });
    }

    return res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  addProduct,
  editProduct,
  deleteProduct,
};
