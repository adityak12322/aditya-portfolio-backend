const express = require("express");
const jwt = require("jsonwebtoken");

const Education =
    require("../models/Education");

const router =
    express.Router();


/* =====================================================
   ADMIN AUTH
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

router.get(
    "/",
    async (req, res) => {

        try {

            const education =
                await Education.find()
                    .sort({
                        order: 1,
                        endYear: -1
                    });

            res.json(education);

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Failed to load education."
            });

        }

    }
);


/* =====================================================
   GET ONE
===================================================== */

router.get(
    "/:id",
    async (req, res) => {

        try {

            const education =
                await Education.findById(
                    req.params.id
                );

            if (!education) {

                return res.status(404).json({
                    message:
                        "Education record not found."
                });

            }

            res.json(education);

        } catch (error) {

            res.status(500).json({
                message:
                    "Failed to load education."
            });

        }

    }
);


/* =====================================================
   CREATE
===================================================== */

router.post(
    "/",
    protect,
    async (req, res) => {

        try {

            const education =
                await Education.create({

                    qualification:
                        req.body.qualification,

                    specialization:
                        req.body.specialization || "",

                    institution:
                        req.body.institution,

                    university:
                        req.body.university || "",

                    location:
                        req.body.location || "",

                    startYear:
                        req.body.startYear || "",

                    endYear:
                        req.body.endYear || "",

                    status:
                        req.body.status || "",

                    description:
                        req.body.description || "",

                    documentUrl:
                        req.body.documentUrl || "",

                    order:
                        req.body.order || 0

                });

            res.status(201).json({

                message:
                    "Education added successfully.",

                education

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Failed to add education."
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

            const education =
                await Education.findByIdAndUpdate(

                    req.params.id,

                    {

                        qualification:
                            req.body.qualification,

                        specialization:
                            req.body.specialization || "",

                        institution:
                            req.body.institution,

                        university:
                            req.body.university || "",

                        location:
                            req.body.location || "",

                        startYear:
                            req.body.startYear || "",

                        endYear:
                            req.body.endYear || "",

                        status:
                            req.body.status || "",

                        description:
                            req.body.description || "",

                        documentUrl:
                            req.body.documentUrl || "",

                        order:
                            req.body.order || 0

                    },

                    {
                        new: true,
                        runValidators: true
                    }

                );

            if (!education) {

                return res.status(404).json({
                    message:
                        "Education record not found."
                });

            }

            res.json({

                message:
                    "Education updated successfully.",

                education

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Failed to update education."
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

            const education =
                await Education.findByIdAndDelete(
                    req.params.id
                );

            if (!education) {

                return res.status(404).json({
                    message:
                        "Education record not found."
                });

            }

            res.json({

                message:
                    "Education deleted successfully."

            });

        } catch (error) {

            res.status(500).json({
                message:
                    "Failed to delete education."
            });

        }

    }
);


module.exports = router;