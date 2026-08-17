const express = require("express");

const jwt =
    require("jsonwebtoken");

const Experience =
    require("../models/Experience");

const router =
    express.Router();


/* =====================================================
   ADMIN AUTH
===================================================== */

const protect = (
    req,
    res,
    next
) => {

    const authHeader =
        req.headers.authorization;


    if (
        !authHeader ||
        !authHeader.startsWith(
            "Bearer "
        )
    ) {

        return res.status(401).json({

            message:
                "Unauthorized."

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
   GET ALL EXPERIENCE
===================================================== */

router.get(
    "/",
    async (
        req,
        res
    ) => {

        try {

            const experiences =
                await Experience.find()
                    .sort({
                        order: 1,
                        startDate: -1
                    });


            res.json(
                experiences
            );


        } catch (error) {

            console.error(
                error
            );


            res.status(500).json({

                message:
                    "Failed to load experience."

            });

        }

    }
);


/* =====================================================
   GET SINGLE EXPERIENCE
===================================================== */

router.get(
    "/:id",
    async (
        req,
        res
    ) => {

        try {

            const experience =
                await Experience.findById(
                    req.params.id
                );


            if (!experience) {

                return res.status(404).json({

                    message:
                        "Experience not found."

                });

            }


            res.json(
                experience
            );


        } catch (error) {

            res.status(500).json({

                message:
                    "Failed to load experience."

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
    async (
        req,
        res
    ) => {

        try {

            const experience =
                await Experience.create({

                    type:
                        req.body.type,

                    company:
                        req.body.company,

                    role:
                        req.body.role,

                    location:
                        req.body.location || "",

                    startDate:
                        req.body.startDate || "",

                    endDate:
                        req.body.endDate || "",

                    current:
                        req.body.current || false,

                    description:
                        req.body.description || "",

                    technologies:
                        req.body.technologies || [],

                    certificateUrl:
                        req.body.certificateUrl || "",

                    lorUrl:
                        req.body.lorUrl || "",

                    order:
                        req.body.order || 0

                });


            res.status(201).json({

                message:
                    "Experience added successfully.",

                experience

            });


        } catch (error) {

            console.error(
                error
            );


            res.status(500).json({

                message:
                    "Failed to add experience."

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
    async (
        req,
        res
    ) => {

        try {

            const experience =
                await Experience.findByIdAndUpdate(

                    req.params.id,

                    {

                        type:
                            req.body.type,

                        company:
                            req.body.company,

                        role:
                            req.body.role,

                        location:
                            req.body.location || "",

                        startDate:
                            req.body.startDate || "",

                        endDate:
                            req.body.endDate || "",

                        current:
                            req.body.current || false,

                        description:
                            req.body.description || "",

                        technologies:
                            req.body.technologies || [],

                        certificateUrl:
                            req.body.certificateUrl || "",

                        lorUrl:
                            req.body.lorUrl || "",

                        order:
                            req.body.order || 0

                    },

                    {
                        new: true,
                        runValidators: true
                    }

                );


            if (!experience) {

                return res.status(404).json({

                    message:
                        "Experience not found."

                });

            }


            res.json({

                message:
                    "Experience updated successfully.",

                experience

            });


        } catch (error) {

            console.error(
                error
            );


            res.status(500).json({

                message:
                    "Failed to update experience."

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
    async (
        req,
        res
    ) => {

        try {

            const experience =
                await Experience.findByIdAndDelete(
                    req.params.id
                );


            if (!experience) {

                return res.status(404).json({

                    message:
                        "Experience not found."

                });

            }


            res.json({

                message:
                    "Experience deleted successfully."

            });


        } catch (error) {

            res.status(500).json({

                message:
                    "Failed to delete experience."

            });

        }

    }
);


module.exports =
    router;