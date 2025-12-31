import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});


const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; 
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username = ?",
    [username],
    (err, results) => {
      if (err || results.length === 0) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const user = results[0];
      if (password !== user.password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      res.json({ token });
    }
  );
});


app.post("/api/transactions", authMiddleware, (req, res) => {
  const { amount, type, category, date } = req.body;

  db.query(
    "INSERT INTO transactions (user_id, amount, type, category, date) VALUES (?, ?, ?, ?, ?)",
    [req.user.id, amount, type, category, date],
    () => {
      res.json({ message: "Transaction added" });
    }
  );
});


app.get("/api/transactions", authMiddleware, (req, res) => {
  const { category, type } = req.query;

  let query = "SELECT * FROM transactions WHERE user_id = ?";
  const params = [req.user.id];

  if (category) {
    query += " AND category = ?";
    params.push(category);
  }

  if (type) {
    query += " AND type = ?";
    params.push(type);
  }

  db.query(query, params, (err, results) => {
    res.json(results);
  });
});

app.get("/api/finance/summary", authMiddleware, (req, res) => {
  db.query(
    `
    SELECT
      SUM(CASE WHEN type='credit' THEN amount ELSE 0 END) AS totalCredit,
      SUM(CASE WHEN type='debit' THEN amount ELSE 0 END) AS totalDebit
    FROM transactions
    WHERE user_id = ?
    `,
    [req.user.id],
    (err, result) => {
      const credit = result[0].totalCredit || 0;
      const debit = result[0].totalDebit || 0;

      res.json({
        totalCredit: credit,
        totalDebit: debit,
        balance: credit - debit,
      });
    }
  );
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
