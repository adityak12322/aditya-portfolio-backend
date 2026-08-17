const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
    {
        portfolioTitle: {
            type: String,
            default: "Aditya Kumar | Data Analyst • Developer • QA"
        },

        availableForWork: {
            type: Boolean,
            default: true
        },

        availabilityText: {
            type: String,
            default: "Open to Data Analyst, Development and QA opportunities."
        },

        showEmail: {
            type: Boolean,
            default: true
        },

        showPhone: {
            type: Boolean,
            default: true
        },

        footerYear: {
            type: String,
            default: "2026"
        }
    },
    {
        timestamps: true
    }
);

module.exports =
    mongoose.model(
        "Settings",
        settingsSchema
    );