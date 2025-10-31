import express from "express";
import cors from "cors";

const app = express();

// ⚡ Allow ALL origins temporarily (for dev only)
app.use(cors());
app.use(express.json());

// Dummy API for market data
app.get("/api/market-data", (req, res) => {
  const prices = [];
  const now = Date.now();

  for (let i = 0; i < 10; i++) {
    prices.push({
      time: new Date(now - (10 - i) * 60000).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      price: 16500 + Math.floor(Math.random() * 100 - 50),
    });
  }

  res.json(prices);
});

const PORT = 5000;
app.listen(PORT, () =>
  console.log(`✅ API running and accessible at: http://localhost:${PORT}`)
);
