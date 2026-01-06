import Course from '../models/Course.js';

export const createCourse = async (req, res) => {
    try {
        const { title, description, image, price, duration, category, createdBy } = req.body;

        // Validate all required fields
        if (!title || !description || !image || !price || !duration || !category || !createdBy) {
            return res.status(400).json({
                message: "All fields are required",
                required: {
                    title: "string",
                    description: "string",
                    image: "string (URL)",
                    price: "number",
                    duration: "number",
                    category: "string (Development/Design/Marketing/Business/Other)",
                    createdBy: "string"
                }
            });
        }

        // Create new course
        const course = new Course({
            title,
            description,
            image,
            price: Number(price),
            duration: Number(duration),
            category,
            createdBy
        });

        const savedCourse = await course.save();
        res.status(201).json({ 
            message: "Course created successfully", 
            course: savedCourse 
        });

    } catch (err) {
        console.error('Course creation error:', err);
        res.status(500).json({ 
            message: "Server error", 
            error: err.message 
        });
    }
};

// Get All Courses
export const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find();
        res.status(200).json({ courses });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// Get Course by ID
export const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: "Course not found" });

        res.status(200).json({ course });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// Update Course
export const updateCourse = async (req, res) => {
    try {
        const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedCourse) return res.status(404).json({ message: "Course not found" });

        res.status(200).json({ message: "Course updated successfully", course: updatedCourse });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// Delete Course
export const deleteCourse = async (req, res) => {
    try {
        const deletedCourse = await Course.findByIdAndDelete(req.params.id);
        if (!deletedCourse) return res.status(404).json({ message: "Course not found" });

        res.status(200).json({ message: "Course deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};