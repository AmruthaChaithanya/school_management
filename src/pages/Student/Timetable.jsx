import { useEffect, useState } from "react";
import { api } from "../../api/axios";

const StudentTimetable = ({ classId }) => {
  const [timetable, setTimetable] = useState(null);

  useEffect(() => {
    api.get(`/timetables?classId=${classId}`).then((res) => {
      setTimetable(res.data[0]);
    });
  }, [classId]);

  if (!timetable) return <p>No timetable found</p>;

  return (
    <div className="student-timetable">
      <h3>Class Timetable</h3>
      <div className="timetable-container">
        {timetable.entries.map((day, index) => (
          <div key={index} className="timetable-day">
            <strong>{day.day}</strong>
            <ul className="timetable-list">
              {day.period.map((p, i) => (
                <li key={i} className="timetable-period">
                  <span className="period-label">Period {p.class}</span>
                  <span className="period-subject">{p.subject}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentTimetable;
