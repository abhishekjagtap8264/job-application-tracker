const mongoose=require("mongoose");


const UserSchema=new mongoose.Schema({

name:String,

email:String,

password:String,

gmailToken:{
    access_token:String,
    refresh_token:String,
    scope:String,
    token_type:String,
    expiry_date:Number
},

lastSync:{
    type:Date,
    default:null
}

});


module.exports=mongoose.model(
"User",
UserSchema
);