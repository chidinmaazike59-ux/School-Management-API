const scoreModel = require("../models/scoreModel")
const courseModel = require("../models/courseModel")
const studentModel = require("../models/studentModel")

exports.createScore = async (req,res) => {
    try {
      const courseid = req.params.courseid
      const studentid = req.params.studentid

      const course = await courseModel.findById(courseid)
      const student = await studentModel.findById(studentid)
      if(!course||!student){
        return res.status(404).json({
          message:"Course or student not found"
        })

      }

      const scoreData = {
         student: student._id,
  course: course._id,
  caScore: req.body.caScore,
  examinationScore: req.body.examinationScore 
      }

      const score = await scoreModel.create(scoreData)
      res.status(201).json({
        message: "Score created successfully",
        data: score
      })
    }catch(error){
      res.status(500).json({
        message: "Something went wrong",
        error: error.message
      })
    }
}



exports.getAllScores = async (req,res) => {
  try {
    const scores = await scoreModel.find()
    .populate("student")
    .populate("course")
    res.status(200).json({
      message:"scores retrieved succesfully",
      data: scores
    })
  } catch (error) {
    res.status(500).json({
      message:"Something went wrong",
      error: error.message
    })
  }
}
