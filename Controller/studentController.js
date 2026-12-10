const studentModel = require("../models/studentModel")
const courseModel = require("../models/courseModel")
exports.createStudent = async (req,res) => {
    try {
      const id = req.params.id
      const course = await courseModel.findById(id)
      if(!course){
        return res.status(404).json({
          message:"Course not found"
        })
      }
    
        const data = {
          firstName: req.body.firstName,
  lastName: req.body.lastName,
  email: req.body.email,
  phoneNumber: req.body.phoneNumber,
  passWord: req.body.passWord,
  registeredCourses: [course._id]

        }

        const student = await studentModel.create(data)
        // In your createStudent controller:
  student.registeredCourses.push(course._id);
  await student.save();
        res.status(201).json({
            message:"Student created succesfully",
            data: student
        })
    } catch (error) {
        res.status(500).json({
            message:"Something went wrong",
            error: error.message
        })

      }
}

exports.getAllStudents = async(req,res) =>{
        try {
          const students = await studentModel.find().populate("registeredCourses")
          res.status(200).json({
            message:"Students retrieved successfully",
            data: students
          })
          
        } catch (error) {
          res.status(500).json({
      message:"Something went wrong",
      error: error.message
        })


    }
  }