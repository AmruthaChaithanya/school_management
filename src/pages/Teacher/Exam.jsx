import { useEffect, useState } from "react";
import { api } from "../../api/axios";

export default function TeacherExam() {
  const teacher = JSON.parse(localStorage.getItem("teacher"));

  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [results, setResults] = useState([]);

  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [exam, setExam] = useState("Term1");
  const [mark, setMark] = useState("");

  useEffect(() => {
    api.get("/classes").then(res => setClasses(res.data));
    api.get("/results").then(res => setResults(res.data));
  }, []);

  useEffect(() => {
    if (!selectedClass) return;
    api.get(`/students?classId=${selectedClass}`).then(res =>
      setStudents(res.data)
    );
  }, [selectedClass]);

  const findResult = (studentId) =>
    results.find(
      r =>
        r.studentId === studentId &&
        r.exam === exam &&
        r.marks?.[teacher.subject] !== undefined
    );

  const openModal = (student) => {
    setSelectedStudent(student);

    const record = findResult(student.id);
    setMark(record ? record.marks[teacher.subject] : "");
  };

  const saveMark = async () => {
    const existing = results.find(
      r => r.studentId === selectedStudent.id && r.exam === exam
    );

    if (existing) {
      await api.put(`/results/${existing.id}`, {
        ...existing,
        marks: {
          ...existing.marks,
          [teacher.subject]: Number(mark)
        }
      });
    } else {
      await api.post("/results", {
        studentId: selectedStudent.id,
        exam,
        marks: {
          [teacher.subject]: Number(mark)
        }
      });
    }

    const res = await api.get("/results");
    setResults(res.data);

    document.getElementById("closeModalBtn").click();
  };

  const deleteMark = async (studentId) => {
    const record = results.find(
      r => r.studentId === studentId && r.exam === exam
    );

    if (!record) return;

    delete record.marks[teacher.subject];

    if (Object.keys(record.marks).length === 0) {
      await api.delete(`/results/${record.id}`);
    } else {
      await api.put(`/results/${record.id}`, record);
    }

    const res = await api.get("/results");
    setResults(res.data);
  };

  const getMark = (studentId) => {
    const record = findResult(studentId);
    return record ? record.marks[teacher.subject] : "—";
  };

  return (
    <div className="container py-4">
      <h3>{teacher.subject} Marks</h3>

      <select
        className="form-select my-3"
        value={selectedClass}
        onChange={e => setSelectedClass(e.target.value)}
      >
        <option value="">Select Class</option>
        {classes.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      {students.length > 0 && (
        <div className="table-responsive">
          <table className="table table-bordered">
          <thead>
            <tr>
              <th>Student</th>
              <th>{teacher.subject}</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{getMark(s.id)}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    data-bs-toggle="modal"
                    data-bs-target="#marksModal"
                    onClick={() => openModal(s)}
                  >
                    Add / Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteMark(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      )}

      <div className="modal fade" id="marksModal" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {selectedStudent?.name} — {teacher.subject}
              </h5>
              <button className="btn-close" data-bs-dismiss="modal" />
            </div>

            <div className="modal-body">
              <input
                type="number"
                className="form-control"
                value={mark}
                onChange={e => setMark(e.target.value)}
              />
            </div>

            <div className="modal-footer">
              <button
                id="closeModalBtn"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button className="btn btn-success" onClick={saveMark}>
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
