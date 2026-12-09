const { createCourse, getAllCourses } = require("../Controller/courseController")

const router = require ("express").Router()
router.post("/course",createCourse)
router.get("/course",getAllCourses)






module.exports = router 