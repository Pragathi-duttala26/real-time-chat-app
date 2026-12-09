const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

const users = new Map();

function updateUsers(room) {
    const onlineUsers = [...users.values()]
        .filter(user => user.room === room)
        .map(user => user.username);

    io.to(room).emit("users", onlineUsers);
}

io.on("connection", (socket) => {
    socket.on("join", (data) => {
        if (users.has(socket.id)) return;

        if (!data || typeof data.username !== "string" ||
            typeof data.room !== "string") return;

        const username = data.username.trim().slice(0, 30);
        const room = data.room.trim().slice(0, 30);

        if (!username || !room) return;

        users.set(socket.id, { username, room });
        socket.join(room);

        io.to(room).emit("notification", username + " joined the chat");
        updateUsers(room);
    });

    socket.on("message", (message) => {
        const user = users.get(socket.id);

        if (!user || typeof message !== "string") return;
        if (!message.trim()) return;

        io.to(user.room).emit("message", {
            username: user.username,
            text: message.trim().slice(0, 1000),
            time: new Date().toLocaleTimeString()
        });
    });

    socket.on("disconnect", () => {
        const user = users.get(socket.id);

        if (user) {
            users.delete(socket.id);
            io.to(user.room).emit(
                "notification",
                user.username + " left the chat"
            );
            updateUsers(user.room);
        }
    });
});

server.listen(3000, "127.0.0.1", () => {
    console.log("Server running at http://localhost:3000");
});
