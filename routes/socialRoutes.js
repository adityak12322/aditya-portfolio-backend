const express = require("express");
const jwt = require("jsonwebtoken");

const Social =
    require("../models/Social");

const router =
    express.Router();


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


/* GET */

router.get("/", async (req, res) => {

    try {

        let social =
            await Social.findOne();

        if (!social) {

            social =
                await Social.create({});

        }

        res.json(social);

    } catch (error) {

        res.status(500).json({
            message:
                "Failed to load social links."
        });

    }

});


/* UPDATE */

router.put(
    "/",
    protect,
    async (req, res) => {

        try {

            let social =
                await Social.findOne();


            if (!social) {

                social =
                    await Social.create(
                        req.body
                    );

            } else {

                social =
                    await Social.findByIdAndUpdate(

                        social._id,

                        req.body,

                        {
                            new: true,
                            runValidators: true
                        }

                    );

            }


            res.json({

                message:
                    "Social links updated successfully.",

                social

            });


        } catch (error) {

            console.error(error);

            res.status(500).json({

                message:
                    "Failed to update social links."

            });

        }

    }
);


module.exports = router;