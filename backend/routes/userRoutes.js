const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require(
  "../middleware/authMiddleware"
);

// Profile Route
router.get(
  "/profile",
  authMiddleware,
  (req, res) => {
    res.json({
      message: "Profile Accessed ✅",
      user: req.user,
    });
  }
);

// Update Interests
router.put(
  "/interests",
  authMiddleware,
  async (req, res) => {
    try {
      const { interests } = req.body;

      const user =
        await User.findByIdAndUpdate(
          req.user._id,
          { interests },
          { new: true }
        );

      res.json(user);
    } catch (error) {
      res.status(500).json({
        error: error.message,
      });
    }
  }
);

module.exports = router;