const express = require("express");

const jwt = require("jsonwebtoken");

const Project =
    require("../models/Project");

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
            message: "Invalid or expired token."
        });

    }

};


/* =====================================================
   GET ALL PROJECTS
   PUBLIC
===================================================== */

router.get(
    "/",
    async (req, res) => {

        try {

            const projects =
                await Project.find()
                    .sort({
                        order: 1,
                        createdAt: -1
                    });

            res.json(projects);

        } catch (error) {

            res.status(500).json({
                message:
                    "Failed to load projects."
            });

        }

    }
);


/* =====================================================
   GET SINGLE PROJECT
===================================================== */

router.get(
    "/:id",
    async (req, res) => {

        try {

            const project =
                await Project.findById(
                    req.params.id
                );

            if (!project) {

                return res.status(404).json({
                    message:
                        "Project not found."
                });

            }

            res.json(project);

        } catch (error) {

            res.status(500).json({
                message:
                    "Failed to load project."
            });

        }

    }
);


/* =====================================================
   CREATE PROJECT
===================================================== */

router.post(
    "/",
    protect,
    async (req, res) => {

        try {

            const project =
                await Project.create({

                    title:
                        req.body.title,

                    category:
                        req.body.category,

                    description:
                        req.body.description,

                    techStack:
                        req.body.techStack || [],

                    imageUrl:
                        req.body.imageUrl || "",

                    liveUrl:
                        req.body.liveUrl || "",

                    githubUrl:
                        req.body.githubUrl || "",

                    featured:
                        req.body.featured || false,

                    order:
                        req.body.order || 0

                });


            res.status(201).json({

                message:
                    "Project created successfully.",

                project

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Failed to create project."
            });

        }

    }
);


/* =====================================================
   UPDATE PROJECT
===================================================== */

router.put(
    "/:id",
    protect,
    async (req, res) => {

        try {

            const project =
                await Project.findByIdAndUpdate(

                    req.params.id,

                    {

                        title:
                            req.body.title,

                        category:
                            req.body.category,

                        description:
                            req.body.description,

                        techStack:
                            req.body.techStack || [],

                        imageUrl:
                            req.body.imageUrl || "",

                        liveUrl:
                            req.body.liveUrl || "",

                        githubUrl:
                            req.body.githubUrl || "",

                        featured:
                            req.body.featured || false,

                        order:
                            req.body.order || 0

                    },

                    {
                        new: true,
                        runValidators: true
                    }

                );


            if (!project) {

                return res.status(404).json({
                    message:
                        "Project not found."
                });

            }


            res.json({

                message:
                    "Project updated successfully.",

                project

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Failed to update project."
            });

        }

    }
);


/* =====================================================
   DELETE PROJECT
===================================================== */

router.delete(
    "/:id",
    protect,
    async (req, res) => {

        try {

            const project =
                await Project.findByIdAndDelete(
                    req.params.id
                );


            if (!project) {

                return res.status(404).json({
                    message:
                        "Project not found."
                });

            }


            res.json({

                message:
                    "Project deleted successfully."

            });

        } catch (error) {

            res.status(500).json({
                message:
                    "Failed to delete project."
            });

        }

    }
);


module.exports = router;