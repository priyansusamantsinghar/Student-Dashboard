import { useState, useEffect } from "react";
import { initLS } from "./utils/data";
import { G } from "./styles/global";

import Login from "./components/Login";
import Shell from "./components/Shell";
import Dashboard from "./components/Dashboard";
import Courses from "./components/Courses";
import Assignments from "./components/Assignments";
import Admin from "./components/Admin";

export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem("sg_theme") || "mix");

  useEffect(() => { initLS(); }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("sg_theme", theme);
  }, [theme]);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };
  const nav = (p) => setPage(p);
  const logout = () => { setUser(null); setPage("login"); };

  return (
    <div style={{ fontFamily: "'DM Sans',sans-serif", minHeight: "100vh" }}>
      <style>{G}</style>

      {toast && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 9999,
          background: toast.type === "success" ? "linear-gradient(135deg,#10b981,#059669)" : "linear-gradient(135deg,#ef4444,#dc2626)",
          color: "#fff", padding: "12px 18px", borderRadius: 12, fontWeight: 600, fontSize: 14,
          boxShadow: "0 12px 40px rgba(0, 0, 0, 0.15)", animation: "fadeUp .3s ease", display: "flex", alignItems: "center", gap: 8
        }}>
          {toast.type === "success" ? "✓" : "✕"} {toast.msg}
        </div>
      )}

      {page === "login" && <Login setUser={setUser} nav={nav} showToast={showToast} theme={theme} setTheme={setTheme} />}
      {page !== "login" && user && (
        <Shell user={user} page={page} nav={nav} logout={logout} theme={theme} setTheme={setTheme}>
          {page === "dashboard" && <Dashboard user={user} nav={nav} />}
          {page === "courses" && <Courses user={user} showToast={showToast} />}
          {page === "assignments" && <Assignments user={user} showToast={showToast} nav={nav} />}
          {page === "admin" && user.role === "admin" && <Admin showToast={showToast} />}
        </Shell>
      )}
    </div>
  );
}
