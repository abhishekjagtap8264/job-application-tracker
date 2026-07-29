const { parseJobEmail } = require("./aiParser");
const getEmailBody = require("../utils/getEmailBody");
const { authorize } = require("./gmailAuth");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Application = require("../models/Application");

const { google } = require("googleapis");
const fs = require("fs");
const readline = require("readline");

require("dotenv").config({
path: require("path").resolve(__dirname,"../.env")
});



const credentials =
JSON.parse(
fs.readFileSync("credentials.json")
);


const {client_secret, client_id, redirect_uris}
=
credentials.installed;





async function saveApplication(job,userId){

const existingApplication =
await Application.findOne({

company:job.company,

role:job.role,

userId:userId

});



if(existingApplication){


existingApplication.status = job.status;


existingApplication.history.push({

status:job.status,

date:new Date()

});


await existingApplication.save();


console.log("Application Updated");


}

else{


const application = new Application({

company:job.company,

role:job.role,

status:job.status,


history:[

{
status:job.status,
date:new Date()
}

],

userId:userId

});


await application.save();


console.log("New Application Added");


}


}


async function readEmails(userId,user){

let auth;


if(user.gmailToken && user.gmailToken.refresh_token){


const oAuth2Client =
new google.auth.OAuth2(

client_id,

client_secret,

redirect_uris[0]

);


oAuth2Client.setCredentials({

access_token:user.gmailToken.access_token,

refresh_token:user.gmailToken.refresh_token,

expiry_date:user.gmailToken.expiry_date

});


auth=oAuth2Client;


}

else{


const result =
await authorize();

console.log("USER BEFORE SAVE:",user);

auth=result.oAuth2Client;


user.gmailToken=result.tokens;

await user.save();


}

const gmail =
google.gmail({

version:"v1",

auth

});



const result =
await gmail.users.messages.list({

userId:"me",

maxResults:20,

q:user.lastSync
? `after:${Math.floor(user.lastSync.getTime()/1000)}`
: ""

});



const messages = result.data.messages || [];

if (messages.length === 0) {

    console.log("No new emails found.");

    user.lastSync = new Date();

    await user.save();

    return true;

}


for(const message of messages){


const email = 
await gmail.users.messages.get({

userId:"me",

id:message.id

});


const headers =
email.data.payload.headers;


const subject =
headers.find(
h=>h.name==="Subject"
)?.value || "";


const from =
headers.find(
h=>h.name==="From"
)?.value || "";


console.log("----------------");

console.log("FROM:",from);



const body = getEmailBody(email.data.payload);

const aiResult = await parseJobEmail(subject, from, body);

console.log("========== AI RESULT ==========");
console.log(aiResult);
console.log("===============================");



if (!aiResult.isJobEmail) {

    console.log("Skipped:", subject);

    continue;

}

await saveApplication({

    company: aiResult.company,

    role: aiResult.role,

    status: aiResult.status

}, userId);

console.log(
    `Saved: ${aiResult.company} | ${aiResult.role} | ${aiResult.status}`
);
}
user.lastSync = new Date();

await user.save();

return true;

}

module.exports = {
    readEmails,
    saveApplication
};

