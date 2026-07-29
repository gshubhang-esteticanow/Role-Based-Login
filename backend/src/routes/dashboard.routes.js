const express = require("express");

const router = express.Router();

const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

router.get( 
  "/owner",
  authenticate,
  authorize("owner"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Owner",
      user: req.user,
    });
  }
);

router.get(
  "/manager",
  authenticate,
  authorize("manager"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Manager",
      user: req.user,
    });
  }
);

router.get(
  "/employee",
  authenticate,
  authorize("employee"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Employee",
      user: req.user,
    });
  }
);

module.exports = router;