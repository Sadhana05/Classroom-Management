import React from "react";
import "./coursecard.css";
import { server } from "../../main";
import { UserData } from "../../context/UserContext";
import { CourseData } from "../../context/CourseContext";
import { useNavigate } from "react-router-dom";

const CourseCard = ({ course }) => {
  const navigate = useNavigate();
  const { user, isAuth } = UserData();
  const { mycourse } = CourseData();

  // Safe check for user subscription
  const hasSubscription = user?.subscription?.includes(course._id);

  return (
    <div className="course-card">
      <img src={`${server}/${course.image}`} alt="" className="course-image" />
      <h3>{course.title}</h3>
      <p>Instructor- {course.createdBy}</p>
      <p>Duration- {course.duration} weeks</p>
      <p>Price- ₹{course.price}</p>

      {isAuth ? (
        <>
          {user && user.role !== "admin" ? (
            <>
              {hasSubscription ? (
                <button 
                  onClick={() => navigate(`/course/study/${course._id}`)} 
                  className="common-btn"
                >
                  Study
                </button> 
              ) : ( 
                <button 
                  onClick={() => navigate(`/course/${course._id}`)} 
                  className="common-btn"
                >
                  Get Started
                </button>
              )}
            </>
          ) : (
            <button 
              onClick={() => navigate(`/course/study/${course._id}`)} 
              className="common-btn"
            >
              Study
            </button>
          )}
        </>
      ) : (
        <button 
          onClick={() => navigate("/login")} 
          className="common-btn"
        >
          Get Started
        </button>
      )}

      <br />

      {user && user.role === "admin" && (
        <button className="common-btn" style={{ background: "red" }}>
          Delete
        </button>
      )}

      {Array.isArray(mycourse) && mycourse.includes(course._id) && (
        <div>
          {/* Add your intended JSX here */}
        </div>
      )}
    </div>
  );
};

export default CourseCard;
