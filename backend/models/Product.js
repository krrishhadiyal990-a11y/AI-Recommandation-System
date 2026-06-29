const mongoose = require("mongoose");

const productSchema =
  new mongoose.Schema(
    {
      title: {
        type: String,
        required: true,
      },

      category: {
        type: String,
        required: true,
      },

      price: {
        type: Number,
        default: 999,
      },

      image: {
        type: String,
        default: "",
      },

      rating: {
        type: Number,
        default: 4.5,
      },

      tags: [String],

      description: {
        type: String,
        default: "",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Product",
    productSchema
  );