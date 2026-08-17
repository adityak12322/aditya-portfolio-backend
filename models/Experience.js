const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: [
                "internship",
                "experience",
                "training",
                "freelance"
            ],
            default: "internship",
            required: true
        },

        company: {
            type: String,
            required: true,
            trim: true
        },

        role: {
            type: String,
            required: true,
            trim: true
        },

        location: {
            type: String,
            default: "",
            trim: true
        },

        startDate: {
            type: String,
            default: ""
        },

        endDate: {
            type: String,
            default: ""
        },

        current: {
            type: Boolean,
            default: false
        },

        description: {
            type: String,
            default: "",
            trim: true
        },

        technologies: {
            type: [String],
            default: []
        },

        certificateUrl: {
            type: String,
            default: ""
        },

        lorUrl: {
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
        "Experience",
        experienceSchema
    );