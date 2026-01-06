import { useState, useEffect } from 'react';
import axios from 'axios';
import { server } from '../../main';
import { MdPlayLesson, MdPerson } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import "./dashboard.css";

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userId = localStorage.getItem("userId");
        if (!userId) {
          throw new Error("User ID not found");
        }

        const { data } = await axios.get(`${server}/api/auth/profile/${userId}`);
        setProfile(data.user);
        setLoading(false);
      } catch (err) {
        console.error("Profile fetch error:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!profile) return <div className="no-data">No dashboard data found</div>;

  return (
    <div className="dashboard">
      <div className="profile-header">
        <h1>Student Dashboard</h1>
        <div className="profile-info">
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
        </div>
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <MdPlayLesson className="stat-icon" />
          <div className="stat-info">
            <h3>Enrolled Courses</h3>
            <p>{profile.courses?.length || 0}</p>
          </div>
        </div>
        
        <div className="stat-card">
          <MdPerson className="stat-icon" />
          <div className="stat-info">
            <h3>Account Status</h3>
            <p>{profile.isVerified ? 'Active' : 'Pending'}</p>
          </div>
        </div>
      </div>

      <div className="recent-courses">
        <h2>Recent Courses</h2>
        <div className="courses-grid">
          {profile.courses && profile.courses.length > 0 ? (
            profile.courses.map(course => (
              <div key={course._id} className="course-card">
                <img src={`${server}/${course.image}`} alt={course.title} />
                <div className="course-info">
                  <h3>{course.title}</h3>
                  <div className="progress-bar">
                    <div 
                      className="progress" 
                      style={{width: `${course.progress || 0}%`}}
                    />
                  </div>
                  <p>{course.progress || 0}% Complete</p>
                  <button 
                    onClick={() => navigate(`/course/study/${course._id}`)}
                    className="study-btn"
                  >
                    Continue Learning
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="no-courses">No courses enrolled yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;