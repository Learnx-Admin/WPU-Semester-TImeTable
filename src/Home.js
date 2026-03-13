import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const handleViewTimetable = () => {
    navigate('/timetable');
  };

  return (
    <div className="home-container">
      {/* <header className="gold-header">
        <h1>University of Excellence</h1>
      </header> */}
      <div className="home-content">
        {/* <h2>Semester 1 - 2026</h2>
        <p className="welcome-message">
          Welcome to your personalized university timetable. Stay organized and never miss a class!
          View your weekly schedule to plan your academic journey effectively.
        </p> */}
        <button className="view-timetable-btn" onClick={handleViewTimetable}>
          View Timetable
        </button>
      </div>
    </div>
  );
}

export default Home;
