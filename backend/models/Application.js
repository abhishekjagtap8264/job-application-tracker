const mongoose = require("mongoose");


const ApplicationSchema = new mongoose.Schema({

company:{
    type:String,
    required:true
},

role:{
    type:String,
    required:true
},

status:{
    type:String,
    required:true
},


history:[

{
status:String,

date:{
type:Date,
default:Date.now
}

}

],


userId:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
}

});


module.exports = mongoose.model(
"Application",
ApplicationSchema
);