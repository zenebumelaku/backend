const express = require("express");
const router = express.Router();
const { getMessages, addMessage } = require("../db");

router.get("/messages", (req, res) => {
  res.render("index", { messages: getMessages() });
});

router.post("/messages", (req, res) => {
  const { text, user } = req.body;
  addMessage(text, user);
  res.redirect("/messages");
});

module.exports = router;