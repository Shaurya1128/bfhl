import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const EMAIL = "YOUR_CHITKARA_EMAIL";

// ================= GET /health =================
app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
});

// ================= POST /bfhl =================
app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;
    const keys = Object.keys(body);

    // validation
    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        error: "Only one key allowed"
      });
    }

    const key = keys[0];
    const value = body[key];
    let result;

    // ---------- Fibonacci ----------
    if (key === "fibonacci") {
      let n = value;
      let fib = [0, 1];
      for (let i = 2; i < n; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
      }
      result = fib.slice(0, n);
    }

    // ---------- Prime ----------
    else if (key === "prime") {
      result = value.filter(num => {
        if (num < 2) return false;
        for (let i = 2; i <= Math.sqrt(num); i++) {
          if (num % i === 0) return false;
        }
        return true;
      });
    }

    // ---------- HCF ----------
    else if (key === "hcf") {
      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      result = value.reduce((a, b) => gcd(a, b));
    }

    // ---------- LCM ----------
    else if (key === "lcm") {
      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      const lcm = (a, b) => (a * b) / gcd(a, b);
      result = value.reduce((a, b) => lcm(a, b));
    }

    // ---------- AI ----------
    else if (key === "AI") {
      const response = await axios.post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + process.env.GEMINI_KEY,
        {
          contents: [{ parts: [{ text: value }] }]
        }
      );
      result = response.data.candidates[0].content.parts[0].text.split(" ")[0];
    }

    else {
      return res.status(400).json({
        is_success: false,
        error: "Invalid key"
      });
    }

    res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data: result
    });

  } catch (err) {
    res.status(500).json({
      is_success: false,
      error: "Server error"
    });
  }
});

// ================= SERVER =================
app.listen(3000, () => {
  console.log("Server running on port 3000");
});