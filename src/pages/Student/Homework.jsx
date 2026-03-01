import { useEffect, useState } from "react";
import { api } from "../../api/axios";

const StudentHomework = () => {
  const student = JSON.parse(localStorage.getItem("student"));
  const classId = student?.classId;

  const [homeworks, setHomeworks] = useState([]);

  useEffect(() => {
    if (!classId) return;

    const fetchHomework = async () => {
      const res = await api.get(`/homeworks?classId=${classId}`);
      setHomeworks(res.data);
    };

    fetchHomework();
  }, [classId]);

  const download = (content) => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "homework.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="student-homework student-section">
      <h3>Homework & Notes</h3>

      {homeworks.length === 0 ? (
        <p>No homework uploaded yet.</p>
      ) : (
        <ul className="homework-list">
          {homeworks.map((h) => (
            <li key={h.id} className="homework-item">
              <div className="homework-content">📘 {h.content}</div>
              <div className="homework-meta">
                <small className="homework-date">{h.date}</small>
                <button
                  className="btn action-btn"
                  onClick={() => download(h.content)}
                >
                  Download
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentHomework;
