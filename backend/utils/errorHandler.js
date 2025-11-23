const errorHandler = (res, message) => {
  return res.status(500).json({ message });
};

module.exports = errorHandler;
