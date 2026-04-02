const User = require("../models/User");
const Driver = require("../models/Driver");
const Ride = require("../models/Ride");

module.exports = (io) => {

  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    // Register User
    socket.on("register_user", async (name) => {
      const user = await User.create({
        name,
        socketId: socket.id
      });

      socket.userId = user._id;
      console.log("User registered:", name);
    });

    // Register Driver
    socket.on("register_driver", async (name) => {
      const driver = await Driver.create({
        name,
        socketId: socket.id
      });

      socket.driverId = driver._id;
      console.log("Driver registered:", name);
    });

    // Request Ride
    socket.on("request_ride", async ({ pickup, drop }) => {
      const ride = await Ride.create({
        userId: socket.userId,
        pickup,
        drop
      });

      const drivers = await Driver.find({ isAvailable: true });

      drivers.forEach(driver => {
        io.to(driver.socketId).emit("new_ride", ride);
      });

      console.log("Ride requested:", ride._id);
    });

    // Accept Ride
    socket.on("accept_ride", async ({ rideId }) => {
      const ride = await Ride.findById(rideId);

      if (!ride || ride.status !== "pending") return;

      ride.status = "accepted";
      ride.driverId = socket.driverId;
      await ride.save();

      await Driver.findByIdAndUpdate(socket.driverId, {
        isAvailable: false
      });

      const user = await User.findById(ride.userId);

      io.to(user.socketId).emit("ride_accepted", ride);

      console.log("Ride accepted:", ride._id);
    });

    // Disconnect
    socket.on("disconnect", () => {
      console.log("Disconnected:", socket.id);
    });

  });

};