const mongoose = require("mongoose");

const teacherSchema = mongoose.Schema({
  fullname: {
    type: String,
    required: true,
  },
});

const teachersModel = mongoose.model("Teacher", teacherSchema);

module.exports = { teacherSchema, teachersModel };
