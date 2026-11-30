const express = require("express");
const { readData, writeData } = require("../utils/jsonStore");

const router = express.Router();

router.get("/", (req, res) => {
  const bookings = readData("bookings.json");
  res.json(bookings);
});

router.post("/", (req, res) => {
  const { roomId, clubName, date, startTime, endTime, purpose } = req.body;

  if (!roomId || !clubName || !date || !startTime || !endTime) {
    return res.status(400).json({
      error: "roomId, clubName, date, startTime and endTime are required",
    });
  }

  const rooms = readData("rooms.json");
  const room = rooms.find((r) => r.id === roomId);
  if (!room) {
    return res.status(400).json({ error: "That room does not exist" });
  }

  if (endTime <= startTime) {
    return res.status(400).json({ error: "End time must be after start time" });
  }

  const bookings = readData("bookings.json");

  for (const existing of bookings) {
    if (
      existing.roomId === roomId &&
      existing.date === date &&
      startTime < existing.endTime &&
      endTime > existing.startTime
    ) {
      return res.status(409).json({
        error: "That room is already booked for an overlapping time",
      });
    }
  }

  let newId = Date.now();
  while (bookings.some((b) => b.id === newId.toString())) {
    newId = newId + 1;
  }

  const newBooking = {
    id: newId.toString(),
    roomId: roomId,
    clubName: clubName,
    date: date,
    startTime: startTime,
    endTime: endTime,
    purpose: purpose || "",
  };

  bookings.push(newBooking);
  writeData("bookings.json", bookings);

  res.status(201).json(newBooking);
});

router.delete("/:id", (req, res) => {
  const bookings = readData("bookings.json");
  const remaining = bookings.filter((b) => b.id !== req.params.id);

  if (remaining.length === bookings.length) {
    return res.status(404).json({ error: "Booking not found" });
  }

  writeData("bookings.json", remaining);
  res.json({ message: "Booking deleted" });
});

module.exports = router;