
const express = require("express");
const Student = require("../models/student");

const router = express.Router();

// GET Method
router.get("/", async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        console.error("Error fetching students:", error.message);
        res.status(500).json({
            message: "Failed to Retrieve the student Data"
        });
    }
});

// POST Method
router.post("/", async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student Data Created Successfully",
            student: student
        });
    } catch (error) {
        console.error("Error creating student:", error.message);
        res.status(500).json({
            message: "Failed to Create the student Data"
        });
    }
});

// PUT Method
router.put("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student Data Updated Successfully",
            student: student
        });
    } catch (error) {
        console.error("Updating failed:", error.message);
        res.status(500).json({
            message: "Failed to Update the Data"
        });
    }
});

// DELETE Method
router.delete("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student Data Deleted Successfully"
        });
    } catch (error) {
        console.error("Deleting failed:", error.message);
        res.status(500).json({
            message: "Failed to Delete the student Data"
        });
    }
});

module.exports = router;
