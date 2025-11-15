const express = require("express")
const mongoose = require("mongoose")
require("dotenv").config();
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI,{
    dbName:"nosqltest"
})
.then(()=>console.log("db connected"))
.catch(err => console.log("error", err))


app.use((req,res,next)=>{
    console.log("body", req.body)
    next()
})

app.use("/api/test", require("./routes/testRoute"))
app.listen(8000, ()=>console.log("server running on port 8000"))