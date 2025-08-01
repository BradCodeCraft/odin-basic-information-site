import { createServer } from "node:http";
import fs from "node:fs";
import path from "node:path";

const server = createServer();

server.on("request", (req, res) => {
  let fileName = "";
  const contentType = "text/html";

  switch (req.url) {
    case "/":
    case "/index":
      fileName = "index.html";
      break;
    case "/about":
      fileName = "about.html";
      break;
    case "/contact-me":
      fileName = "contact-me.html";
      break;
    default:
      fileName = "404.html";
      res.statusCode = 404;
      break;
  }

  fs.readFile(
    path.join(process.cwd(), "/pages/", fileName),
    { encoding: "utf8" },
    (err, data) => {
      if (err) {
        console.error(err);
        return;
      }
      res.writeHead(fileName === "404.html" ? 404 : 200, {
        "content-type": contentType,
      });
      res.end(data);
    },
  );
});

server.listen(8000, "localhost", () => {
  console.log(`Server started at localhost:8000`);
});
