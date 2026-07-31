import { useState, useEffect } from "react";
import "./faculty.css";

const MOCK_SUMMARY = {
  assignedSubjects: 4,
  pendingApprovals: 2,
  unreadNotifications: 3,
};

const MOCK_ACTIVITY = [
  { id: 1, text: "Curriculum for CS301 sent to HOD for review", time: "2h ago" },
  { id: 2, text: "CS205 syllabus approved by Principal", time: "1d ago" },
  { id: 3, text: "Draft saved in Curriculum Sandbox for CS410", time: "3d ago" },
];

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [activity, setActivity] = useState([]);

  useEffect(() => {
    // Replace with: fetch("/api/faculty/dashboard").then(r => r.json())
    setSummary(MOCK_SUMMARY);
    setActivity(MOCK_ACTIVITY);
  }, []);

  if (!summary) return <div className="faculty-page">Loading...</div>;

  return (
    <div className="faculty-page">
      <header className="faculty-header">
        <h1>Faculty Dashboard</h1>
        <p className="faculty-subtitle">Overview of your subjects and curriculum work</p>
      </header>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-value">{summary.assignedSubjects}</span>
          <span className="stat-label">Assigned Subjects</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{summary.pendingApprovals}</span>
          <span className="stat-label">Pending Approvals</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{summary.unreadNotifications}</span>
          <span className="stat-label">Unread Notifications</span>
        </div>
      </div>

      <section className="activity-section">
        <h2>Recent Activity</h2>
        <ul className="activity-list">
          {activity.map((item) => (
            <li key={item.id} className="activity-item">
              <span>{item.text}</span>
              <span className="activity-time">{item.time}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}