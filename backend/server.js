require("dotenv").config()
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const PORT= process.env.PORT || 2025
const corsOption=require("./config/corsOption")
const connDB=require("./config/connDB")
const classRoutes = require("./routes/classRoutes");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
connDB()
app.use(cors(corsOption))
app.use(express.json());
// app.use(express.static("public"))


app.use("/api/classes", classRoutes);
app.use("/api/students", studentRoutes);

mongoose.connection.once('open',()=>{
    console.log("connect to db success");
    app.listen(PORT, ()=>{
        console.log(`server runing on port ${PORT}`);
        
    })
})
mongoose.connection.on('error',(err)=>{
    console.log("****db error****");
    console.log(err);
})