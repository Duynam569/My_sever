const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);

// WebSocket server
const wss = new WebSocket.Server({ server });

let clients = [];

wss.on("connection", (ws) => {
  console.log("📱 Android connected");
  clients.push(ws);

  ws.on("close", () => {
    clients = clients.filter(c => c !== ws);
    console.log("❌ Disconnected");
  });
});

// API test rung
app.get("/ring", (req, res) => {
  clients.forEach(ws => {
    ws.send(JSON.stringify({ action: "ring" }));
  });
  res.send("📳 Sent ring");
});

// API test âm thanh
app.get("/audio", (req, res) => {
  clients.forEach(ws => {
    ws.send(JSON.stringify({ action: "audio" }));
  });
  res.send("🔊 Sent audio");
});

// PORT cực kỳ quan trọng
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("🚀 Server running on port " + PORT);
});