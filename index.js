const dotenv = require("dotenv")

dotenv.config()

const express = require("express");

const app = express();

const courseRouter = require("./routes/courseRouter")
const studentRouter = require("./routes/studentRouter")
const scoreRouter = require("./routes/scoreRouter")

app.use(express.json())
const PORT = 6000;

require("./db");
app.use(courseRouter)
app.use(studentRouter)
app.use(scoreRouter)























































app.listen(PORT, () => {
  console.log(`App is running on port ${PORT}`);
});
