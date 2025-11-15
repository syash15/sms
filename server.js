require('dotenv').config();
console.log("Loaded Mongo URL:", process.env.MONGO_URL);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// ✅ Correct CORS Setup
app.use(cors({
  origin: [
    "http://localhost:3000",                 // Local frontend
    "https://student-manage-sys.netlify.app" // Your Netlify site
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// ✅ MongoDB Connection (clean version)
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("MongoDB connection error:", err));


// ✅ Register your routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/students', require('./routes/students'));


// Root route
app.get("/", (req, res) => {
  res.send("Backend running successfully 🚀");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

