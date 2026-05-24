const mongoose = require("mongoose");

// Schema for storing movie booking details
const TicketSchema = new mongoose.Schema({
  movie: { type: String, required: true },
  slot: { type: String, required: true },
  seats: {
    A1: { type: Number, default: 0 },
    A2: { type: Number, default: 0 },
    A3: { type: Number, default: 0 },
    A4: { type: Number, default: 0 },
    D1: { type: Number, default: 0 },
    D2: { type: Number, default: 0 },
  },
});

// Register schema with Mongoose model
const Ticket = mongoose.model("Ticket", TicketSchema);

module.exports = Ticket;
