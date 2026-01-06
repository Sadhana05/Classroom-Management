import express from "express";
import upload from "../middlewares/upload.js";
import {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
} from "../controllers/courseController.js";

const router = express.Router();

router.post("/create", upload.single("image"), createCourse);
router.get("/all", getAllCourses);
router.get("/:id", getCourseById);
router.put("/:id", updateCourse);
router.delete("/:id", deleteCourse);

export default router;
