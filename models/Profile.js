const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            default: "Aditya Kumar"
        },

        headline: {
            type: String,
            default: "Developer • Data Analyst • QA / Testing"
        },

        summary: {
            type: String,
            default: ""
        },

        location: {
            type: String,
            default: "Greater Noida, India"
        },

        email: {
            type: String,
            default: ""
        },

        phone: {
            type: String,
            default: ""
        },

        profileImage: {
            type: String,
            default: ""
        },

        resumeUrl: {
            type: String,
            default: ""
        },

        availableForWork: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports =
    mongoose.model("Profile", profileSchema);