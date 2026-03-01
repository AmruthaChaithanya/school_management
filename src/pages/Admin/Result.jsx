import { useEffect, useState } from "react";
import { api } from "../../api/axios";

export default function Exams() {
  const [results, setResults] = useState([]);
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);

  const [selectedClass, setSelectedClass] = useState("all");
  const [selectedExam, setSelectedExam] = useState("all");

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    const [resRes, stuRes, classRes] = await Promise.all([
      api.get("/results"),
      api.get("/students"),
      api.get("/classes"),
    ]);

    setResults(resRes.data);
    setStudents(stuRes.data);
    setClasses(classRes.data);
  };

  const getStudent = (id) =>
    students.find((s) => s.id === id);

  const getClassName = (classId) =>
    classes.find((c) => c.id === classId)?.name || "—";

  const filteredResults = results.filter((r) => {
    const student = getStudent(r.studentId);
    if (!student) return false;

    const classMatch =
      selectedClass === "all" ||
      student.classId === Number(selectedClass);

    const examMatch =
      selectedExam === "all" || r.exam === selectedExam;

    return classMatch && examMatch;
  });

  return (
    <main className="admin-section">
      <h2>Exam Results</h2>

      <div className="filter-row" style={{ display: "flex", gap: "20px" }}>
        <label>
          Class:
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="all">All</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Exam:
          <select
            value={selectedExam}
            onChange={(e) => setSelectedExam(e.target.value)}
          >
            <option value="all">All</option>
            <option value="Term1">Term1</option>
            <option value="Term2">Term2</option>
            <option value="Final">Final</option>
          </select>
        </label>
      </div>

      {filteredResults.length === 0 ? (
        <p>No exam results found</p>
      ) : (
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Class</th>
              <th>Exam</th>
              <th>Marks</th>
            </tr>
          </thead>

          <tbody>
            {filteredResults.map((r) => {
              const student = getStudent(r.studentId);

              return (
                <tr key={r.id}>
                  <td>{student?.name || "Unknown"}</td>
                  <td>{getClassName(student?.classId)}</td>
                  <td>{r.exam}</td>
                  <td>
                    {Object.entries(r.marks).map(
                      ([subject, mark]) => (
                        <div key={subject}>
                          {subject}: <strong>{mark}</strong>
                        </div>
                      )
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </main>
  );
}
