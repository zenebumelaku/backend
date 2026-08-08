const db = require("../db.js");

async function getCallById(req, res, next) {
  const { Id } = req.params;
  const call = await db.getCallById(Number(Id));

  if (!call) {
    return next(new Error("Call option not found"));
  }

  res.render("call", { call });
}

async function getAllCalls(req, res) {
  const calls = db.getAllCalls();
  res.render("calls", { calls });
}

module.exports = { getCallById, getAllCalls };
