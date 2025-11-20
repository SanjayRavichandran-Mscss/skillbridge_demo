const db = require('../config/db'); // Adjust path as needed

// Test Auth API
exports.testAuth = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "AuthController test API works successfully!",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Error in testAuth:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
};


// Register User
exports.register = async (req, res) => {
  const { full_name, email, password, role_id } = req.body;

  try {
    if (!role_id) {
      return res.status(400).json({
        success: false,
        message: "role_id is required",
      });
    }

    // Check if email exists
    const [existing] = await db.query(
      "SELECT id FROM auth WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Insert user
    const [result] = await db.query(
      `INSERT INTO auth (full_name, email, password, role_id) 
       VALUES (?, ?, ?, ?)`,
      [full_name, email, password, role_id]
    );

    console.log(`User registered successfully: ID ${result.insertId}`); // Console success for debugging

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user_id: result.insertId,
    });

  } catch (error) {
    console.error("Error in register:", error); // Console the issue as requested
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};


// Login User
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Query only users with role_id = 1
    const [rows] = await db.query("SELECT * FROM auth WHERE email = ? AND role_id = 1", [email]);

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access", // Covers invalid email or wrong role
      });
    }

    const user = rows[0];

    // Password check (plain text as per requirements)
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access", // Unified message for security
      });
    }

    console.log(`User logged in successfully: ID ${user.id}`); // Optional: Console success for debugging

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role_id: user.role_id,
      },
    });

  } catch (error) {
    console.error("Error in login:", error); // Console the issue as requested
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};