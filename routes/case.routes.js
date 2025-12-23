const express = require("express");
const { createCase, getCase, updateCase } = require("../controllers/case.controller");
const router = express.Router();

// 8081/case/create-case
router.post("/create-case",createCase);
// 8081/case
router.get("/",getCase);
// 8081/case/id
router.put("/:id",updateCase);

module.exports = router;