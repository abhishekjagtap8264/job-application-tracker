const { google } = require("googleapis");
const fs = require("fs");
const readline = require("readline");

const SCOPES = [
    "https://www.googleapis.com/auth/gmail.readonly"
];


async function authorize(){




const oAuth2Client =
new google.auth.OAuth2(

client_id,

client_secret,

redirect_uris[0]

);



const authUrl =
oAuth2Client.generateAuthUrl({

access_type:"offline",

scope:SCOPES

});



console.log("\nOpen this URL:\n");
console.log(authUrl);



const rl =
readline.createInterface({

input:process.stdin,

output:process.stdout

});



const code =
await new Promise(resolve=>{


rl.question(
"\nEnter code here: ",
(code)=>{


rl.close();

resolve(code);


});


});



const {tokens} =
await oAuth2Client.getToken(code);


oAuth2Client.setCredentials(tokens);


return {
    oAuth2Client,
    tokens
};

}


module.exports = {
    authorize
};