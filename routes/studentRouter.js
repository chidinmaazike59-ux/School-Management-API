const { createStudent } = require("../Controller/studentController")


const router = require ("express").Router()
router.post("/student/:id",createStudent)

module.exports = router 