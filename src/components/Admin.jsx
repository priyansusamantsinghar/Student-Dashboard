import { useState } from "react";
import { ls } from "../utils/data";
import { fmtDate, fmtBytes } from "../utils/helpers";

export default function Admin({ showToast }) {
  const [students, setStudents] = useState(ls.get("sg_users").filter(u => u.role === "student"));
  const [submissions, setSubmissions] = useState(ls.get("sg_submissions"));
  const courses = ls.get("sg_courses");
  const assignments = ls.get("sg_assignments");
  const [sel, setSel] = useState(null);
  const [grading, setGrading] = useState({});

  const handleStudentSelect = (student) => {
    const isAlreadySelected = sel?.id === student.id;
    setSel(isAlreadySelected ? null : student);
    if (!isAlreadySelected && window.innerWidth <= 900) {
      setTimeout(() => {
        const element = document.getElementById("admin-details-panel");
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  const getStats = (s) => {
    const subs = submissions.filter(x => x.userId === s.id);
    const graded = subs.filter(x => x.grade != null);
    return {
      subs: subs.length,
      avg: graded.length ? Math.round(graded.reduce((a, x) => a + x.grade, 0) / graded.length) : 0,
      pending: assignments.filter(a => s.enrolled.includes(a.courseId) && !subs.find(x => x.assignmentId === a.id)).length,
    };
  };

  const saveGrade = (subId) => {
    const g = grading[subId] || {};
    const score = parseInt(g.score);
    if (isNaN(score) || score < 0 || score > 100) { showToast("Enter a valid score (0–100)", "error"); return; }
    const all = ls.get("sg_submissions").map(s => s.id === subId ? { ...s, grade: score, feedback: g.feedback || null } : s);
    ls.set("sg_submissions", all);
    setSubmissions(all);
    setGrading(p => ({ ...p, [subId]: { ...p[subId], saved: true } }));
    showToast("Grade saved!");
  };

  const download = (sub) => {
    if (!sub.fileData) return;
    const a = document.createElement("a"); a.href = sub.fileData; a.download = sub.fileName; a.click();
  };

  return (
    <div className="fade-up container-padding">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 4, color: "var(--text-app)" }}>⚡ Admin Panel</h1>
        <p style={{ color: "var(--text-aside)", fontSize: 14 }}>Monitor students and grade submissions</p>
      </div>

      {/* Summary */}
      <div className="grid-stats" style={{ marginBottom: 26 }}>
        {[
          { label: "Total Students", value: students.length, color: "#4f46e5", icon: "👥" },
          { label: "Total Courses", value: courses.length, color: "#d97706", icon: "📚" },
          { label: "Submissions", value: submissions.length, color: "#16a34a", icon: "📝" },
          { label: "Pending Grading", value: submissions.filter(s => s.grade === null).length, color: "#dc2626", icon: "🔔" },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: 11, color: "var(--text-aside)", fontWeight: 600, marginBottom: 7 }}>{s.label}</p>
                <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 30, fontWeight: 700, color: s.color }}>{s.value}</p>
              </div>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: s.color + "10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-admin-split" style={{ alignItems: "start" }}>
        {/* Student list */}
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: "var(--text-app)" }}>Students</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {students.map(s => {
              const st = getStats(s); const ac = sel?.id === s.id;
              return (
                <div key={s.id} onClick={() => handleStudentSelect(s)}
                  style={{ padding: "12px 14px", background: ac ? "rgba(99, 102, 241, 0.05)" : "var(--student-item-bg)", border: `1px solid ${ac ? "#6366f1" : "var(--student-item-border)"}`, borderRadius: 12, cursor: "pointer", transition: "all .15s" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#4f46e5,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff", flexShrink: 0 }}>{s.avatar}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 600, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "var(--text-app)" }}>{s.name}</p>
                      <p style={{ fontSize: 11, color: "var(--text-aside)" }}>{s.enrolled.length} course{s.enrolled.length !== 1 ? "s" : ""} · {st.pending} pending</p>
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 15, color: st.avg >= 80 ? "#16a34a" : st.avg >= 60 ? "#d97706" : "var(--text-aside)" }}>
                      {st.avg || "--"}{st.avg ? "%" : ""}
                    </span>
                  </div>
                  <div className="prog"><div className="prog-f" style={{ width: `${st.avg}%`, background: st.avg >= 80 ? "#16a34a" : st.avg >= 60 ? "#d97706" : "#dc2626" }} /></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detail + grading */}
        <div id="admin-details-panel" className="card" style={{ padding: 24, maxHeight: "72vh", overflowY: "auto" }}>
          {!sel
            ? <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 200, color: "var(--text-placeholder)", gap: 10 }}>
              <span style={{ fontSize: 48 }}>👈</span>
              <p style={{ fontSize: 14, fontWeight: 500 }}>Select a student to view & grade</p>
            </div>
            : (() => {
              const st = getStats(sel);
              const allSubs = submissions.filter(s => s.userId === sel.id);
              const enrolled = courses.filter(c => sel.enrolled.includes(c.id));
              return (
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                    <div style={{ width: 50, height: 50, borderRadius: "50%", background: "linear-gradient(135deg,#4f46e5,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, fontWeight: 700, color: "#fff" }}>{sel.avatar}</div>
                    <div>
                      <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 17, color: "var(--text-app)" }}>{sel.name}</h3>
                      <p style={{ color: "var(--text-aside)", fontSize: 12 }}>{sel.email}</p>
                    </div>
                  </div>

                  <div className="grid-admin-stats" style={{ marginBottom: 20 }}>
                    {[["Avg Score", `${st.avg || "--"}${st.avg ? "%" : ""}`, st.avg >= 80 ? "#16a34a" : st.avg >= 60 ? "#d97706" : "#dc2626"],
                    ["Submitted", st.subs, "#4f46e5"], ["Pending", st.pending, "#d97706"]].map(([l, v, c]) => (
                      <div key={l} style={{ background: "var(--student-item-bg)", borderRadius: 10, padding: "10px", textAlign: "center", border: "1px solid var(--student-item-border)" }}>
                        <p style={{ fontSize: 10, color: "var(--text-aside)", marginBottom: 4, fontWeight: 600 }}>{l}</p>
                        <p style={{ fontSize: 20, fontWeight: 700, color: c }}>{v}</p>
                      </div>
                    ))}
                  </div>

                  <p style={{ fontSize: 11, color: "var(--text-aside)", fontWeight: 700, marginBottom: 8, letterSpacing: .05 }}>ENROLLED COURSES</p>
                  {enrolled.map(c => (
                    <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", background: "var(--student-item-bg)", borderRadius: 8, marginBottom: 6, border: "1px solid var(--student-item-border)" }}>
                      <span>{c.emoji}</span><span style={{ fontSize: 13, color: "var(--text-app)", fontWeight: 500 }}>{c.title}</span>
                    </div>
                  ))}

                  <p style={{ fontSize: 11, color: "var(--text-aside)", fontWeight: 700, margin: "18px 0 10px", letterSpacing: .05 }}>SUBMISSIONS & GRADING</p>
                  {allSubs.length === 0
                    ? <p style={{ color: "var(--text-aside)", fontSize: 13 }}>No submissions yet.</p>
                    : allSubs.map(sub => {
                      const a = assignments.find(x => x.id === sub.assignmentId);
                      const c = courses.find(x => x.id === a?.courseId);
                      const gState = grading[sub.id] || { score: sub.grade != null ? String(sub.grade) : "", feedback: sub.feedback || "", saved: sub.grade != null };
                      return (
                        <div key={sub.id} style={{ background: "var(--student-item-bg)", borderRadius: 12, padding: 16, marginBottom: 12, border: `1px solid ${sub.grade != null ? "rgba(22, 163, 74, 0.15)" : "var(--student-item-border)"}` }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                            <div>
                              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-app)" }}>{a?.title}</p>
                              <p style={{ fontSize: 11, color: "var(--text-aside)" }}>{c?.emoji} {c?.title} · {fmtDate(sub.submittedAt)}</p>
                            </div>
                            <span className="badge" style={{ background: sub.grade != null ? "#10b98110" : "#f59e0b10", color: sub.grade != null ? "#16a34a" : "#d97706", flexShrink: 0 }}>
                              {sub.grade != null ? `✓ ${sub.grade}%` : "Pending"}
                            </span>
                          </div>

                          {/* Student's text */}
                          <div style={{ background: "var(--bg-card)", borderRadius: 8, padding: "8px 12px", marginBottom: 10, fontSize: 12, color: "var(--sub-desc-text)", lineHeight: 1.6, border: "1px solid var(--border-card)" }}>
                            💬 {sub.text}
                          </div>

                          {/* File download */}
                          {sub.fileName && (
                            <button onClick={() => download(sub)}
                              style={{ background: "rgba(99, 102, 241, 0.05)", border: "1px solid rgba(99, 102, 241, 0.1)", borderRadius: 8, color: "#4f46e5", padding: "7px 12px", fontSize: 12, fontWeight: 600, marginBottom: 10, width: "100%", textAlign: "left" }}>
                              📎 {sub.fileName} {sub.fileSize ? `(${fmtBytes(sub.fileSize)})` : ""} — Download ↓
                            </button>
                          )}

                          {/* Grading */}
                          <div className="admin-grade-row">
                            <div style={{ width: 90 }}>
                              <label className="lbl">SCORE (0-100)</label>
                              <input className="inp" type="number" min={0} max={100} placeholder="85"
                                style={{ padding: "8px 10px", fontSize: 13 }}
                                value={gState.score}
                                onChange={e => setGrading(p => ({ ...p, [sub.id]: { ...p[sub.id] || {}, score: e.target.value, saved: false } }))} />
                            </div>
                            <div style={{ flex: 1 }}>
                              <label className="lbl">FEEDBACK</label>
                              <input className="inp" placeholder="Great work! Keep it up…"
                                style={{ padding: "8px 10px", fontSize: 13 }}
                                value={gState.feedback}
                                onChange={e => setGrading(p => ({ ...p, [sub.id]: { ...p[sub.id] || {}, feedback: e.target.value, saved: false } }))} />
                            </div>
                            <button className="btn-p" style={{ padding: "9px 14px", fontSize: 12, flexShrink: 0 }}
                              onClick={() => saveGrade(sub.id)}>
                              {grading[sub.id]?.saved ? "✓ Saved" : "Grade"}
                            </button>
                          </div>
                        </div>
                      );
                    })
                  }
                </div>
              );
            })()
          }
        </div>
      </div>

      {/* Stack note */}
      <div className="card" style={{ padding: 22, marginTop: 20, borderLeft: "4px solid #6366f1" }}>
        <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 10, color: "var(--text-app)" }}>📋 Project Overview</h3>
        <p style={{ fontSize: 13, color: "var(--text-aside)", lineHeight: 1.9 }}>
          <strong style={{ color: "#4f46e5" }}>Tech Stack:</strong> React (functional components + hooks) with custom light, dark, and hybrid mix theme switching using CSS variables. LocalStorage is the full database — storing users, courses, assignments, submissions, and base64-encoded uploaded files with zero backend.<br />
          <strong style={{ color: "#4f46e5" }}>Auth:</strong> Sign In / Sign Up with a role dropdown (🎓 Student / ⚡ Admin). New accounts are written to localStorage instantly. Forgot Password option is fully simulated.<br />
          <strong style={{ color: "#4f46e5" }}>Student Flow:</strong> Login → Dashboard (stats + progress) → Courses (enroll) → Assignments (submit with drag-and-drop file upload stored as base64).<br />
          <strong style={{ color: "#4f46e5" }}>Admin Tracking:</strong> Click any student to see their enrolled courses, avg score, all submissions with downloadable files, and grade each with a score + feedback — persisted instantly to localStorage.
        </p>
      </div>
    </div>
  );
}
