const Application = require("../models/Application");

async function findApplication(userId, company, role) {

    return await Application.findOne({

        userId,

        company: {
            $regex: new RegExp(company, "i")
        },

        role: {
            $regex: new RegExp(role, "i")
        }

    });

}

module.exports = {

    findApplication

};