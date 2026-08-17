const mongoose = require("mongoose");

const socialSchema = new mongoose.Schema(
    {
        instagram: {
            type: String,
            default: ""
        },

        linkedin: {
            type: String,
            default: ""
        },

        github: {
            type: String,
            default: ""
        },

        whatsapp: {
            type: String,
            default: ""
        },

        facebook: {
            type: String,
            default: ""
        },

        x: {
            type: String,
            default: ""
        },

        email: {
            type: String,
            default: ""
        },

        phone: {
            type: String,
            default: ""
        }
    },

    {
        timestamps: true
    }
);

module.exports =
    mongoose.model(
        "Social",
        socialSchema
    );