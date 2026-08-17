const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema(
    {
        qualification: {
            type: String,
            required: true,
            trim: true
        },

        specialization: {
            type: String,
            default: "",
            trim: true
        },

        institution: {
            type: String,
            required: true,
            trim: true
        },

        university: {
            type: String,
            default: "",
            trim: true
        },

        location: {
            type: String,
            default: "",
            trim: true
        },

        startYear: {
            type: String,
            default: ""
        },

        endYear: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            default: "",
            trim: true
        },

        description: {
            type: String,
            default: "",
            trim: true
        },

        documentUrl: {
            type: String,
            default: ""
        },

        order: {
            type: Number,
            default: 0
        }
    },

    {
        timestamps: true
    }
);

module.exports =
    mongoose.model(
        "Education",
        educationSchema
    );