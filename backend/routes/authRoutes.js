
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

/* ===========================
   REGISTER
=========================== */

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate fields
    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        message: "Please fill in all fields",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedName = name.trim();

    db.query(
      "SELECT id FROM users WHERE email = ?",
      [normalizedEmail],
      async (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json({
            message: "Database Error",
          });
        }

        if (result.length > 0) {
          return res.status(409).json({
            message: "User already exists",
          });
        }

        try {
          const hashedPassword = await bcrypt.hash(password, 10);

          db.query(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            [normalizedName, normalizedEmail, hashedPassword],
            (err) => {
              if (err) {
                console.error(err);
                return res.status(500).json({
                  message: "Registration Failed",
                });
              }

              return res.status(201).json({
                message: "User Registered Successfully",
              });
            }
          );
        } catch (error) {
          console.error(error);
          return res.status(500).json({
            message: "Server Error",
          });
        }
      }
    );
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server Error",
    });
  }
});


/* ===========================
   LOGIN
=========================== */

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing from .env");

      return res.status(500).json({
        message: "Server configuration error",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    db.query(
      "SELECT * FROM users WHERE email = ?",
      [normalizedEmail],
      async (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json({
            message: "Database Error",
          });
        }

        if (result.length === 0) {
          return res.status(401).json({
            message: "Invalid email or password",
          });
        }

        try {
          const user = result[0];

          const match = await bcrypt.compare(
            password,
            user.password
          );

          if (!match) {
            return res.status(401).json({
              message: "Invalid email or password",
            });
          }

          const token = jwt.sign(
            {
              id: user.id,
              role: user.role,
            },
            process.env.JWT_SECRET,
            {
              expiresIn: "1d",
            }
          );

          return res.status(200).json({
            message: "Login Successful",
            token,
            user: {
              id: user.id,
              name: user.name,
              email: user.email,
              role: user.role,
            },
          });
        } catch (error) {
          console.error(error);
          return res.status(500).json({
            message: "Login Failed",
          });
        }
      }
    );
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server Error",
    });
  }
});

module.exports = router;
