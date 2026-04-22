const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running...");
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});

mongoose.connect("mongodb://127.0.0.1:27017/data-flow-walkthrough")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

const Student = require("./models/student");

app.post("/students", async (req, res) => {
    try {
        const newStudent = new Student (req.body);
        await newStudent.save();
        res.json({message: "Student saved successfully"});
    }catch (error) {
        res.status(500).json({error: error.message});
    }
});
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    }catch (error) {
        res.status(500).json({error: error.message});
    }
});