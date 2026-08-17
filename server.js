const express = require("express");

const cors = require("cors");

const dotenv = require("dotenv");

const connectDB =
    require("./config/db");


dotenv.config();


const app =
    express();


/* =====================================================
   DATABASE
===================================================== */

connectDB();


/* =====================================================
   MIDDLEWARE
===================================================== */

app.use(
    cors()
);

app.use(
    express.json()
);


/* =====================================================
   ROUTES
===================================================== */

app.use(
    "/api/auth",
    require("./routes/authRoutes")
);

app.use(
    "/api/profile",
    require("./routes/profileRoutes")
);
app.use(
    "/api/projects",
    require("./routes/projectRoutes")
);
app.use(
    "/api/experience",
    require("./routes/experienceRoutes")
);
app.use(
    "/api/credentials",
    require("./routes/credentialRoutes")
);
app.use(
    "/api/education",
    require("./routes/educationRoutes")
);
app.use(
    "/api/social",
    require("./routes/socialRoutes")
);
app.use(
    "/api/settings",
    require("./routes/settingsRoutes")
);
/* =====================================================
   TEST ROUTE
===================================================== */

app.get(
    "/",
    (req, res) => {

        res.json({

            message:
                "Aditya Portfolio API is running."

        });

    }
);


/* =====================================================
   SERVER
===================================================== */

const PORT =
    process.env.PORT || 5000;


app.listen(
    PORT,
    () => {

        console.log(
            `Server running on port ${PORT}`
        );

    }
);