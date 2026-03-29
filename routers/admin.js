// const express = require("express");
// const Router = express.Router;

const {Router} = require("express"); //destructuring
const adminRouter = Router();
const {adminModel} = require("../db");
const {courseModel} = require("../db");
const {JWT_ADMIN_PASSWORD} = require("../config");
const { adminMiddleware } = require("../middlewares/admin");

adminRouter.post("/signup", async function(req,res){
    const { email, password, firstName, lastName } = req.body; // TODO: adding zod validation
    // TODO: hash the password so plaintext is not stored in the DB
    
    const hashedPassword = await bcrypt.hash(password, 10);
    // TODO: Put inside a try catch block
    try {await adminModel.create({
        email: email,
        password: hashedPassword,
        firstName: firstName, 
        lastName: lastName
    })
} catch(e){
    res.json({
        message: "error detected"
    })
}
    
    res.json({
        message: "Signup succeeded"
    })
})



adminRouter.post("/signin", function(req,res){
      const {email,password} = req.body;
      const admin = adminModel.findOne({
        email: email,
        password: password
      })

      if(admin){
        const token = jwt.sign({
            id: admin._id
        }, JWT_ADMIN_PASSWORD)

        res.json({
          token : token
      });
      }
    else{
        res.send(403).json({
            message: "Invalid credentials"
        })
    }
      
      
})

adminRouter.post("/course", adminMiddleware, async function(req,res){
      const {title, description, imageUrl, price, adminId} = req.body;
      const course = await courseModel.create({
        title: title,
        description: description,
        imageUrl: imageUrl,
        price: price,
        creatorId: adminId
      })

      res.json({
        message: "Course created",
        courseId: course._id
      })
})

adminRouter.put("/course",adminMiddleware, async function(req,res){
      //if creator id true, admin id true
      
      const adminId = req.userId;
      const {title, description, imageUrl, price, courseId} = req.body;
      const course = await courseModel.updateOne({
        _id: courseId,
        creatorId: adminId
    }, {
        title: title,
        description: description,
        imageUrl: imageUrl,
        price: price,
        courseId: courseId
    })
     res.json({
        message: "Course updated",
        courseId: course._id
    }) 
}) 
   

adminRouter.get("/course/bulk",adminMiddleware, async function(req,res){
    const adminId = req.userId;

    const courses = await courseModel.find({
        creatorId: adminId
    })
    res.json({
        message: "course in bulk"
        
        
    })
})

module.exports = {
    adminRouter : adminRouter
}