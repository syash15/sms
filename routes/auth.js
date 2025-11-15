const express = require('express');
const router = express.Router();
const User = require('../models/User'); // assuming you have a User model for registration


// Register Route
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Hash the password before saving it
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,  // Store the hashed password
    });

    await user.save();
    res.status(201).send('User registered successfully');
  } catch (error) {
    res.status(500).send('Error registering user: ' + error.message);
  }
});


const bcrypt = require('bcryptjs');  // Import bcrypt

// Login Route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).send('User not found');
    }

    // Compare the provided password with the hashed password stored in the DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).send('Incorrect password');
    }

    res.status(200).send('Login successful');
  } catch (error) {
    res.status(500).send('Error logging in: ' + error.message);
  }
});


module.exports = router;
