const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            enum: [
                "data",
                "development",
                "testing"
            ],
            default: "development"
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        techStack: {
            type: [String],
            default: []
        },

        imageUrl: {
            type: String,
            default: ""
        },

        liveUrl: {
            type: String,
            default: ""
        },

        githubUrl: {
            type: String,
            default: ""
        },

        featured: {
            type: Boolean,
            default: false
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
    mongoose.model("Project", projectSchema);