const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3001; // Matches the URL used in your React .env

// --- MIDDLEWARE ---
app.use(express.json());

// CORS Configuration (Fixes the "Blocked by CORS" error)
const allowedOrigins = ["http://localhost:3000"];
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  }
}));

// --- ROUTES ---

// Fake Database (Array) for testing
let cards = [
  { id: 1, card_name: "Example Card", card_pic: "https://via.placeholder.com/150" }
];

// GET /allcards
app.get("/allcards", (req, res) => {
  res.json(cards);
});

// POST /addcard
app.post("/addcard", (req, res) => {
  const newCard = { id: Date.now(), ...req.body };
  cards.push(newCard);
  res.json({ message: "Card added", card: newCard });
});

// PUT /updatecard/:id
app.put("/updatecard/:id", (req, res) => {
  const { id } = req.params;
  const index = cards.findIndex(c => c.id == id);
  if (index !== -1) {
    cards[index] = { ...cards[index], ...req.body };
    res.json({ message: "Card updated", card: cards[index] });
  } else {
    res.status(404).json({ message: "Card not found" });
  }
});

// DELETE /deletecard/:id
app.delete("/deletecard/:id", (req, res) => {
  const { id } = req.params;
  cards = cards.filter(c => c.id != id);
  res.json({ message: "Card deleted" });
});

// --- START SERVER ---
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});