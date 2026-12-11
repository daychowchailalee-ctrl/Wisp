const http = require("http");
const wisp = require("wisp-server-node");

const server = http.createServer((req, res) => {
  res.end("wisp ok");
});

server.on("upgrade", (req, socket, head) => {
  wisp.routeRequest(req, socket, head);
});

server.listen(process.env.PORT || 3000);
