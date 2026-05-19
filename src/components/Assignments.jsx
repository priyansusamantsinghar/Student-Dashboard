import { useState, useRef } from "react";
import { ls } from "../utils/data";
import { fileToB64, fmtBytes, daysLeft, fmtDate } from "../utils/helpers";

export default function Assignments({ user, showToast, nav }) {
  const courses = ls.get("sg_courses").filter(c => user.enrolled.includes(c.id));
  const assignments = ls.get("sg_assignments").filter(a => user.enrolled.includes(a.courseId));
  const [submissions, setSubmissions] = useState(ls.get("sg_submissions").filter(s => s.userId === user.id));
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ assignmentId: "", text: "", fileName: "", fileData: null, fileSize: 0 });
  const [drag, setDrag] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { showToast("Max file size is 5 MB", "error"); return; }
    setUploading(true);
    try {
      const b64 = await fileToB64(file);
      setForm(f => ({ ...f, fileName: file.name, fileData: b64, fileSize: file.size }));
    } catch { showToast("Could not read file", "error"); }
    setUploading(false);
  };

  const submit = () => {
    if (!form.assignmentId || !form.text.trim()) { showToast("Select assignment and add description", "error"); return; }
    if (submissions.find(s => s.assignmentId === +form.assignmentId)) { showToast("Already submitted!", "error"); return; }
    const all = ls.get("sg_submissions");
    const newS = {
      id: Date.now(), assignmentId: +form.assignmentId, userId: user.id, text: form.text.trim(),
      fileName: form.fileName || null, fileData: form.fileData || null, fileSize: form.fileSize || 0,
      submittedAt: new Date().toISOString(), grade: null, feedback: null
    };
    all.push(newS);
    ls.set("sg_submissions", all);
    setSubmissions(p => [...p, newS]);
    setForm({ assignmentId: "", text: "", fileName: "", fileData: null, fileSize: 0 });
    setModal(false);
    showToast("Assignment submitted! ✓");
  };

  const download = (sub) => {
    if (!sub.fileData) return;
    const a = document.createElement("a"); a.href = sub.fileData; a.download = sub.fileName; a.click();
  };

  const openModal = (assign = null) => {
    if (assign) {
      setForm({ assignmentId: String(assign.id), text: "", fileName: "", fileData: null, fileSize: 0 });
      setModal(true);
    } else {
      if (user.enrolled.length === 0) {
        showToast("Please enroll in a course first!", "error");
        return;
      }
      const available = assignments.filter(a => !submissions.find(s => s.assignmentId === a.id));
      if (available.length === 0) {
        showToast("All assignments for your courses are submitted!", "success");
        return;
      }
      setForm({ assignmentId: "", text: "", fileName: "", fileData: null, fileSize: 0 });
      setModal(true);
    }
  };

  return (
    <div className="fade-up container-padding">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 4, color: "var(--text-app)" }}>📝 Assignments</h1>
          <p style={{ color: "var(--text-aside)", fontSize: 14 }}>Track and submit your coursework</p>
        </div>
        {user.enrolled.length > 0 && assignments.length > 0 && (
          <button className="btn-p" onClick={() => openModal()} style={{ padding: "11px 22px" }}>+ New Submission</button>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fade-in" style={{ position: "fixed", inset: 0, background: "rgba(15, 23, 42, 0.4)", backdropFilter: "blur(4px)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
          onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="card fade-up" style={{ width: "100%", maxWidth: 500, padding: 30, position: "relative" }}>
            <button onClick={() => setModal(false)}
              style={{ position: "absolute", top: 16, right: 16, background: "var(--bg-inp)", border: "none", color: "var(--text-aside)", fontSize: 14, width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
            <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 22, color: "var(--text-app)" }}>Submit Assignment</h3>

            <div style={{ marginBottom: 14 }}>
              <label className="lbl">SELECT ASSIGNMENT *</label>
              <div className="csel">
                <select className="inp" value={form.assignmentId} onChange={e => setForm({ ...form, assignmentId: e.target.value })} style={{ paddingRight: 36 }}>
                  <option value="">-- Choose an assignment --</option>
                  {assignments.map(a => {
                    const isSubbed = submissions.find(s => s.assignmentId === a.id);
                    if (isSubbed && String(a.id) !== form.assignmentId) return null;
                    return (
                      <option key={a.id} value={a.id}>
                        {courses.find(c => c.id === a.courseId)?.emoji} {courses.find(c => c.id === a.courseId)?.title}: {a.title} ({a.points} pts) {isSubbed ? "(Submitted)" : ""}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label className="lbl">DESCRIPTION / LINK *</label>
              <textarea className="inp" rows={3} placeholder="Describe your work or paste a GitHub / Figma link…"
                value={form.text} onChange={e => setForm({ ...form, text: e.target.value })} style={{ resize: "vertical" }} />
            </div>

            {/* Drag-and-drop file zone */}
            <div style={{ marginBottom: 20 }}>
              <label className="lbl">ATTACH FILE <span style={{ color: "var(--text-placeholder)" }}>(optional · max 5 MB)</span></label>
              <div className={`drop ${drag ? "drag" : ""}`}
                onDragOver={e => { e.preventDefault(); setDrag(true); }}
                onDragLeave={() => setDrag(false)}
                onDrop={e => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]); }}
                onClick={() => fileRef.current.click()}>
                <input ref={fileRef} type="file" style={{ display: "none" }} accept="*/*" onChange={e => handleFile(e.target.files[0])} />
                {uploading
                  ? <p style={{ color: "#4f46e5", fontSize: 13, fontWeight: 500 }}>Reading file…</p>
                  : form.fileName
                    ? <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center" }}>
                      <span style={{ fontSize: 24 }}>📎</span>
                      <div style={{ textAlign: "left" }}>
                        <p style={{ fontSize: 13, fontWeight: 600, color: "#4f46e5" }}>{form.fileName}</p>
                        <p style={{ fontSize: 11, color: "var(--text-aside)" }}>{fmtBytes(form.fileSize)}</p>
                      </div>
                      <button style={{ marginLeft: "auto", background: "#ef444408", border: "none", borderRadius: 6, color: "#ef4444", padding: "4px 10px", fontSize: 12, fontWeight: 500 }}
                        onClick={e => { e.stopPropagation(); setForm(f => ({ ...f, fileName: "", fileData: null, fileSize: 0 })); }}>✕ Remove</button>
                    </div>
                    : <>
                      <span style={{ fontSize: 32, display: "block", marginBottom: 8 }}>☁️</span>
                      <p style={{ fontSize: 13, color: "var(--text-aside)" }}>Drag & drop or <span style={{ color: "#4f46e5", fontWeight: 600 }}>click to browse</span></p>
                      <p style={{ fontSize: 11, color: "var(--text-placeholder)", marginTop: 4 }}>PDF, ZIP, images, notebooks, docs…</p>
                    </>
                }
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-g" style={{ flex: 1 }} onClick={() => setModal(false)}>Cancel</button>
              <button className="btn-p" style={{ flex: 2, padding: "12px" }} onClick={submit}>Submit →</button>
            </div>
          </div>
        </div>
      )}

      {/* Rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {assignments.map(a => {
          const sub = submissions.find(s => s.assignmentId === a.id);
          const course = courses.find(c => c.id === a.courseId);
          const d = daysLeft(a.due);
          const over = d < 0;
          const bc = sub ? (sub.grade != null ? "#10b981" : "#f59e0b") : (over ? "#dc2626" : "#6366f1");
          return (
            <div key={a.id} className="card assignment-card" style={{ borderLeft: `4px solid ${bc}` }}>
              <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flex: 1 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: course?.color + "10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0, marginTop: 2 }}>{course?.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 2, color: "var(--text-app)" }}>{a.title}</p>
                  <p style={{ color: "var(--text-aside)", fontSize: 12, marginBottom: 4 }}>{course?.title} • Due {fmtDate(a.due)}</p>
                  {sub?.text && <p style={{ fontSize: 12, color: "var(--sub-desc-text)", background: "var(--sub-desc-bg)", padding: "6px 10px", borderRadius: 8, marginBottom: 4, border: "1px solid var(--sub-desc-border)" }}>💬 {sub.text}</p>}
                  {sub?.fileName && (
                    <button onClick={() => download(sub)}
                      style={{ background: "rgba(99, 102, 241, 0.05)", border: "1px solid rgba(99, 102, 241, 0.1)", borderRadius: 7, color: "#4f46e5", padding: "5px 10px", fontSize: 11, fontWeight: 600, marginTop: 2 }}>
                      📎 {sub.fileName} {sub.fileSize ? `· ${fmtBytes(sub.fileSize)}` : ""} — Download ↓
                    </button>
                  )}
                  {sub?.feedback && <p style={{ fontSize: 11, color: "#16a34a", marginTop: 5, fontWeight: 500 }}>💬 Feedback: {sub.feedback}</p>}
                  
                  {/* Direct Action Button to Submit */}
                  {!sub && (
                    <div style={{ marginTop: 8 }}>
                      <button className={over ? "btn-g" : "btn-p"} 
                        style={{ 
                          fontSize: 12, 
                          padding: "6px 14px", 
                          borderColor: over ? "#dc2626" : "", 
                          color: over ? "#dc2626" : "#fff",
                          background: over ? "rgba(220, 38, 38, 0.04)" : ""
                        }} 
                        onClick={() => openModal(a)}>
                        {over ? "⚠️ Submit Late →" : "Submit Work →"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="assignment-right">
                {sub
                  ? sub.grade != null
                    ? <><span className="badge" style={{ background: "#10b98110", color: "#16a34a", display: "block", marginBottom: 5 }}>✓ Graded</span>
                      <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 24, fontWeight: 700, color: "#16a34a" }}>{sub.grade}%</span></>
                    : <span className="badge" style={{ background: "#f59e0b10", color: "#d97706" }}>⏳ Under Review</span>
                  : over
                    ? <span className="badge" style={{ background: "#dc262610", color: "#dc2626" }}>Overdue</span>
                    : <span className="badge" style={{ background: "#6366f110", color: "#4f46e5" }}>Due in {d}d</span>
                }
                <p style={{ fontSize: 11, color: "var(--text-placeholder)", marginTop: 6, fontWeight: 700 }}>{a.points} pts</p>
              </div>
            </div>
          );
        })}

        {/* 1. Empty State: Not Enrolled in Any Course */}
        {user.enrolled.length === 0 && (
          <div className="card fade-up" style={{ padding: "40px 24px", textAlign: "center" }}>
            <span style={{ fontSize: 44, display: "block", marginBottom: 14 }}>📚</span>
            <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 8, color: "var(--text-app)" }}>Not Enrolled in Courses</h3>
            <p style={{ color: "var(--text-aside)", fontSize: 13, marginBottom: 20, maxWidth: 360, marginLeft: "auto", marginRight: "auto", lineHeight: 1.6 }}>
              To view and submit assignments, you need to enroll in at least one course from the library.
            </p>
            <button className="btn-p" onClick={() => nav("courses")}>Browse Course Library →</button>
          </div>
        )}

        {/* 2. Empty State: Enrolled in Courses, But No Assignments Seeded */}
        {user.enrolled.length > 0 && assignments.length === 0 && (
          <div className="card fade-up" style={{ padding: "40px 24px", textAlign: "center" }}>
            <span style={{ fontSize: 44, display: "block", marginBottom: 14 }}>🎉</span>
            <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 8, color: "var(--text-app)" }}>No Assignments Yet</h3>
            <p style={{ color: "var(--text-aside)", fontSize: 13, maxWidth: 360, marginLeft: "auto", marginRight: "auto", lineHeight: 1.6 }}>
              There are no assignments posted for your enrolled courses yet. Enjoy the free time!
            </p>
          </div>
        )}

        {/* 3. Success State: Enrolled in Courses and All Assignments Have Been Submitted */}
        {assignments.length > 0 && assignments.length === submissions.length && (
          <div className="card fade-up" style={{ padding: "26px 20px", textAlign: "center", borderLeft: "4px solid #10b981", display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 32 }}>🏆</span>
            <div style={{ textAlign: "left", flex: 1 }}>
              <h4 style={{ fontWeight: 700, fontSize: 15, color: "var(--text-app)", marginBottom: 2 }}>All Caught Up!</h4>
              <p style={{ color: "var(--text-aside)", fontSize: 12 }}>You have submitted all assignments for your courses. Outstanding work!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
