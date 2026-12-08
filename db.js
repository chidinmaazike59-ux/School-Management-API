const mongoose = require ("mongoose")
const databaseurl = process.env.databaseurl
mongoose.connect(databaseurl).then(()=>{console.log("Database connected succesfully")}).catch((err)=>{"Database connection failed"+err})