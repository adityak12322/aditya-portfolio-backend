const express = require("express");
const jwt = require("jsonwebtoken");

const Settings =
    require("../models/Settings");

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
   GET SETTINGS
===================================================== */

router.get(
    "/",
    async (req, res) => {

        try {

            let settings =
                await Settings.findOne();


            if (!settings) {

                settings =
                    await Settings.create({});

            }


            res.json(settings);


        } catch (error) {

            console.error(error);

            res.status(500).json({

                message:
                    "Failed to load settings."

            });

        }

    }
);


/* =====================================================
   UPDATE SETTINGS
===================================================== */

router.put(
    "/",
    protect,
    async (req, res) => {

        try {

            let settings =
                await Settings.findOne();


            const data = {

                portfolioTitle:
                    req.body.portfolioTitle || "",

                availableForWork:
                    Boolean(
                        req.body.availableForWork
                    ),

                availabilityText:
                    req.body.availabilityText || "",

                showEmail:
                    Boolean(
                        req.body.showEmail
                    ),

                showPhone:
                    Boolean(
                        req.body.showPhone
                    ),

                footerYear:
                    req.body.footerYear || "2026"

            };


            if (!settings) {

                settings =
                    await Settings.create(
                        data
                    );

            } else {

                settings =
                    await Settings.findByIdAndUpdate(

                        settings._id,

                        data,

                        {
                            new: true,
                            runValidators: true
                        }

                    );

            }


            res.json({

                message:
                    "Settings saved successfully.",

                settings

            });


        } catch (error) {

            console.error(error);

            res.status(500).json({

                message:
                    "Failed to save settings."

            });

        }

    }
);


module.exports =
    router;