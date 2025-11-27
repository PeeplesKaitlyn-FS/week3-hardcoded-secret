const http = require("http");

const API_KEY = "12345-abcde-HARDCODED-SECRET";

function getSecretMessage() {
  return `Using hard-coded API key: ${API_KEY}`;
}

const hostname = "127.0.0.1";
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end(
    "Hard-coded secret example is running.\n" +
    getSecretMessage() + "\n"
  );
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});