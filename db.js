const mongoose = require("mongoose");
const Schema = mongoose.Schema;
console.log("connected to mongoose");
mongoose.connect("process.env.MONGO_URL");


const ObjectId = mongoose.Types.ObjectId;

const adminSchema = Schema({
      email: {type: String, unique: true},
      password: String,
      firstname: String,
      lastname: String
});
const userSchema = Schema({
     email : {type: String, unique: true},
     password : String,
     firstName: String,
     lastName: String
});

const courseSchema = Schema ({
      title: String,
      description: String,
      price: Number,
      imageUrl: String,
      creatorId: ObjectId
});

const purchaseSchema = Schema({
      userId: ObjectId,
      courseId: ObjectId
});

const adminModel = mongoose.model("admin", adminSchema);
const userModel = mongoose.model("user", userSchema);
const courseModel = mongoose.model("course", courseSchema);
const purchaseModel = mongoose.model("purchase", purchaseSchema);

module.exports = {
      adminModel,
      userModel,
      courseModel,
      purchaseModel
}