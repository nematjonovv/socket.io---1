import { createServer } from "node:http";
import { Server } from "socket.io";
import express from "express";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const server = createServer(app);
const io = new Server(server);

let users = [];
app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "index.html"));
});

io.on("connection", (socket) => {
  socket.on("joined", (data) => {
    socket.username = data;
    users.push(data);
    io.emit("joined", users);
  });

  socket.on("message", (data) => {
    io.emit("message", data);
  });

  socket.on("disconnect", () => {
    users = users.filter((u) => u !== socket.username);

    io.emit("joined", users);
  });
});
server.listen(5000, () => {
  console.log("Server runnig at http://localhost:5000");
});
