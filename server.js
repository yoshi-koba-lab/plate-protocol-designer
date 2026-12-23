// Tiny static file server for previewing index.html and tests.html. Not required for using the app.
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 8765;

http.createServer((req, res) => {
  const name = req.url.split("?")[0].slice(1) || "index.html";
  // Only the pages in this folder: nothing outside it, no saved designs, no .git.
  if (!/^\w[\w.-]*\.html$/.test(name)) { res.writeHead(404); res.end("not found"); return; }
  fs.readFile(path.join(__dirname, name), (err, data) => {
    if (err) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(data);
  });
}).listen(PORT, "127.0.0.1", () => console.log("listening on " + PORT));
