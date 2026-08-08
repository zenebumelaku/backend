const express = require("express");
const router = express.Router();
const { getAuthorById } = require("../controllers/authcontroller");

router.get("/users/:Id", getAuthorById);
module.exports = router;
