const Product = require("../models/Product");
const Interaction = require("../models/Interaction");

const getRecommendations = async (req, res) => {
  try {
    const userId = req.user._id;

    // All Products
    const products = await Product.find();

    // Current User Interactions
    const interactions = await Interaction.find({ userId });

    const scoreMap = {};

    // Initialize Products
    products.forEach((product) => {
      scoreMap[product._id.toString()] = {
        product,
        score: 0,
      };
    });

    // Interaction Score
    interactions.forEach((interaction) => {
      const id = interaction.productId.toString();

      if (!scoreMap[id]) return;

      switch (interaction.action) {
        case "like":
          scoreMap[id].score += 5;
          break;

        case "view":
          scoreMap[id].score += 1;
          break;

        case "rating":
          scoreMap[id].score +=
            (interaction.rating || 0) * 2;
          break;

        default:
          break;
      }
    });

    // Category Boost
    const likedCategories = [];

    interactions.forEach((interaction) => {
      if (interaction.action === "like") {
        const likedProduct = products.find(
          (p) =>
            p._id.toString() ===
            interaction.productId.toString()
        );

        if (
          likedProduct &&
          !likedCategories.includes(
            likedProduct.category
          )
        ) {
          likedCategories.push(
            likedProduct.category
          );
        }
      }
    });

    products.forEach((product) => {
      if (
        likedCategories.includes(
          product.category
        )
      ) {
        scoreMap[
          product._id.toString()
        ].score += 2;
      }
    });

    // Sort by Score
    const recommendations = Object.values(scoreMap)
      .sort((a, b) => b.score - a.score);

    res.json(recommendations);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  getRecommendations,
};