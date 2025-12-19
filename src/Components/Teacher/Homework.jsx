import { useState } from "react";
import "./TeacherStyle.css";

export default function TeacherHomework({ classId }) {
  const [text, setText] = useState("");

  const upload = () => {
    alert(`Homework uploaded for class ${classId}: ${text}`);
    setText("");
  };

  return (
    <div className="teacher-section">
      <h3>Upload Homework / Notes</h3>
      <textarea value={text} onChange={e => setText(e.target.value)} style={{width:'100%',minHeight:120,padding:10,borderRadius:8,border:'1px solid #e6e6e6'}} />
      <div style={{marginTop:10}}>
        <button className="action-btn primary" onClick={upload}>Upload</button>
      </div>
    </div>
  );
}
