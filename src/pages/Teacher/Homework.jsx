import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import "./TeacherStyle.css";

export default function TeacherHomework({ classId }) {
  const [text, setText] = useState("");
  const [homeworks, setHomeworks] = useState([]);

  useEffect(() => {
    fetchHomework();
  }, [classId]);

  const fetchHomework = async () => {
    const res = await api.get(`/homeworks?classId=${classId}`);
    setHomeworks(res.data);
  };

  const upload = async () => {
    if (!text.trim()) return;

    await api.post("/homeworks", {
      classId,
      content: text,
      date: new Date().toISOString().split("T")[0]
    });

    setText("");
    fetchHomework();
  };

  return (
    <div className="teacher-section">
      <h3>Upload Homework / Notes</h3>

      <textarea
        className="hw-textarea"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div style={{ marginTop: 10 }}>
        <button className="action-btn primary" onClick={upload}>
          Upload
        </button>
      </div>

      <hr />

      <h4>Uploaded Homework</h4>

      {homeworks.length === 0 ? (
        <p>No homework uploaded yet</p>
      ) : (
        <ul>
          {homeworks.map((h) => (
            <li key={h.id}>
              📄 {h.content} <small>({h.date})</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
