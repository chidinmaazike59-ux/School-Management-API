const dotenv = require("dotenv")
dotenv.config()
const express = require("express");
const app = express();
const PORT = 6000;
require("./db");

app.listen(PORT, () => {
  console.log(`App is running on port ${PORT}`);
});
