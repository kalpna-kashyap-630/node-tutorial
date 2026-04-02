const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
require("dotenv").config();

const connectDB = require("./config/db");
const rideSocket = require("./sockets/rideSocket");

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Socket setup
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// Use socket logic
rideSocket(io);

// Basic route
app.get("/", (req, res) => {
  res.send("Uber Clone Backend Running");
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});