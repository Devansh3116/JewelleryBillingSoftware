const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const fs = require("fs");
const sqlite3 = require("sqlite3").verbose();

const settingsRoute = require("./routes/settings");

const app = express();
const PORT = 3000;


// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


// Static files
app.use(express.static(path.join(__dirname, "public")));


// Database connection
const db = new sqlite3.Database("./database.db");

const schema = fs.readFileSync(
    path.join(__dirname, "database", "schema.sql"),
    "utf8"
);


db.exec(schema, (err) => {

    if (err) {

        console.log(err);

    } else {

        console.log("Database Ready");

    }

});


// Website home page
app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "public", "index.html")
    );

});


// Settings API
app.use("/api/settings", settingsRoute);


// Start server
app.listen(PORT, () => {

    console.log(
        `Server Running : http://localhost:${PORT}`
    );

});