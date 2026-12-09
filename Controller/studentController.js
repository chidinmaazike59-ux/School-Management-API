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
  passWord: req.body.passWord

        }

        const student = await studentModel.create(data)
        // await courseModel.push(student)
        // await courseModel.save()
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

    