import React from 'react';
import { useNavigate } from 'react-router-dom';

function Timetable() {
  const navigate = useNavigate();

  // Timetable data structure
  const timeSlots = [
    '9am-10am',
    '10am-11am',
    '11am-12pm',
    'Lunch',
    '1pm-2pm',
    '2pm-3pm',
    '3pm-4pm'
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  // Timetable data: [day][time] = {class, lecturer, room}
  const timetableData = {
    'Monday': {},
    'Tuesday': {
      '11am-12pm': { class: 'FYS203', lecturer: 'Ms Hamadi', room: 'Virtual' },
      '1pm-2pm': { class: 'FYS203', lecturer: 'Ms Hamadi', room: 'Virtual' }
    },
    'Wednesday': {
      '9am-10am': { class: 'FYS202', lecturer: 'Mrs Kalakulu', room: 'Virtual' },
      '10am-11am': { class: 'FYS202', lecturer: 'Mrs Kalakulu', room: 'Virtual' }
    },
    'Thursday': {
      '9am-10am': { class: 'FYS203', lecturer: 'Ms Hamadi', room: 'Virtual' },
      '10am-11am': { class: 'FYS203', lecturer: 'Ms Hamadi', room: 'Virtual' }
    },
    'Friday': {
      '9am-10am': { class: 'FYS202', lecturer: 'Mrs Kalakulu', room: 'Virtual' },
      '10am-11am': { class: 'FYS202', lecturer: 'Mrs Kalakulu', room: 'Virtual' }
    }
  };

  const getClassCell = (day, time) => {
    if (time === 'Lunch') {
      return <td className="lunch-cell" key={`${day}-${time}`}>Lunch Break</td>;
    }

    const classData = timetableData[day][time];
    if (classData) {
      const classType = classData.class === 'FYS202' ? 'fys202' : 'fys203';
      return (
        <td className={`class-cell ${classType}`} key={`${day}-${time}`}>
          <div className="class-name">{classData.class}</div>
          <div className="class-lecturer">{classData.lecturer}</div>
          <div className="class-room">{classData.room}</div>
        </td>
      );
    }

    return <td className="empty-cell" key={`${day}-${time}`}>-</td>;
  };

  return (
    <div className="timetable-container">
      <header className="gold-header">
        <h1>Western Pacific University</h1>
      </header>
      <div className="timetable-content">
        <h2>Semester 1 2026 Timetable ONLINE CHEFS</h2>
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Back to Home
        </button>
        <div className="table-wrapper">
          <table className="timetable">
            <thead>
              <tr>
                <th className="time-header">Time</th>
                {days.map(day => (
                  <th key={day}>{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map(time => (
                <tr key={time}>
                  <td className="time-cell">{time}</td>
                  {days.map(day => getClassCell(day, time))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Timetable;
