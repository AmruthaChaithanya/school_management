import { useEffect, useState } from "react";
import { api } from "../../api/axios";

const StudentResults = ({ studentId }) => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    api.get(`/results?studentId=${studentId}`).then((res) => {
      setResults(res.data);
    });
  }, [studentId]);

  return (
    <div className="student-results">
      <h3>Exam Results</h3>

      {results.map((r) => (
        <div key={r.id} className="result-card">
          <h4>{r.exam}</h4>
          <ul className="result-list">
            {Object.entries(r.marks).map(([subject, mark]) => (
              <li key={subject} className="result-item">
                <span className="subject">{subject}</span>
                <span className="mark">{mark}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default StudentResults;
