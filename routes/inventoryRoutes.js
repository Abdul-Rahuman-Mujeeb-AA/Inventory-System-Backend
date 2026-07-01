const express = require("express");
const router = express.Router();

const { getAllItems, getItemById, createItem, updateItem, deleteItem,} = require("../controllers/inventoryController");

const validateInventoryItem = require("../middleware/validation");


router.get("/", getAllItems);

router.get("/:id", getItemById);

router.post("/", validateInventoryItem, createItem);

router.put("/:id", validateInventoryItem, updateItem);

router.delete("/:id", deleteItem);

module.exports = router;