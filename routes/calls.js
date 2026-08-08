const express = require("express");
const router = express.Router();
const { getCallById, getAllCalls } = require("../controllers/callcontroller");

router.get("/calls", getAllCalls);
router.get("/calls/:Id", getCallById);

module.exports = router;
