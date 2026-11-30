const express = require("express");
const { readData } = require("../utils/jsonStore");

const router = express.Router();

router.get("/", (req, res) => {
  const rooms = readData("rooms.json");
  res.json(rooms);
});

router.get("/:id", (req, res) => {
  const rooms = readData("rooms.json");
  const room = rooms.find((r) => r.id === req.params.id);

  if (!room) {
    return res.status(404).json({ error: "Room not found" });
  }

  res.json(room);
});

module.exports = router;