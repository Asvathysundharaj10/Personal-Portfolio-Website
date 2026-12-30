
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const Project = require("./models/Project");

const Contact = require("./models/Contact");


const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((error) => {
    console.log(error);
});

app.get("/", (req, res) => {
    res.send("Portfolio Backend Running");
});

// Save Contact Message
app.post("/contact", async (req, res) => {
    try {
        const newContact = new Contact({
            name: req.body.name,
            email: req.body.email,
            subject: req.body.subject,
            message: req.body.message
        });

        await newContact.save();

        res.send("Message saved successfully");

    } catch (error) {
        res.status(500).send("Error saving message");
    }
});
// Get all contact messages
app.get("/contacts", async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.json(contacts);
    } catch (error) {
        res.status(500).send("Error getting messages");
    }
});




// Add project
app.post("/projects", async (req, res) => {
    try {
        const project = new Project({
            title: req.body.title,
            description: req.body.description,
            technology: req.body.technology
        });

        await project.save();

        res.send("Project added successfully");
    } catch (error) {
        res.status(500).send("Error adding project");
    }
});

// Get projects
app.get("/projects", async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (error) {
        res.status(500).send("Error getting projects");
    }
});


app.listen(5000, () => {
    console.log("Server running on port 5000");
});

