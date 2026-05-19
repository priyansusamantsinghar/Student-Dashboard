import { useState } from "react";
import { ls } from "../utils/data";

export default function Courses({ user, showToast }) {
  const [courses, setCourses] = useState(ls.get("sg_courses"));
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const enroll = (cid) => {
    const users = ls.get("sg_users");
    const idx = users.findIndex(u => u.id === user.id);
    if (users[idx].enrolled.includes(cid)) { showToast("Already enrolled!", "error"); return; }
    users[idx].enrolled.push(cid);
    ls.set("sg_users", users);
    user.enrolled.push(cid);
    const updated = ls.get("sg_courses").map(c => c.id === cid ? { ...c, students: c.students + 1 } : c);
    ls.set("sg_courses", updated);
    setCourses(updated);
    showToast(`Enrolled in ${updated.find(c => c.id === cid).title}!`);
  };

  const filtered = courses
    .filter(c => filter === "all" || (filter === "enrolled" ? user.enrolled.includes(c.id) : !user.enrolled.includes(c.id)))
    .filter(c => c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-up" style={{ padding: "32px 36px" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 4, color: "var(--text-app)" }}>📚 Course Library</h1>
        <p style={{ color: "var(--text-aside)", fontSize: 14 }}>Explore and enroll in courses</p>
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 22, alignItems: "center", flexWrap: "wrap" }}>
        <input className="inp" placeholder="Search courses…" value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 260 }} />
        <div style={{ display: "flex", gap: 6 }}>
          {["all", "enrolled", "available"].map(f => (
            <button key={f} className={`tab ${filter === f ? "act" : ""}`}
              style={{ padding: "8px 16px", background: filter === f ? "" : "var(--bg-card)", border: filter === f ? "none" : "1px solid var(--border-card)", fontSize: 12 }}
              onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}>
        {filtered.map((c, i) => {
          const enrolled = user.enrolled.includes(c.id);
          return (
            <div key={c.id} className="card fade-up" style={{ padding: 24, animationDelay: `${i * 0.06}s`, borderTop: `3px solid ${c.color}`, background: "var(--course-card-bg)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: c.color + "12", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>{c.emoji}</div>
                <span className="badge" style={{ background: enrolled ? "#10b98118" : "var(--badge-bg)", color: enrolled ? "#059669" : "var(--text-aside)" }}>
                  {enrolled ? "✓ Enrolled" : c.level}
                </span>
              </div>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 17, marginBottom: 5, color: "var(--text-app)" }}>{c.title}</h3>
              <p style={{ color: "var(--text-aside)", fontSize: 13, marginBottom: 14 }}>{c.instructor}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
                <span className="tag">⏱ {c.duration}</span>
                <span className="tag">📖 {c.lessons} lessons</span>
                <span className="tag">👥 {c.students}</span>
              </div>
              <button className={enrolled ? "btn-g" : "btn-p"} style={{ width: "100%", padding: "10px" }}
                onClick={() => !enrolled && enroll(c.id)} disabled={enrolled}>
                {enrolled ? "Continue Learning →" : "Enroll Now"}
              </button>
            </div>
          );
        })}
        {filtered.length === 0 && <p style={{ color: "var(--text-aside)", fontSize: 13, gridColumn: "1/-1" }}>No courses found.</p>}
      </div>
    </div>
  );
}
