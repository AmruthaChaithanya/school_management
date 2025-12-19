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
    <div>
      <h3>Class Timetable</h3>
      {timetable.entries.map((day, index) => (
        <div key={index}>
          <strong>{day.day}</strong>
          <ul>
            {day.period.map((p, i) => (
              <li key={i}>
                Period {p.class}: {p.subject}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default StudentTimetable;
