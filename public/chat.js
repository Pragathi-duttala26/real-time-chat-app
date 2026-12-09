const socket = io();

const joinForm = document.getElementById("join-form");
const messageForm = document.getElementById("message-form");
const messages = document.getElementById("messages");
const messageInput = document.getElementById("message");

let currentUser = null;

joinForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const room = document.getElementById("room").value.trim();

    if (!username || !room) return;

    currentUser = { username, room };

    socket.emit("join", currentUser);

    document.getElementById("login").hidden = true;
    document.getElementById("chat").hidden = false;
    document.getElementById("room-name").textContent = "Room: " + room;
});

socket.on("connect", () => {
    if (currentUser) {
        socket.emit("join", currentUser);
    }
});

messageForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = messageInput.value.trim();

    if (text) {
        socket.emit("message", text);
        messageInput.value = "";
        messageInput.focus();
    }
});

socket.on("message", (data) => {
    const message = document.createElement("div");
    message.className = "message";

    const sender = document.createElement("strong");
    sender.textContent = data.username + " | " + data.time;

    const content = document.createElement("p");
    content.textContent = data.text;

    message.appendChild(sender);
    message.appendChild(content);
    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;
});

socket.on("notification", (text) => {
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.textContent = text;

    messages.appendChild(notification);
    messages.scrollTop = messages.scrollHeight;
});



socket.on("users", (users) => {
    const list = document.getElementById("users");
    list.replaceChildren();

    users.forEach((username) => {
        const item = document.createElement("li");
        item.textContent = username;
        list.appendChild(item);
	document.querySelector(".sidebar h3").textContent = "Online Users (" + users.length + ")";
    });
});
