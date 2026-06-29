const Interaction = require("../models/Interaction");

const addInteraction = async (
  req,
  res
) => {
  try {

    console.log("BODY:", req.body);
    console.log("USER:", req.user);

    const {
      productId,
      action,
      rating,
    } = req.body;

    if (!productId || !action) {
      return res.status(400).json({
        message:
          "productId and action are required",
        received: req.body,
      });
    }

    const interaction =
      await Interaction.create({
        userId: req.user._id,
        productId,
        action,
        rating,
      });

    res.status(201).json(
      interaction
    );

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  addInteraction,
};