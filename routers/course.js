
const {Router} = require("express");
const { userMiddleware } = require("../middlewares/user");
const { purchaseModel } = require("../db");
const courseRouter = Router();

courseRouter.post("/purchase",userMiddleware, async function(req,res){
     const userId = req.userId;
     const courseId = req.body.courseId

     // should check that the user has actually paid the price
     await purchaseModel.find({
          userId,
          courseId
     })
      res.json({
           message: "course purchased"
      })
});

courseRouter.get("/preview", async function(req,res){
     const courses = await courseModel.find({});
     res.json({
          courses
     })
});


module.exports = {courseRouter : courseRouter};