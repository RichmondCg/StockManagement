const pool = require("../config/dbConnect");
const bcrypt = require("bcrypt");
const errorHandler = require("../utils/errorHandler");
const saltRate = 10;

//roles manager, admin, staff
const register = async (req, res) => {
  const { username, password, role } = req.body;

  try {
    if (!username || !password || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const hashedPassword = await bcrypt.hash(password, saltRate);
    const query =
      "INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)";

    await pool.query(query, [username, hashedPassword, role]);

    return res.status(200).json({ message: "User registered successfully" });
  } catch (error) {
    if (error.code == "ER_DUP_ENTRY") {
      errorHandler(res, "Please use other username");
    }
    errorHandler(res, error.message);
  }
};

const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    if (!username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const query = "SELECT * FROM users WHERE username = ?";
    const [rows] = await pool.query(query, [username]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid Password!" });
    }
    res.status(200).json({ message: "Successful Login!" });
  } catch (error) {
    errorHandler(res, error.message);
  }
};

const changePassword = async (req, res) => {
  const { username, oldPassword, newPassword } = req.body;
  try {
    if (!username || !oldPassword || !newPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (oldPassword === newPassword) {
      return res.status(400).json({ message: "Use other password!" });
    }

    const query = "SELECT * FROM users WHERE username = ?";
    const [row] = await pool.query(query, [username]);

    if (row.length === 0) {
      return res.status(404).json({ message: "User not found!" });
    }

    const user = row[0];
    const isMatch = await bcrypt.compare(oldPassword, user.password_hash);

    if (!isMatch) {
      return res.status(401).json({ message: "Wrong Password!" });
    }
    const encryptPassword = await bcrypt.hash(newPassword, saltRate);
    const newQuery = "UPDATE users SET password_hash = ? WHERE username = ?";

    await pool.query(newQuery, [encryptPassword, username]);

    return res.status(200).json({ message: "Successful change of password!" });
  } catch (error) {
    errorHandler(res, error.message);
  }
};

//admin only
const deleteAccount = async (req, res) => {
  const { id } = req.params;

  try {
    const query = "SELECT * FROM users WHERE id = ?";

    const [row] = await pool.query(query, [id]);

    if (row.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const newQuery = "DELETE FROM users WHERE id = ?";
    await pool.query(newQuery, [id]);
    return res.status(200).json({ message: "Account deleted successfully" });
  } catch (error) {
    errorHandler(res, error.message);
  }
};

module.exports = { register, login, changePassword, deleteAccount };
