const express = require("express");

const jwt = require("jsonwebtoken");

const Profile =
    require("../models/Profile");

const router =
    express.Router();


/* =====================================================
   AUTH MIDDLEWARE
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

        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );

        req.admin =
            decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            message: "Invalid or expired token."
        });

    }

};


/* =====================================================
   GET PUBLIC PROFILE
===================================================== */

router.get(
    "/",
    async (req, res) => {

        try {

            let profile =
                await Profile.findOne();

            if (!profile) {

                profile =
                    await Profile.create({});

            }

            res.json(profile);

        } catch (error) {

            res.status(500).json({
                message: "Failed to load profile."
            });

        }

    }
);


/* =====================================================
   UPDATE PROFILE
===================================================== */

router.put(
    "/",
    protect,
    async (req, res) => {

        try {

            const {
                name,
                headline,
                summary,
                location,
                email,
                phone,
                profileImage,
                resumeUrl,
                availableForWork
            } = req.body;


            let profile =
                await Profile.findOne();


            if (!profile) {

                profile =
                    new Profile();

            }


            profile.name =
                name ?? profile.name;

            profile.headline =
                headline ?? profile.headline;

            profile.summary =
                summary ?? profile.summary;

            profile.location =
                location ?? profile.location;

            profile.email =
                email ?? profile.email;

            profile.phone =
                phone ?? profile.phone;

            profile.profileImage =
                profileImage ??
                profile.profileImage;

            profile.resumeUrl =
                resumeUrl ??
                profile.resumeUrl;

            profile.availableForWork =
                availableForWork ??
                profile.availableForWork;


            await profile.save();


            res.json({

                message:
                    "Profile updated successfully.",

                profile

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Failed to update profile."
            });

        }

    }
);


module.exports = router;