const Order = require("../models/Order");

const createOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const { items, totalAmount, address, city, pincode, paymentMethod } =
      req.body;

    const order = await Order.create({
      userId,
      items,
      totalAmount,
      address,
      city,
      pincode,
      paymentMethod,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createOrder, getOrders };