const { createStudent,getAllStudents } = require("../Controller/studentController")


const router = require ("express").Router()
router.post("/student/:id",createStudent)
router.get("/student",getAllStudents)

module.exports = router 