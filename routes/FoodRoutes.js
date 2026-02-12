const express = require("express");
const router = express.Router();
const Food = require("../models/food");

// ===== GET ALL =====
router.get("/", async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== CREATE =====
router.post("/", async (req, res) => {
  try {
    const food = new Food(req.body);
    await food.save();
    res.status(201).json(food);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Food.findByIdAndDelete(req.params.id);
    res.json({ message: "Đã xoá thành công" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
