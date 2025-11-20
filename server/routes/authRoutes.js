// routes/authRoutes.js
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Test Auth API
router.get("/test", authController.testAuth);

router.post("/user-register", authController.register);
router.post("/user-login", authController.login);


module.exports = router;
