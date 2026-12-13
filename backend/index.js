const http = require("http");

function getHealthStatus() {
  return { status: "ok", service: "backend" };
}

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(getHealthStatus()));
});

if (require.main === module) {
  server.listen(3000, () => console.log("Backend running on port 3000"));
}

module.exports = { getHealthStatus };
