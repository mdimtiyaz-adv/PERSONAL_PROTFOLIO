import { createServer } from "node:http";

const receivedEmails = [];

function sendJson(response, status, payload) {
  response.writeHead(status, { "Content-Type": "application/json" });
  response.end(JSON.stringify(payload));
}

const server = createServer((request, response) => {
  const url = new URL(request.url ?? "/", "http://127.0.0.1:7071");

  if (request.method === "GET" && url.pathname === "/health") {
    sendJson(response, 200, { status: "ok" });
    return;
  }

  if (request.method === "GET" && url.pathname === "/stats") {
    sendJson(response, 200, {
      count: receivedEmails.length,
      messages: receivedEmails,
    });
    return;
  }

  if (request.method === "POST" && url.pathname === "/reset") {
    receivedEmails.length = 0;
    sendJson(response, 200, { status: "reset" });
    return;
  }

  if (request.method !== "POST" || url.pathname !== "/emails") {
    sendJson(response, 404, { error: "Not found." });
    return;
  }

  const chunks = [];
  request.on("data", (chunk) => chunks.push(chunk));
  request.on("end", () => {
    try {
      receivedEmails.push(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      setTimeout(() => sendJson(response, 200, { id: "local-test-email" }), 350);
    } catch {
      sendJson(response, 400, { error: "Invalid JSON." });
    }
  });
});

server.listen(7071, "127.0.0.1");
