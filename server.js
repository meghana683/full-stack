const express = require("express");
const bodyParser = require("body-parser");
const multer = require("multer");
const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
const upload = multer({ dest: "uploads/" });

// Route to handle form submission
app.post("/submit", upload.single("photo"), (req, res) => {
    console.log("Form Data Received:");
    console.log("Name:", req.body.name);
    console.log("Email:", req.body.email);
    console.log("Password:", req.body.password);
    console.log("DOB:", req.body.dob);
    console.log("Gender:", req.body.gender);
    console.log("Course:", req.body.course);
    console.log("Skills:", req.body.skills);
    console.log("Bio:", req.body.bio);
    if (req.file) {
        console.log("Photo File:", req.file.originalname);
    }
    res.send("Form submitted successfully! Check server console for data.");
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
