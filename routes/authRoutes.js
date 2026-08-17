const express = require("express");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const Admin =
    require("../models/Admin");


const router =
    express.Router();


/* =====================================================
   LOGIN
===================================================== */

router.post(
    "/login",
    async (req, res) => {

        try {

            const {
                email,
                password
            } = req.body;


            if (
                !email ||
                !password
            ) {

                return res.status(400).json({

                    message:
                        "Email and password are required."

                });

            }


            /* FIND ADMIN */

            const admin =
                await Admin.findOne({
                    email: email.toLowerCase()
                });


            if (!admin) {

                return res.status(401).json({

                    message:
                        "Invalid email or password."

                });

            }


            /* CHECK PASSWORD */

            const passwordMatch =
                await bcrypt.compare(
                    password,
                    admin.password
                );


            if (!passwordMatch) {

                return res.status(401).json({

                    message:
                        "Invalid email or password."

                });

            }


            /* CREATE JWT */

            const token =
                jwt.sign(

                    {
                        id: admin._id,
                        email: admin.email
                    },

                    process.env.JWT_SECRET,

                    {
                        expiresIn: "7d"
                    }

                );


            res.json({

                message:
                    "Login successful.",

                token

            });


        } catch (error) {

            console.error(error);

            res.status(500).json({

                message:
                    "Server error."

            });

        }

    }
);


module.exports = router;