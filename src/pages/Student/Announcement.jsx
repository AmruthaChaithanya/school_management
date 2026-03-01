import { useEffect, useState } from "react";
import { api } from "../../api/axios";

const StudentAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    api.get("/announcements").then((res) => {
      setAnnouncements(res.data);
    });
  }, []);

  return (
    <div className="student-announcements">
      <h3>Announcements</h3>
      {announcements.map((a) => (
        <div key={a.id} className="announcement-card">
          <h4>{a.title}</h4>
          <p>{a.body}</p>
          <small className="announcement-date">{a.date}</small>
        </div>
      ))}
    </div>
  );
};

export default StudentAnnouncements;
