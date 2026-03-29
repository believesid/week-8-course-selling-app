const mongoose = require("mongoose");
const Schema = mongoose.Schema;
console.log("connected to mongoose");
mongoose.connect("mongodb://100xdevs:U2464fiJBgkX2Nmk@ac-cfq6qnv-shard-00-00.vgjqkdu.mongodb.net:27017,ac-cfq6qnv-shard-00-01.vgjqkdu.mongodb.net:27017,ac-cfq6qnv-shard-00-02.vgjqkdu.mongodb.net:27017/course-app-db?ssl=true&replicaSet=atlas-uwa625-shard-0&authSource=admin&retryWrites=true&w=majority");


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