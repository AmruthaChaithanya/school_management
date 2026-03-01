import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import "./TeacherStyle.css";

export default function TeacherTimetable({ classId }) {
  const [timetable, setTimetable] = useState(null);

  useEffect(() => {
    api.get(`/timetables?classId=${classId}`).then(res => {
      setTimetable(res.data[0]);
    });
  }, [classId]);

  if (!timetable) return <p>No timetable found</p>;

  return (
    <div className="teacher-section">
      <h3>Class Timetable</h3>
      <div className="timetable-container">
        {timetable.entries.map((day, i) => (
          <div key={i} className="timetable-day">
            <strong>{day.day}</strong>
            <ul className="timetable-list">
              {(day.period || []).map((p, idx) => (
                <li key={idx} className="timetable-period">{p.subject}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
