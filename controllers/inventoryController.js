const inventory = require("../model/inventoryData"); //entire CRUD logic
const getAllItems = (req, res, next) => {
  try {
    let results = [...inventory];

    const { category, quantity, search, price } = req.query;

    if (category) {
      results = results.filter(
        (item) =>
          item.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (quantity) {
      results = results.filter(
        (item) => item.quantity === Number(quantity)
      );
    }

    if (price) {
      results = results.filter(
        (item) => item.price === Number(price)
      );
    }

    if (search) {
      results = results.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    res.status(200).json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (error) {
    next(error);
  }
};


const getItemById = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const item = inventory.find((item) => item.id === id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};


const createItem = (req, res, next) => {
  try {
    const { name, category, quantity, price } = req.body;

    const newItem = {
      id:
        inventory.length > 0
          ? inventory[inventory.length - 1].id + 1
          : 1,
      name,
      category,
      quantity,
      price,
    };

    inventory.push(newItem);

    res.status(201).json({
      success: true,
      message: "Item created successfully",
      data: newItem,
    });
  } catch (error) {
    next(error);
  }
};


const updateItem = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const itemIndex = inventory.findIndex(
      (item) => item.id === id
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    inventory[itemIndex] = {
      ...inventory[itemIndex],
      ...req.body,
    };

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      data: inventory[itemIndex],
    });
  } catch (error) {
    next(error);
  }
};


const deleteItem = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const itemIndex = inventory.findIndex(
      (item) => item.id === id
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    const deletedItem = inventory.splice(itemIndex, 1);

    res.status(200).json({
      success: true,
      message: "Item deleted successfully",
      data: deletedItem[0],
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllItems, getItemById, createItem, updateItem, deleteItem,};