const validateInventoryItem = (req, res, next) => {
  const { name, category, quantity, price } = req.body;

  // Required fields check
  if (!name || !category || quantity === undefined || price === undefined) {
    return res.status(400).json({
      success: false,
      message:
        "name, category, quantity, and price are required fields",
    });
  }

  // Data type validation
  if (typeof name !== "string" || typeof category !== "string") {
    return res.status(400).json({
      success: false,
      message: "name and category must be strings",
    });
  }

  if (
    typeof quantity !== "number" ||
    quantity < 0 ||!Number.isInteger(quantity)
  ) {
    return res.status(400).json({
      success: false,
      message: "quantity must be a non-negative integer",
    });
  }

  if (typeof price !== "number" || price < 0) {
    return res.status(400).json({
      success: false,
      message: "price must be a non-negative number",
    });
  }

  next();
};

module.exports = validateInventoryItem;