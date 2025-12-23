const express = require ("express");
const { registerAPI } = require("../controllers/authController");

const router = express.Router();

router.post("/register",registerAPI);


module.exports = router;