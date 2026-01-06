import express from "express";
import { 
    addLecture, 
    getLecturesByCourse, 
    updateLecture, 
    deleteLecture,
    getAllLectures // Add this import
} from "../controllers/lectureController.js";

const router = express.Router();

router.get("/", getAllLectures); // Add this new route
router.post("/add",addLecture);
router.get("/:courseId", getLecturesByCourse);
router.put("/update/:lectureId", updateLecture);
router.delete("/delete/:lectureId", deleteLecture);

export default router;
