const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    image: String,
    description: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Food", foodSchema);
