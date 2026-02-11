const mongoose = require("mongoose");

// Define the schema for user authentication
const userSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ["ambulance", "hospital"], // Only allow these two roles
    required: true,
  },
  username: {
    type: String,
    required: true,
    unique: true, // No two users can have the same username
  },
  passwordHash: {
    type: String,
    required: true, // Store hashed version of password
  },
});

module.exports = mongoose.model("User", userSchema);
