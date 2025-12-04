const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  name:
  {
    type: String,
    required: true
  },
  grade:
  {
    type: Number,
    required: true
  },
  roomNumber: String,
  teacherName: String,
});

module.exports = mongoose.model("Class", classSchema);
