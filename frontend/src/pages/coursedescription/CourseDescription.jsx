import React, { useEffect, useState } from "react";
import "./coursedescription.css";
import { useNavigate, useParams } from "react-router-dom";
import { CourseData } from "../../context/CourseContext";
import { server } from "../../main";
import { Link } from "react-router-dom";

const CourseDescription = ({ user }) => {
  const params = useParams();
  const navigate = useNavigate();
  const { fetchCourse, course, loading } = CourseData();
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const loadCourse = async () => {
      try {
        await fetchCourse(params.id);
      } catch (err) {
        console.error("Error loading course:", err);
        setError(err.message);
      }
    };
    loadCourse();
  }, [params.id, fetchCourse]);

  if (loading) return <div className="loading">Loading course details...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!course) return <div className="no-course">Course not found</div>;

  return (
    <div className="course-description">
      <div className="course-header">
        <img 
          src={`${server}/${course.image}`} 
          alt={course.title}
          onError={(e) => {
            e.target.src = '/placeholder-course.jpg';
            console.log('Image load error for:', course.title);
          }}
        />
        <div className="course-info">
          <h2>{course.title}</h2>
          <p>Instructor: {course.createdBy}</p>
          <p>Duration: {course.duration} weeks</p>
          <p>Category: {course.category}</p>
          <p className="price">Price: ₹{course.price}</p>
        </div>
      </div>

      <div className="course-actions">
        {user && user.subscription?.includes(course._id) ? (
          <button 
            onClick={() => navigate(`/course/study/${course._id}`)} 
            className="study-btn"
          >
            Continue Learning
          </button>
        ) : (
          <Link to="/CourseBooking" className="buy-link">
            <button className="buy-btn">
              Buy Now
            </button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default CourseDescription;