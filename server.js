require('dotenv').config();
console.log("Loaded Mongo URL:", process.env.MONGO_URL);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();


// Middleware
app.use(cors());
app.use(express.json());

const cors = require('cors');
const express = require('express');


// Enable CORS for all domains (You can restrict it to only your Netlify domain)
app.use(cors({
  origin: 'http://localhost:3000', // Allow local frontend during development
}));

// OR if you want to allow multiple domains:
// app.use(cors({
//   origin: ['http://localhost:3000', 'https://your-netlify-site.netlify.app'],
// }));

// Add your routes and other middleware
app.get('/', (req, res) => {
  res.send('Hello World');
});

app.listen(5000, () => {
  console.log('Server is running on port 5000');
});


// MongoDB connection
mongoose.connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((error) => {
    console.error('MongoDB connection error:', error);
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/students', require('./routes/students'));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
