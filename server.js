const express = require("express");
const app = express();

// Render menyediakan PORT environment variable
const PORT = process.env.PORT || 3000;

const http = require("http").createServer(app);
const io = require("socket.io")(http, {
    cors: {
        origin: "*"
    }
});

// file public (frontend)
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("pesan", (data) => {
        io.emit("pesan", data);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

http.listen(PORT, () => {
    console.log("Server running on port", PORT);
});