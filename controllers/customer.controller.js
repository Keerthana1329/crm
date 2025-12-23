const customerModel = require("../models/customer.model");
const userModel = require("../models/user.model");
//create 
const createCustomer = async (req, res) => {
  try {
    const { userId, customer_name, status, number } = req.body;

    if (!userId || !customer_name || !number) {
      return res.status(400).json({ message: "All fields are required" });
    }
//checkuser
    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const newCustomer = new customerModel({customer_name,number,status,created_by: userId,});

    await newCustomer.save();

    res.status(201).json({message: "Customer created successfully"});
  } catch (err) {
    res.status(500).json({ message: "Failed to create customer" });
  }
};

//getcustomer
const allCustomers = async (req, res) => {
  try {
    const customers = await customerModel.find()
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch customers" });
  }
};

module.exports = { createCustomer, allCustomers };
