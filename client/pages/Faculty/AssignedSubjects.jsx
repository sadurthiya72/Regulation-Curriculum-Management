import { useState, useEffect } from "react";
import "./faculty.css";

const MOCK_SUBJECTS = [
  { id: "cs301", code: "CS301", name: "Data Structures", semester: 3, status: "Approved" },
  { id: "cs205", code: "CS205", name: "Discrete Mathematics", semester: 2, status: "Approved" },
  { id: "cs410", code: "CS410", name: "Machine Learning", semester: 4, status: "Draft" },
  { id: "cs350", code: "CS350", name: "Operating Systems", semester: 3, status: "Under Review" },
];

const STATUS_CLASS = {
  Approved: "badge-approved",
  Draft: "badge-draft",
  "Under Review": "badge-review",
  Rejected: "badge-rejected",
};

export default function AssignedSubjects() {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    // Replace with: fetch("/api/faculty/subjects").then(r => r.json())
    setSubjects(MOCK_SUBJECTS);
  }, []);

  return (
    <div className="faculty-page">
      <header className="faculty-header">
        <h1>Assigned Subjects</h1>
        <p className="faculty-subtitle">Subjects you are responsible for this semester</p>
      </header>

      <table className="faculty-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Subject</th>
            <th>Semester</th>
            <th>Curriculum Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((subject) => (
            <tr key={subject.id}>
              <td>{subject.code}</td>
              <td>{subject.name}</td>
              <td>{subject.semester}</td>
              <td>
                <span className={`badge ${STATUS_CLASS[subject.status] || ""}`}>
                  {subject.status}
                </span>
              </td>
              <td>
                <a href={`/faculty/curriculum-editor?subject=${subject.id}`} className="table-link">
                  Edit Curriculum
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}