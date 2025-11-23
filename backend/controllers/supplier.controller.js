const pool = require("../config/dbConnect");

const getAllSuppliers = async (req, res) => {
  try {
    const query = "SELECT * FROM suppliers";
    const [row] = await pool.query(query);

    if (row.length === 0) {
      return res.status(404).json({ message: "No suppliers found" });
    }

    res
      .status(200)
      .json({ message: "Fetching suppliers successfully", data: row });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getSupplierById = async (req, res) => {
  const { id } = req.params;

  try {
    const query = "SELECT * FROM suppliers WHERE id = ?";
    const [rows] = await pool.query(query, [id]);

    if (rows.length === 0) {
      return res
        .status(404)
        .json({ message: "No supplier found with this id" });
    }

    return res
      .status(200)
      .json({ message: "Successfully fetching supplier", data: rows });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const addSupplier = async (req, res) => {
  const { name, contactInfo } = req.body;

  try {
    if (!name || !contactInfo) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const query = "INSERT INTO suppliers (name, contact_info) VALUES (?, ?)";
    await pool.query(query, [name, contactInfo]);

    return res.status(201).json({ message: "Successful adding supplier" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const editSupplier = async (req, res) => {
  const { id } = req.params;
  const { name, contactInfo } = req.body;

  try {
    const query =
      "UPDATE suppliers SET name = ?, contact_info = ? WHERE id = ?";

    if (!name && !contactInfo) {
      return res.status(400).json({ message: "No changes" });
    }

    const [results] = await pool.query(query, [name, contactInfo, id]);

    if (results.affectedRows === 0) {
      return res.status(400).json({ message: "Something went wrong" });
    }

    return res.status(200).json({ message: "Updated successfully!" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const deleteSupplier = async (req, res) => {
  const { id } = req.params;

  try {
    const query = "DELETE FROM suppliers WHERE id = ?";

    const [result] = await pool.query(query, [id]);

    if (result.affectedRows === 0) {
      return res.status(400).json({ message: "Something went wrong!" });
    }
    return res.status(200).json({ message: "Supplier deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllSuppliers,
  getSupplierById,
  addSupplier,
  editSupplier,
  deleteSupplier,
};
