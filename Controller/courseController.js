const courseModel = require('../models/courseModel');
exports.createCourse = async (req,res) => {
try {
  const data = {
     courseTitle: req.body.courseTitle,
  courseCode: req.body.courseCode,
  desciption: req.body.description
  }
  const course = await courseModel.create(data)
 
  res.status(201).json({
    message:"Course created succesfully",
    data: course
  })
} catch (error) {
  res.status(500).json({
    message:"Something went wrong",
    error: error.message
  })
  
}
}


exports.getAllCourses = async (req,res) => {
  try {
    const courses = await courseModel.find().populate("registeredStudent")
    res.status(200).json({
      message:"Courses retrieved succesfully",
      data: courses
    })
  } catch (error) {
    res.status(500).json({
      message:"Something went wrong",
      error: error.message
    })
  }
} 


