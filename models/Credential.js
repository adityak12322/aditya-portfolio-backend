const mongoose = require("mongoose");

const credentialSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        type: {
            type: String,
            enum: [
                "certificate",
                "internship",
                "lor",
                "degree",
                "pdc",
                "achievement",
                "course",
                "other"
            ],
            default: "certificate"
        },

        organization: {
            type: String,
            default: "",
            trim: true
        },

        date: {
            type: String,
            default: ""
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

        lorUrl: {
            type: String,
            default: ""
        },

        imageUrl: {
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
        "Credential",
        credentialSchema
    );