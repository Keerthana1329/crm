const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const registerAPI = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const emailCheck = await userModel.findOne({ email });

    if (emailCheck) {
      return res.status(400).json({ message: "User account already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
      role
    });

    await newUser.save();

    res.status(201).json({ message: "User Account Created Successfully" });

  } catch (err) {
    res.status(500).json({ message: "Registration Failed", error: err.message });
  }
};

module.exports = { registerAPI };
