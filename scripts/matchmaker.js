// scripts/matchmaker.js
const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer();
const io = new Server(server, {
  cors: { origin: process.env.APP_ORIGIN || "http://localhost:3000", credentials: true },
});

let queue = [];

io.on("connection", (socket) => {
  socket.on("joinQueue", (payload) => {
    socket.data.userId = payload?.userId || socket.id;
    queue.push(socket);
    if (queue.length >= 2) {
      const a = queue.shift();
      const b = queue.shift();
      const roomId = `room:${a.data.userId}:${b.data.userId}:${Date.now()}`;
      a.join(roomId);
      b.join(roomId);
      a.emit("matchFound", { roomId, opponent: b.data.userId });
      b.emit("matchFound", { roomId, opponent: a.data.userId });
    }
  });

  socket.on("leaveQueue", () => {
    queue = queue.filter((s) => s.id !== socket.id);
  });

  socket.on("disconnect", () => {
    queue = queue.filter((s) => s.id !== socket.id);
  });
});

const PORT = process.env.MM_PORT || 4000;
server.listen(PORT, () => console.log("Matchmaker on", PORT));