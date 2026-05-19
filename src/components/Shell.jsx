export default function Shell({ user, page, nav, logout, theme, setTheme, children }) {
  const links = user.role === "admin"
    ? [{ id: "admin", icon: "⚡", label: "Admin Panel" }]
    : [
      { id: "dashboard", icon: "🏠", label: "Dashboard" },
      { id: "courses", icon: "📚", label: "Courses" },
      { id: "assignments", icon: "📝", label: "Assignments" },
    ];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside style={{
        width: 220,
        background: "var(--bg-aside)",
        borderRight: "1px solid var(--border-aside)",
        display: "flex",
        flexDirection: "column",
        position: "sticky",
        top: 0,
        height: "100vh",
        flexShrink: 0,
        transition: "background-color 0.3s ease, border-color 0.3s ease"
      }}>
        <div style={{ padding: "22px 18px 16px", borderBottom: "1px solid var(--border-divider)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={{ fontSize: 22 }}>🚀</span>
            <span className="gt-logo" style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 17 }}>Skylent</span>
          </div>
        </div>

        <nav style={{ flex: 1, padding: "16px 10px", display: "flex", flexDirection: "column", gap: 3 }}>
          <p style={{ fontSize: 10, color: "var(--sidebar-category)", fontWeight: 700, padding: "0 10px", marginBottom: 8, letterSpacing: 1.2 }}>MENU</p>
          {links.map(l => (
            <div key={l.id} className={`sl ${page === l.id ? "act" : ""}`} onClick={() => nav(l.id)}>
              <span style={{ fontSize: 17 }}>{l.icon}</span>
              <span>{l.label}</span>
            </div>
          ))}
        </nav>

        <div style={{ padding: "14px 10px", borderTop: "1px solid var(--border-divider)" }}>
          {/* Theme Selector Row */}
          <div style={{
            display: "flex", gap: 4, background: "var(--border-divider)",
            padding: 3, borderRadius: 8, marginBottom: 12
          }}>
            {[["light", "☀️"], ["dark", "🌙"], ["mix", "🌗"]].map(([t, emoji]) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                style={{
                  flex: 1, border: "none", background: theme === t ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : "transparent",
                  color: theme === t ? "#fff" : "var(--text-aside)", padding: "6px 0", borderRadius: 6, fontSize: 13,
                  boxShadow: theme === t ? "0 2px 8px rgba(99,102,241,0.2)" : "none", display: "flex", alignItems: "center", justifyContent: "center"
                }}
                title={`${t.charAt(0).toUpperCase() + t.slice(1)} Theme`}
              >
                {emoji}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", marginBottom: 8 }}>
            <div style={{
              width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#4f46e5,#8b5cf6)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0
            }}>{user.avatar}</div>
            <div style={{ overflow: "hidden", flex: 1 }}>
              <p style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "var(--text-aside-name)" }}>{user.name.split(" ")[0]}</p>
              <span style={{
                fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 10,
                background: user.role === "admin" ? "#f59e0b15" : "#6366f115",
                color: user.role === "admin" ? "#f59e0b" : "#a5b4fc"
              }}>
                {user.role === "admin" ? "⚡ admin" : "🎓 student"}
              </span>
            </div>
          </div>
          <button className="btn-g" style={{ width: "100%", fontSize: 13, padding: "8px" }} onClick={logout}>Logout</button>
        </div>
      </aside>

      <main style={{ flex: 1, overflowY: "auto", background: "var(--bg-app)", transition: "background-color 0.3s ease" }}>{children}</main>
    </div>
  );
}
