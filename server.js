import express from "express";
import path from "node:path";

const PORT = 8080;
const app = express();

app.route("/").get((req, res) => {
  res.sendFile(path.join(process.cwd(), "/pages/index.html"));
});

app.route("/about").get((req, res) => {
  res.sendFile(path.join(process.cwd(), "/pages/about.html"));
});

app.route("/contact-me").get((req, res) => {
  res.sendFile(path.join(process.cwd(), "/pages/contact-me.html"));
});

app.use((req, res, next) => {
  res.status(404).sendFile(path.join(process.cwd(), "/pages/404.html"));
});

app.listen(PORT, () => {
  console.log(`Server started at localhost:${PORT}`);
});
