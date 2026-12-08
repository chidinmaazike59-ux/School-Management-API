const mongoose = require("mongoose");

const courseSchema = mongoose.Schema({
  courseTitle: { type: String, required: [true, "Field is necessary"] },
  courseCode: { type: String, required: [true, "Field is necessary"] },
  desciption: {
    type: String,
    required: [true, "Field is necessary"]
  },
  registeredStudent: [{ type: mongoose.Schema.Types.ObjectId, ref: "studentsInfo" }],
});

const courseModel = mongoose.model("course", courseSchema);
module.exports = courseModel;