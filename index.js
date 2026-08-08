const express = require("express");
const app = express();
const homeRouter = require("./routes/home");
const messagesRouter = require("./routes/index");

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use("/", homeRouter);
app.use("/", messagesRouter);

app.use((req, res) => {
  res.status(404).render("404");
});

app.use((err, req, res, next) => {
  res.status(500).send(err.message);
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
