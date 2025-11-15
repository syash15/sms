const express = require('express');
const router = express.Router();
const User = require('../models/User'); // assuming you have a User model for registration

// Register Route
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const user = new User({
      name,
      email,
      password
    });
    await user.save();
    res.status(201).send('User registered successfully');
  } catch (error) {
    res.status(500).send('Error registering user: ' + error.message);
  }
});

// Login Route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).send('User not found');
    }

    if (user.password !== password) { // In a real app, hash passwords and compare them securely!
      return res.status(400).send('Incorrect password');
    }

    res.status(200).send('Login successful');
  } catch (error) {
    res.status(500).send('Error logging in user: ' + error.message);
  }
});

module.exports = router;
