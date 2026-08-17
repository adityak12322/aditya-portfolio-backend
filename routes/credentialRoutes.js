const express = require("express");
const jwt = require("jsonwebtoken");

const Credential =
    require("../models/Credential");

const router =
    express.Router();


/* =====================================================
   AUTH
===================================================== */

const protect = (req, res, next) => {

    const authHeader =
        req.headers.authorization;

    if (
        !authHeader ||
        !authHeader.startsWith("Bearer ")
    ) {

        return res.status(401).json({
            message: "Unauthorized."
        });

    }

    const token =
        authHeader.split(" ")[1];

    try {

        req.admin =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );

        next();

    } catch (error) {

        return res.status(401).json({
            message:
                "Invalid or expired token."
        });

    }

};


/* =====================================================
   GET ALL
===================================================== */

router.get("/", async (req, res) => {

    try {

        const credentials =
            await Credential.find()
                .sort({
                    order: 1,
                    date: -1
                });

        res.json(credentials);

    } catch (error) {

        res.status(500).json({
            message:
                "Failed to load credentials."
        });

    }

});


/* =====================================================
   GET ONE
===================================================== */

router.get("/:id", async (req, res) => {

    try {

        const credential =
            await Credential.findById(
                req.params.id
            );

        if (!credential) {

            return res.status(404).json({
                message:
                    "Credential not found."
            });

        }

        res.json(credential);

    } catch (error) {

        res.status(500).json({
            message:
                "Failed to load credential."
        });

    }

});


/* =====================================================
   CREATE
===================================================== */

router.post(
    "/",
    protect,
    async (req, res) => {

        try {

            const credential =
                await Credential.create({

                    title:
                        req.body.title,

                    type:
                        req.body.type,

                    organization:
                        req.body.organization || "",

                    date:
                        req.body.date || "",

                    description:
                        req.body.description || "",

                    documentUrl:
                        req.body.documentUrl || "",

                    lorUrl:
                        req.body.lorUrl || "",

                    imageUrl:
                        req.body.imageUrl || "",

                    order:
                        req.body.order || 0

                });

            res.status(201).json({

                message:
                    "Credential added successfully.",

                credential

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Failed to add credential."
            });

        }

    }
);


/* =====================================================
   UPDATE
===================================================== */

router.put(
    "/:id",
    protect,
    async (req, res) => {

        try {

            const credential =
                await Credential.findByIdAndUpdate(

                    req.params.id,

                    {

                        title:
                            req.body.title,

                        type:
                            req.body.type,

                        organization:
                            req.body.organization || "",

                        date:
                            req.body.date || "",

                        description:
                            req.body.description || "",

                        documentUrl:
                            req.body.documentUrl || "",

                        lorUrl:
                            req.body.lorUrl || "",

                        imageUrl:
                            req.body.imageUrl || "",

                        order:
                            req.body.order || 0

                    },

                    {
                        new: true,
                        runValidators: true
                    }

                );

            if (!credential) {

                return res.status(404).json({
                    message:
                        "Credential not found."
                });

            }

            res.json({

                message:
                    "Credential updated successfully.",

                credential

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Failed to update credential."
            });

        }

    }
);


/* =====================================================
   DELETE
===================================================== */

router.delete(
    "/:id",
    protect,
    async (req, res) => {

        try {

            const credential =
                await Credential.findByIdAndDelete(
                    req.params.id
                );

            if (!credential) {

                return res.status(404).json({
                    message:
                        "Credential not found."
                });

            }

            res.json({

                message:
                    "Credential deleted successfully."

            });

        } catch (error) {

            res.status(500).json({
                message:
                    "Failed to delete credential."
            });

        }

    }
);


module.exports =
    router;