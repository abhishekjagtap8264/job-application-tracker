require("dotenv").config();
require("./services/scheduler");
const {readEmails}=require("./services/gmailService");

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const Application = require("./models/Application");


const app = express();

const User=require("./models/User");

const bcrypt=require("bcrypt");

const jwt=require("jsonwebtoken");


app.use(cors());
app.use(express.json());


connectDB();

app.post("/register",async(req,res)=>{


const {name,email,password}=req.body;


const hashedPassword =
await bcrypt.hash(password,10);



const user=new User({

name,

email,

password:hashedPassword

});


await user.save();


res.json({

message:"User Created"

});


});

app.post("/sync-gmail",auth,async(req,res)=>{


try{


const user =
await User.findById(req.user.id);


await readEmails(
req.user.id,
user
);

return res.json({

message:"Gmail Synced"

});


}
catch(error){

res.status(500).json({

error:error.message

});

}


});

app.post("/login",async(req,res)=>{


const {email,password}=req.body;



const user=await User.findOne({email});



if(!user){

return res.status(401)
.json({

message:"User not found"

});

}



const match =
await bcrypt.compare(
password,
user.password
);



if(!match){

return res.status(401)
.json({

message:"Wrong password"

});

}



const token=jwt.sign(

{
id:user._id
},

"secretkey"

);



res.json({

token

});


});


app.get("/",(req,res)=>{

    res.send("Backend is working");

});



app.get("/applications", auth, async(req,res)=>{


    const jobs = await Application.find({
        userId:req.user.id
    });


    res.json(jobs);


});

app.post("/applications", auth, async(req,res)=>{


try{


const existingApplication =
await Application.findOne({

company:req.body.company,

role:req.body.role,

userId:req.user.id,


 
});



if(existingApplication){


existingApplication.status = req.body.status;


existingApplication.history.push({

status:req.body.status,

date:new Date()

});


await existingApplication.save();



return res.json({

message:"Application Status Updated"

});


}


const application = new Application({

company:req.body.company,

role:req.body.role,

status:req.body.status,


history:[

{

status:req.body.status,

date:new Date()


}

],


userId:req.user.id

});



await application.save();



res.json({

message:"New Application Added"

});



}


catch(error){


res.status(500).json({

error:error.message

});


}


});

app.put("/applications/:id", auth, async(req,res)=>{


try{


const updatedApplication =
await Application.findByIdAndUpdate(

req.params.id,

{

status:req.body.status,

$push:{

history:{

status:req.body.status,

date:new Date()

}

}
},

{

new:true

}

);



res.json(updatedApplication);


}


catch(error){


res.status(500).json({

error:error.message

});


}


});

function auth(req,res,next){


const token=req.headers.authorization;


if(!token){

return res.status(401).json({
message:"No token"
});

}


const decoded=jwt.verify(
token,
"secretkey"
);


req.user=decoded;


next();


}

app.get("/users", async(req,res)=>{

const users = await User.find();

res.json(users);

});

app.listen(5000,()=>{

    console.log("Server running on port 5000");

});

