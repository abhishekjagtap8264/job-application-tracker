const cron = require("node-cron");

const User = require("../models/User");
const { readEmails } = require("./gmailService");
cron.schedule("*/1 * * * *", async () => {

    console.log("Running Gmail Sync...");

    const users = await User.find();

    for (const user of users) {

        if (user.gmailToken) {

            console.log("Syncing:", user.email);

            try {

                await readEmails(user._id, user);

            } catch (error) {

                console.log(
                    "Sync failed for",
                    user.email,
                    error.message
                );

            }

        }

    }

});

console.log("Scheduler Started...");











