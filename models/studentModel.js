const mongoose = require("mongoose");

const studentSchema = mongoose.Schema({
  firstName: { type: String, required: [true, "Field is necessary"] },
  lastName: { type: String, required: [true, "Field is necessary"] },
  email: {
    type: String,
    required: [true, "Field is necessary"],
    unique: [true, "email has been used"],
  },
  phoneNumber: { type: String, required: [true, "Field is necessary"] },
  passWord: { type: String, required: [true, "Field is necessary"] },
  registeredCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: "course" }],
});

const studentModel = mongoose.model("studentsInfo", studentSchema);
module.exports = studentModel;
