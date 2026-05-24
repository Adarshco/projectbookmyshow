const express = require("express");
const router = express.Router();
const Ticket = require("./schema"); // Import the Ticket schema

// POST: Create a new booking
router.post("/booking", async (req, res) => {
  const { movie, slot, seats } = req.body;

  try {
    const myData = new Ticket({ movie, slot, seats });
    const saved = await myData.save();

    res.status(201).json({
      success: true,
      data: saved,
      message: "Booking successful!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      data: null,
      message: "Something went wrong! Please try again.",
    });
  }
});

// GET: Fetch last booking
router.get("/booking", async (req, res) => {
  try {
    const myData = await Ticket.find().sort({ _id: -1 }).limit(1);

    if (myData.length === 0) {
      res.status(404).json({
        success: false,
        data: null,
        message: "No previous booking found!",
      });
    } else {
      res.status(200).json({
        success: true,
        data: myData[0],
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      data: null,
      message: "Something went wrong! Please try again.",
    });
  }
});

module.exports = router;
