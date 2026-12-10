const { createScore, getAllScores } = require("../Controller/scoreController")

const router = require ("express").Router()
router.post("/score/:courseid/:studentid",createScore)
router.get("/score",getAllScores)






module.exports = router 