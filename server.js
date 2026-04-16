const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);

// WebSocket server
const wss = new WebSocket.Server({ server });

let clients = [];

// Khi Android kết nối
wss.on("connection", (ws, req) => {
  const ip = req.socket.remoteAddress;
  console.log("📱 Android connected:", ip);

  clients.push(ws);

  ws.on("close", () => {
    clients = clients.filter(c => c !== ws);
    console.log("❌ Disconnected:", ip);
  });
});


// ====== ROUTE WEB ======

// Trang chủ
app.get("/", (req, res) => {
  res.send(`
    <h2>🚀 Server đang chạy</h2>
    <p>📱 Client online: ${clients.length}</p>
    <a href="/ring">📳 Test rung</a><br>
    <a href="/audio">🔊 Test âm thanh</a>
  `);
});

// Rung
app.get("/ring", (req, res) => {
  clients.forEach(ws => {
    ws.send(JSON.stringify({ action: "ring" }));
  });
  res.send(`📳 Đã gửi lệnh rung (${clients.length} máy)`);
});

// Âm thanh
app.get("/audio", (req, res) => {
  clients.forEach(ws => {
    ws.send(JSON.stringify({ action: "audio" }));
  });
  res.send(`🔊 Đã gửi lệnh âm thanh (${clients.length} máy)`);
});

// Kiểm tra số máy
app.get("/clients", (req, res) => {
  res.json({
    online: clients.length
  });
});


// ====== CHẠY SERVER ======
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("🚀 Server running on port " + PORT);
});