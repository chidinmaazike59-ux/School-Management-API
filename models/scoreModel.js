const mongoose = require("mongoose");

const scoreSchema = mongoose.Schema({
  student: [{ type: mongoose.Schema.Types.ObjectId, ref: "studentsInfo" }],
  course: [{ type: mongoose.Schema.Types.ObjectId, ref: "course" }],
  caScore: {
    type: Number,
    required: [true, "Field is necessary"],
    max:30,
    min:5
  },
  examinationScore: { type: Number, required: [true, "Field is necessary"],max:70,min:10 },
  totalScore: { type: Number, default: 0}
})

scoreSchema.pre("save",function(next){
this.totalScore = this.caScore+this.examinationScore
next
}

)
const scoreModel = mongoose.model("score", scoreSchema);
module.exports = scoreModel;