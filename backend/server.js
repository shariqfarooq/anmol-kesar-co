require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const multer = require("multer");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");
const crypto = require("crypto");
const { verifyToken, verifyAdmin } = require("./middleware/authMiddleware");
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});

const db = require("./db");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());



// CONTACT FORM API
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validate required fields
  if (
    !name?.trim() ||
    !email?.trim() ||
    !subject?.trim() ||
    !message?.trim()
  ) {
    return res.status(400).json({
      message: "Please fill in all fields.",
    });
  }

  const sql = `
    INSERT INTO contact_messages
    (name, email, subject, message)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      name.trim(),
      email.trim(),
      subject.trim(),
      message.trim(),
    ],
    async (err, result) => {
      if (err) {
        console.error("Contact form error:", err);

        return res.status(500).json({
          message: "Unable to save your message. Please try again.",
        });
      }

      // Send email notification
      try {
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: process.env.BUSINESS_EMAIL,
          replyTo: email.trim(),
          subject: `New Website Enquiry: ${subject.trim()}`,
          text: `
New enquiry from Anmol Kesar Co.

Customer Name: ${name.trim()}
Customer Email: ${email.trim()}

Subject: ${subject.trim()}

Message:
${message.trim()}
          `,
        });

        console.log("Contact notification email sent!");
      } catch (emailError) {
        console.error("Email notification failed:", emailError);
      }

      // Message is saved even if email fails
      return res.status(201).json({
        message: "Your message has been received successfully!",
        id: result.insertId,
      });
    }
  );
});

app.use("/api/auth", authRoutes);

app.use("/images", express.static(path.join(__dirname, "images")));
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "images");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});
app.get("/api/products", (req, res) => {
  const sql = "SELECT * FROM products ORDER BY id DESC";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(result);
  });
});
app.post("/api/products",   verifyToken,
  verifyAdmin,upload.single("image"), (req, res) => {
  const {
    name,
    category,
    description,
    price,
    rating,
  } = req.body;

  const image = req.file ? req.file.filename : null;

  const sql = `
    INSERT INTO products
    (name, category, description, price, image, rating)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      name,
      category,
      description,
      price,
      image,
      rating,
    ],
    (err) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          message: "Error adding product",
        });
      }

      res.json({
        message: "Product added successfully",
      });
    }
  );
});
app.put("/api/products/:id", verifyToken,
  verifyAdmin, upload.single("image"), (req, res) => {
  const { id } = req.params;

  const {
    name,
    category,
    description,
    price,
    rating,
  } = req.body;

  let image = null;

  if (req.file) {
    image = req.file.filename;
  }

  let sql;
  let values;

  if (image) {
    sql = `
      UPDATE products
      SET
      name=?,
      category=?,
      description=?,
      price=?,
      image=?,
      rating=?
      WHERE id=?
    `;

    values = [
      name,
      category,
      description,
      price,
      image,
      rating,
      id,
    ];
  } else {
    sql = `
      UPDATE products
      SET
      name=?,
      category=?,
      description=?,
      price=?,
      rating=?
      WHERE id=?
    `;

    values = [
      name,
      category,
      description,
      price,
      rating,
      id,
    ];
  }

  db.query(sql, values, (err) => {
    if (err) {
      return res.status(500).json({
        message: "Error updating product",
      });
    }

    res.json({
      message: "Product updated successfully",
    });
  });
});
app.delete("/api/products/:id", verifyToken, verifyAdmin,(req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM products WHERE id=?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json({
          message: "Error deleting product",
        });
      }

      res.json({
        message: "Product deleted successfully",
      });
    }
  );
});
app.post("/api/orders", (req, res) => {
  const {
    user_id,
    customer_name,
    email,
    phone,
    address,
    total,
    items,
  } = req.body;

  const orderSql = `
    INSERT INTO orders
    (user_id, customer_name, email, phone, address, total)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    orderSql,
    [
      user_id,
      customer_name,
      email,
      phone,
      address,
      total,
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          message: "Error creating order",
        });
      }

      const orderId = result.insertId;

      const values = items.map((item) => [
        orderId,
        item.id,
        item.name,
        item.price,
        item.quantity,
      ]);

      const itemSql = `
        INSERT INTO order_items
        (order_id, product_id, product_name, price, quantity)
        VALUES ?
      `;

      db.query(itemSql, [values], (err2) => {
        if (err2) {
          console.error(err2);

          return res.status(500).json({
            message: "Error saving order items",
          });
        }

        res.json({
          message: "Order placed successfully",
        });
      });
    }
  );
});
app.get("/api/orders", verifyToken, verifyAdmin,  (req, res) => {
  const sql = `
    SELECT *
    FROM orders
    ORDER BY id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(result);
  });
});
app.get("/api/my-orders/:userId", (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT *
    FROM orders
    WHERE user_id = ?
    ORDER BY id DESC
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(result);
  });
});
app.get("/api/order-items/:orderId", (req, res) => {
  const { orderId } = req.params;

  const sql = `
    SELECT *
    FROM order_items
    WHERE order_id = ?
  `;

  db.query(sql, [orderId], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(result);
  });
});
app.put("/api/orders/:id",  verifyToken, verifyAdmin, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const sql = `
    UPDATE orders
    SET status = ?
    WHERE id = ?
  `;

  db.query(sql, [status, id], (err) => {
    if (err) {
      return res.status(500).json({
        message: "Error updating status",
      });
    }

    res.json({
      message: "Status updated successfully",
    });
  });
});
app.delete("/api/orders/:id", verifyToken, verifyAdmin, (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM order_items WHERE order_id=?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json({
          message: "Error deleting order items",
        });
      }

      db.query(
        "DELETE FROM orders WHERE id=?",
        [id],
        (err2) => {
          if (err2) {
            return res.status(500).json({
              message: "Error deleting order",
            });
          }

          res.json({
            message: "Order deleted successfully",
          });
        }
      );
    }
  );
});
app.get("/api/dashboard",  verifyToken, verifyAdmin,(req, res) => {
  const dashboard = {};

  db.query(
    "SELECT COUNT(*) AS totalProducts FROM products",
    (err, products) => {
      if (err) return res.status(500).json(err);

      dashboard.totalProducts = products[0].totalProducts;

      db.query(
        "SELECT COUNT(*) AS totalOrders FROM orders",
        (err, orders) => {
          if (err) return res.status(500).json(err);

          dashboard.totalOrders = orders[0].totalOrders;

          db.query(
            "SELECT SUM(total) AS totalRevenue FROM orders",
            (err, revenue) => {
              if (err) return res.status(500).json(err);

              dashboard.totalRevenue =
                revenue[0].totalRevenue || 0;

              db.query(
                "SELECT COUNT(*) AS pendingOrders FROM orders WHERE status='Pending'",
                (err, pending) => {
                  if (err) return res.status(500).json(err);

                  dashboard.pendingOrders =
                    pending[0].pendingOrders;

                  res.json(dashboard);
                }
              );
            }
          );
        }
      );
    }
  );
});
app.post("/api/reviews", (req, res) => {
  const {
    product_id,
    user_id,
    rating,
    review,
  } = req.body;

  const sql = `
    INSERT INTO reviews
    (product_id, user_id, rating, review)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      product_id,
      user_id,
      rating,
      review,
    ],
    (err) => {
      if (err) {
        return res.status(500).json({
          message: "Error adding review",
        });
      }

      res.json({
        message: "Review added successfully",
      });
    }
  );
});
app.get("/api/reviews/:productId", (req, res) => {
  const { productId } = req.params;

  const sql = `
    SELECT
      reviews.*,
      users.name
    FROM reviews
    JOIN users
      ON reviews.user_id = users.id
    WHERE product_id = ?
    ORDER BY created_at DESC
  `;

  db.query(sql, [productId], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(result);
  });
});
app.get("/api/profile/:id", (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT
      id,
      name,
      email,
      phone,
      address,
      role,
      created_at
    FROM users
    WHERE id = ?
  `;

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        message: "Database Error",
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(result[0]);
  });
});
app.put("/api/profile/:id", (req, res) => {
  const { id } = req.params;
  const { name, phone, address } = req.body;

  const sql = `
    UPDATE users
    SET
      name = ?,
      phone = ?,
      address = ?
    WHERE id = ?
  `;

  db.query(sql, [name, phone, address, id], (err) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json({
      message: "Profile updated successfully"
    });
  });
});

// app.put("/api/change-password", (req, res) => {
//   const { userId, currentPassword, newPassword } = req.body;

//   const sql = "SELECT password FROM users WHERE id = ?";

//   db.query(sql, [userId], async (err, result) => {
//     if (err) {
//       return res.status(500).json({
//         message: "Database Error",
//       });
//     }

//     if (result.length === 0) {
//       return res.status(404).json({
//         message: "User not found",
//       });
//     }

//     const isMatch = await bcrypt.compare(
//       currentPassword,
//       result[0].password
//     );

//     if (!isMatch) {
//       return res.status(400).json({
//         message: "Current password is incorrect",
//       });
//     }

//     const hashedPassword = await bcrypt.hash(newPassword, 10);

//     db.query(
//       "UPDATE users SET password = ? WHERE id = ?",
//       [hashedPassword, userId],
//       (err) => {
//         if (err) {
//           return res.status(500).json({
//             message: "Database Error",
//           });
//         }

//         res.json({
//           message: "Password changed successfully",
//         });
//       }
//     );
//   });

// });
app.put("/api/change-password", async (req, res) => {
  const { userId, currentPassword, newPassword } = req.body;

  const sql = "SELECT * FROM users WHERE id = ?";

  db.query(sql, [userId], async (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const user = result[0];

    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Current password is incorrect",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    db.query(
      "UPDATE users SET password = ? WHERE id = ?",
      [hashedPassword, userId],
      (err2) => {
        if (err2) {
          return res.status(500).json({
            message: "Error updating password",
          });
        }

        res.json({
          message: "Password changed successfully",
        });
      }
    );
  });
});

/* ===========================
   FORGOT PASSWORD - SEND OTP
=========================== */

app.post("/api/forgot-password/send-otp", async (req, res) => {
  const email = req.body.email?.trim().toLowerCase();

  if (!email) {
    return res.status(400).json({
      message: "Email is required",
    });
  }

  db.query(
    "SELECT id FROM users WHERE email = ?",
    [email],
    async (err, users) => {
      if (err) {
        return res.status(500).json({
          message: "Database Error",
        });
      }

      // Use a generic response to avoid revealing registered emails.
      if (users.length === 0) {
        return res.json({
          message: "If this email is registered, an OTP will be sent.",
        });
      }

      db.query(
        "SELECT last_sent_at FROM password_reset_otps WHERE email = ?",
        [email],
        async (err, existing) => {
          if (err) {
            return res.status(500).json({
              message: "Database Error",
            });
          }

          if (existing.length > 0) {
            const lastSent = new Date(existing[0].last_sent_at).getTime();

            if (Date.now() - lastSent < 60000) {
              return res.status(429).json({
                message: "Please wait one minute before requesting another OTP.",
              });
            }
          }

          const otp = crypto.randomInt(100000, 1000000).toString();
          const otpHash = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

          db.query(
            `INSERT INTO password_reset_otps
             (email, otp_hash, expires_at, attempts, last_sent_at,
              reset_token_hash, reset_token_expires_at)
             VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 5 MINUTE), 0, NOW(), NULL, NULL)
             ON DUPLICATE KEY UPDATE
             otp_hash = VALUES(otp_hash),
             expires_at = VALUES(expires_at),
             attempts = 0,
             last_sent_at = NOW(),
             reset_token_hash = NULL,
             reset_token_expires_at = NULL`,
            [email, otpHash],
            async (err) => {
              if (err) {
                console.error(err);
                return res.status(500).json({
                  message: "Unable to generate OTP",
                });
              }

              try {
                await transporter.sendMail({
                  from: process.env.EMAIL_USER,
                  to: email,
                  subject: "Anmol Kesar Co. - Password Reset OTP",
                  text: `Your password reset OTP is ${otp}.

It is valid for 5 minutes.

Do not share this OTP with anyone.`,
                });

                return res.json({
                  message: "If this email is registered, an OTP will be sent.",
                });
              } catch (error) {
                console.error("OTP email error:", error);

                db.query(
                  "DELETE FROM password_reset_otps WHERE email = ?",
                  [email]
                );

                return res.status(500).json({
                  message: "Unable to send OTP. Please try again.",
                });
              }
            }
          );
        }
      );
    }
  );
});


/* ===========================
   VERIFY OTP
=========================== */

app.post("/api/forgot-password/verify-otp", (req, res) => {
  const email = req.body.email?.trim().toLowerCase();
  const otp = String(req.body.otp || "");

  if (!email || !/^\d{6}$/.test(otp)) {
    return res.status(400).json({
      message: "Enter a valid 6-digit OTP",
    });
  }

  const otpHash = crypto
    .createHash("sha256")
    .update(otp)
    .digest("hex");

  db.query(
    `SELECT * FROM password_reset_otps
 WHERE email = ?
 AND expires_at > NOW()
 AND otp_hash != ''`,
    [email],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database Error",
        });
      }

      if (result.length === 0) {
        return res.status(400).json({
          message: "OTP expired or invalid. Request a new OTP.",
        });
      }

      const record = result[0];

      if (record.attempts >= 5) {
        return res.status(429).json({
          message: "Too many incorrect attempts. Request a new OTP.",
        });
      }

      if (record.otp_hash !== otpHash) {
        db.query(
          "UPDATE password_reset_otps SET attempts = attempts + 1 WHERE email = ?",
          [email]
        );

        return res.status(400).json({
          message: "Incorrect OTP",
        });
      }

      const resetToken = crypto.randomBytes(32).toString("hex");

      const resetTokenHash = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

      db.query(
        `UPDATE password_reset_otps
         SET reset_token_hash = ?,
             reset_token_expires_at = DATE_ADD(NOW(), INTERVAL 10 MINUTE),
             otp_hash = ''
         WHERE email = ?`,
        [resetTokenHash, email],
        (err) => {
          if (err) {
            return res.status(500).json({
              message: "Verification failed",
            });
          }

          res.json({
            message: "Email verified successfully",
            resetToken,
          });
        }
      );
    }
  );
});


/* ===========================
   RESET PASSWORD
=========================== */

app.post("/api/forgot-password/reset", async (req, res) => {
  const email = req.body.email?.trim().toLowerCase();
  const { resetToken, newPassword } = req.body;

  if (!email || !resetToken || !newPassword) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  if (newPassword.length < 8) {
    return res.status(400).json({
      message: "Password must contain at least 8 characters",
    });
  }

  const resetTokenHash = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  db.query(
    `SELECT * FROM password_reset_otps
     WHERE email = ?
     AND reset_token_hash = ?
     AND reset_token_expires_at > NOW()`,
    [email, resetTokenHash],
    async (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database Error",
        });
      }

      if (result.length === 0) {
        return res.status(400).json({
          message: "Verification expired. Please verify your email again.",
        });
      }

      try {
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        db.query(
          "UPDATE users SET password = ? WHERE email = ?",
          [hashedPassword, email],
          (err) => {
            if (err) {
              return res.status(500).json({
                message: "Error updating password",
              });
            }

            db.query(
              "DELETE FROM password_reset_otps WHERE email = ?",
              [email]
            );

            res.json({
              message: "Password reset successfully. Please login.",
            });
          }
        );
      } catch (error) {
        console.error(error);

        res.status(500).json({
          message: "Server Error",
        });
      }
    }
  );
});

app.post("/api/wishlist", (req, res) => {
  const { user_id, product_id } = req.body;

  // Check if already exists
  const checkSql =
    "SELECT * FROM wishlist WHERE user_id = ? AND product_id = ?";

  db.query(checkSql, [user_id, product_id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    if (result.length > 0) {
      return res.json({
        message: "Already in wishlist",
      });
    }

    const sql =
      "INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)";

    db.query(sql, [user_id, product_id], (err2) => {
      if (err2) {
        return res.status(500).json({
          message: "Database Error",
        });
      }

      res.json({
        message: "Added to wishlist",
      });
    });
  });
});
app.get("/api/wishlist/:userId", (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT
      wishlist.id,
      products.*
    FROM wishlist
    JOIN products
      ON wishlist.product_id = products.id
    WHERE wishlist.user_id = ?
    ORDER BY wishlist.id DESC
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(result);
  });
});
app.delete("/api/wishlist/:userId/:productId", (req, res) => {
  const { userId, productId } = req.params;

  const sql =
    "DELETE FROM wishlist WHERE user_id = ? AND product_id = ?";

  db.query(sql, [userId, productId], (err) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json({
      message: "Removed from wishlist",
    });
  });
});
app.listen(5000, () => {
  console.log("✅ Server running on port 5000");
});
