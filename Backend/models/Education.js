
const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema({
    course: String,
    college: String,
    year: String
});

const Education = mongoose.model("Education", educationSchema);

module.exports = Education;
