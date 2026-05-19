import { ls } from "../utils/data";
import { daysLeft } from "../utils/helpers";

export default function Dashboard({ user, nav }) {
  const courses = ls.get("sg_courses").filter(c => user.enrolled.includes(c.id));
  const assignments = ls.get("sg_assignments").filter(a => user.enrolled.includes(a.courseId));
  const submissions = ls.get("sg_submissions").filter(s => s.userId === user.id);
  const graded = submissions.filter(s => s.grade !== null);
  const avg = graded.length ? Math.round(graded.reduce((a, s) => a + s.grade, 0) / graded.length) : 0;
  const pending = assignments.filter(a => !submissions.find(s => s.assignmentId === a.id)).length;
  const upcoming = assignments.filter(a => daysLeft(a.due) >= 0 && daysLeft(a.due) <= 7 && !submissions.find(s => s.assignmentId === a.id));

  const stats = [
    { label: "Enrolled Courses", value: courses.length, icon: "📚", color: "#4f46e5" },
    { label: "Avg. Score", value: avg ? `${avg}%` : "--", icon: "🏆", color: "#d97706" },
    { label: "Pending Tasks", value: pending, icon: "📝", color: "#dc2626" },
    { label: "Submitted", value: submissions.length, icon: "✅", color: "#16a34a" },
  ];

  return (
    <div className="fade-up" style={{ padding: "32px 36px" }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, fontWeight: 700, marginBottom: 4, color: "var(--text-app)" }}>Good day, {user.name.split(" ")[0]} 👋</h1>
        <p style={{ color: "var(--text-aside)", fontSize: 14 }}>Here's your learning snapshot.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 26 }}>
        {stats.map((s, i) => (
          <div key={i} className="card fade-up" style={{ padding: 20, animationDelay: `${i * 0.07}s` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ fontSize: 11, color: "var(--text-aside)", fontWeight: 600, marginBottom: 7 }}>{s.label}</p>
                <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 30, fontWeight: 700, color: s.color }}>{s.value}</p>
              </div>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: s.color + "12", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 18 }}>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 style={{ fontWeight: 700, fontSize: 16, color: "var(--text-app)" }}>My Courses</h3>
            <button className="btn-g" style={{ fontSize: 12, padding: "6px 14px" }} onClick={() => nav("courses")}>Browse All</button>
          </div>
          {courses.length === 0
            ? <p style={{ color: "var(--text-aside)", fontSize: 13 }}>No courses enrolled. <span style={{ color: "#4f46e5", cursor: "pointer", fontWeight: 600 }} onClick={() => nav("courses")}>Browse →</span></p>
            : courses.map(c => {
              const sub = submissions.filter(s => assignments.find(a => a.id === s.assignmentId && a.courseId === c.id)).length;
              const total = assignments.filter(a => a.courseId === c.id).length;
              const pct = total ? Math.round((sub / total) * 100) : 0;
              return (
                <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 14px", background: "var(--student-item-bg)", borderRadius: 12, marginBottom: 10, border: "1px solid var(--student-item-border)" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: c.color + "10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{c.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 6, color: "var(--text-app)" }}>{c.title}</p>
                    <div className="prog"><div className="prog-f" style={{ width: `${pct}%`, background: `linear-gradient(90deg,${c.color},${c.color}cc)` }} /></div>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: c.color, minWidth: 36, textAlign: "right" }}>{pct}%</span>
                </div>
              );
            })}
        </div>

        <div className="card" style={{ padding: 24, display: "flex", flexDirection: "column" }}>
          <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 18, color: "var(--text-app)" }}>⏰ Deadlines</h3>
          {upcoming.length === 0
            ? <p style={{ color: "var(--text-aside)", fontSize: 13 }}>No urgent deadlines 🎉</p>
            : upcoming.map(a => {
              const d = daysLeft(a.due);
              return (
                <div key={a.id} style={{ padding: "10px 0", borderBottom: "1px solid var(--student-item-border)" }}>
                  <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 3, color: "var(--text-app)" }}>{a.title}</p>
                  <p style={{ fontSize: 11, color: d <= 2 ? "#dc2626" : d <= 4 ? "#d97706" : "var(--text-aside)" }}>Due in {d}d</p>
                </div>
              );
            })}
          <button className="btn-p" style={{ width: "100%", marginTop: "auto", padding: "11px" }} onClick={() => nav("assignments")}>Submit Assignment</button>
        </div>
      </div>
    </div>
  );
}
