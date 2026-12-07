const mongoose = require("mongoose");
const {teacherSchema} = require("./teachers");

const coursesModel = mongoose.model("Course", {
  title: {
    type: String,
    required: true,
  },
  teacher: teacherSchema,
});

module.exports = coursesModel;
