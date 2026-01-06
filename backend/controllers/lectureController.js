import Lecture from "../models/Lecture.js";
import Course from "../models/Course.js";
import mongoose from "mongoose";
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Create uploads directory if it doesn't exist
const uploadDirectory = path.join(process.cwd(), 'uploads', 'videos');
if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, { recursive: true });
}

// Configure multer for video upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDirectory);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
        cb(null, `${uniqueSuffix}${path.extname(file.originalname)}`);
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only video files are allowed.'));
        }
    },
    limits: {
        fileSize: 100 * 1024 * 1024 // 100MB limit
    }
});

export const addLecture = async (req, res) => {
    try {
        const uploadMiddleware = upload.single('video');
        
        uploadMiddleware(req, res, async (err) => {
            if (err instanceof multer.MulterError) {
                return res.status(400).json({ 
                    status: 'error',
                    message: 'File upload error',
                    details: err.message
                });
            } else if (err) {
                return res.status(400).json({ 
                    status: 'error',
                    message: err.message 
                });
            }

            try {
                const { title, description, courseId } = req.body;

                // Validate required fields
                if (!title || !description || !courseId) {
                    return res.status(400).json({
                        status: 'error',
                        message: 'All fields are required'
                    });
                }

                // Check if video file was uploaded
                if (!req.file) {
                    return res.status(400).json({
                        status: 'error',
                        message: 'Video file is required'
                    });
                }

                // Validate courseId format
                if (!mongoose.Types.ObjectId.isValid(courseId)) {
                    return res.status(400).json({
                        status: 'error',
                        message: 'Invalid course ID format'
                    });
                }

                const course = await Course.findById(courseId);
                if (!course) {
                    return res.status(404).json({
                        status: 'error',
                        message: 'Course not found'
                    });
                }

                const lecture = new Lecture({
                    title,
                    description,
                    video: `/uploads/videos/${req.file.filename}`,
                    course: courseId
                });

                await lecture.save();
                
                res.status(201).json({
                    status: 'success',
                    message: 'Lecture added successfully',
                    data: lecture
                });
            } catch (error) {
                res.status(500).json({
                    status: 'error',
                    message: 'Server error',
                    details: error.message
                });
            }
        });
    } catch (err) {
        res.status(500).json({
            status: 'error',
            message: 'Server error',
            details: err.message
        });
    }
};

export const getLecturesByCourse = async (req, res) => {
    try {
        const { courseId } = req.params;

        // Check if the course exists
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        const lectures = await Lecture.find({ course: courseId });
        res.json(lectures);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

export const updateLecture = async (req, res) => {
    try {
        const { lectureId } = req.params;
        const updates = req.body;

        const updatedLecture = await Lecture.findByIdAndUpdate(lectureId, updates, { new: true });
        if (!updatedLecture) {
            return res.status(404).json({ message: "Lecture not found" });
        }

        res.json({ message: "Lecture updated successfully", updatedLecture });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

export const deleteLecture = async (req, res) => {
    try {
        const { lectureId } = req.params;
        
        // Add validation for valid MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(lectureId)) {
            return res.status(400).json({ 
                message: "Invalid lecture ID format",
                requestedId: lectureId 
            });
        }

        // Add logging to debug
       // console.log(`Attempting to delete lecture with ID: ${lectureId}`);

        const deletedLecture = await Lecture.findByIdAndDelete(lectureId);
        //console.log('Delete operation result:', deletedLecture);

        if (!deletedLecture) {
            return res.status(404).json({ 
                message: "Lecture not found",
                requestedId: lectureId,
                timestamp: new Date().toISOString()
            });
        }
        
        res.json({ 
            message: "Lecture deleted successfully",
            deletedLecture: {
                id: deletedLecture._id,
                title: deletedLecture.title,
                timestamp: new Date().toISOString()
            }
        });
    } catch (err) {
       //console.error('Error in deleteLecture:', err);
        res.status(500).json({ 
            message: "Server error", 
            error: err.message,
            requestedId: req.params.lectureId,
            timestamp: new Date().toISOString()
        });
    }
};

export const getAllLectures = async (req, res) => {
    try {
        const lectures = await Lecture.find()
            .populate('course', 'title'); // This will also get the course title for each lecture
        
        res.status(200).json(lectures);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};
