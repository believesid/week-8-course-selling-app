// you should always start with building backend first
const express = require("express");
const mongoose = require("mongoose");
const {userRouter} = require("./routers/user");
const {courseRouter} = require("./routers/course");
const {adminRouter} = require("./routers/admin");
// const jwt = require("jsonwebtoken");
// const mongo = require("mongoose");

const app = express();
app.use(express.json());

app.use("/api/v1/user", userRouter);
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/course", courseRouter);

//before starting the backend we should always check whether database is connected successfully or not.
// if not, it should immediately say database is not responding, fix it first.
async function main(){
    await mongoose.connect("process.env.MONGO_URL");
   
}
 app.listen(3000);
console.log("listening on port 3000");








