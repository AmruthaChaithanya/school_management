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
      <div className="teacher-list">
        {timetable.entries.map((day, i) => (
          <div key={i} style={{padding:10}}>
            <strong>{day.day}</strong>
            <ul style={{marginTop:6}}>
              {(day.period || []).map((p, idx) => (
                <li key={idx}>{p.subject}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
