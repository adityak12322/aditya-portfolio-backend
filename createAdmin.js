const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const Admin = require("./models/Admin");

dotenv.config();


const createAdmin = async () => {

    try {

        await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log("MongoDB connected");


        const email =
            "adityak12322@gmail.com";

        const password =
            "hardevrubiadityanikhil";


        const existingAdmin =
            await Admin.findOne({ email });


        if (existingAdmin) {

            console.log(
                "Admin already exists."
            );

            process.exit(0);

        }


        const hashedPassword =
            await bcrypt.hash(
                password,
                12
            );


        await Admin.create({

            email,

            password:
                hashedPassword

        });


        console.log(
            "Admin created successfully."
        );


        process.exit(0);


    } catch (error) {

        console.error(
            "Failed to create admin:",
            error.message
        );

        process.exit(1);

    }

};


createAdmin();