
const {Router} = require("express");
const { userModel, courseModel, purchaseModel } = require("../db");
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const  { JWT_USER_PASSWORD } = require("../config");
const {userMiddleware} = require("../middlewares/user");

const userRouter = Router();
// Router.use(express.json()); // it makes sure that the body is read as json body
userRouter.post("/signup", async function(req,res){
   const {email, password, firstname, lastname} = req.body;
   //hash the raw password using bcrypt algo. so that it doesn't get stored as raw in database.
   const hashedPassword = bcrypt.hash(password,10)
   //put it inside try catch block bcoz it might throw error sometimes
   try{
    await userModel.create({
       email: email,
       password: hashedPassword,
       firstname:firstname,
       lastname:lastname
    })
} catch(e){
    console.log("An error occurred");
}

res.json({
    message: "Signup successful"
})
    
    //push these things into the database

    
});

//async await used here returns a promise. Why we used it? used here because database is far from the developer machine (eg: mumbai, newWork etc)
userRouter.post("/signin", async function(req,res){   
    const {email, password} = req.body;
    const user = await userModel.findOne({
          email: email,
          password: password
    });
   console.log("before");
    if(user){
        const token = jwt.sign({
            id: user._id
        }, JWT_USER_PASSWORD);

        res.json({
        token: token
    })
    console.log("after");
} else{
    res.status(403).json({
        message: "Incorrect credentials"
    })
}
    
});

userRouter.post("/purchases",userMiddleware, async function(req,res){
    const userId = req.userId;
    const purchases = await purchaseModel.find({
          userId,
    });

    let purchasedCourseIds = [];
    for(let i = 0; i<purchases.length; i++){
        purchasedCourseIds.push(purchases[i].courseId)
    }

    const coursesData = await courseModel.find({
        _id: { $in: purchasedCourseIds}
    })
     res.json({
        purchases,
        coursesData
     })
});


module.exports = {userRouter : userRouter};