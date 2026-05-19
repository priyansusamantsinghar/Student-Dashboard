import { useState } from "react";
import { ls } from "../utils/data";
import { initials } from "../utils/helpers";

export default function Login({ setUser, nav, showToast, theme, setTheme }) {
  const [tab, setTab] = useState("signin");
  const [role, setRole] = useState("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  const go = (cb) => {
    setErr("");
    setLoading(true);
    setTimeout(() => {
      cb();
      setLoading(false);
    }, 650);
  };

  const signIn = () => go(() => {
    const u = ls.get("sg_users").find(u => u.email === email && u.password === pass && u.role === role);
    if (u) {
      setUser(u);
      nav(u.role === "admin" ? "admin" : "dashboard");
      showToast(`Welcome back, ${u.name.split(" ")[0]}! 👋`);
    } else {
      setErr("Invalid credentials or wrong role selected.");
    }
  });

  const signUp = () => {
    if (!name.trim()) return setErr("Full name is required.");
    if (!email.includes("@")) return setErr("Enter a valid email address.");
    if (pass.length < 6) return setErr("Password must be at least 6 characters.");
    if (pass !== confirm) return setErr("Passwords do not match.");
    go(() => {
      const users = ls.get("sg_users");
      if (users.find(u => u.email === email)) return setErr("Email already registered.");
      const newUser = { id: Date.now(), name: name.trim(), email, password: pass, role, avatar: initials(name.trim()), enrolled: [] };
      users.push(newUser);
      ls.set("sg_users", users);
      setUser(newUser);
      nav(role === "admin" ? "admin" : "dashboard");
      showToast(`Account created! Welcome, ${name.split(" ")[0]} 🎉`);
    });
  };

  const handleResetPassword = () => {
    if (!forgotEmail.includes("@")) {
      setErr("Enter a valid email address.");
      return;
    }
    go(() => {
      const userExists = ls.get("sg_users").find(u => u.email === forgotEmail);
      if (userExists) {
        showToast(`Reset link sent to ${forgotEmail}! 📧`, "success");
        setForgotMode(false);
        setForgotEmail("");
      } else {
        setErr("Email address not found in our records.");
      }
    });
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      background: "var(--bg-app)",
      color: "var(--text-app)",
      position: "relative",
      overflow: "hidden"
    }}>
      <style>{`
        .login-visual {
          display: flex;
        }
        @media (max-width: 900px) {
          .login-visual {
            display: none !important;
          }
        }
      `}</style>

      {/* Floating Theme Selector Bubble */}
      <div style={{
        position: "absolute", top: 20, right: 20, zIndex: 10,
        display: "flex", gap: 4, background: "var(--bg-card)",
        border: "1px solid var(--border-card)", padding: 4, borderRadius: 10,
        boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
      }}>
        {[["light", "☀️"], ["dark", "🌙"], ["mix", "🌗"]].map(([t, emoji]) => (
          <button
            key={t}
            onClick={() => setTheme(t)}
            style={{
              border: "none", background: theme === t ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : "transparent",
              color: theme === t ? "#fff" : "var(--text-aside)", padding: "6px 12px", borderRadius: 7, fontSize: 12,
              fontWeight: 600, display: "flex", alignItems: "center", gap: 4
            }}
            title={`${t.charAt(0).toUpperCase() + t.slice(1)} Theme`}
          >
            <span>{emoji}</span>
            <span className="theme-btn-text" style={{ textTransform: "capitalize" }}>{t}</span>
          </button>
        ))}
      </div>

      {/* Decorative Blur Backgrounds */}
      <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: "var(--brand-glow)", top: -200, left: -200, pointerEvents: "none" }} />
      <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "var(--brand-glow)", bottom: -150, left: 100, pointerEvents: "none" }} />

      {/* Left side: Login Panel */}
      <div style={{
        flex: "1 1 50%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 24px",
        zIndex: 2
      }}>
        <div className="fade-up" style={{ width: "100%", maxWidth: 400 }}>
          {/* Brand */}
          <div style={{ textAlign: "left", marginBottom: 32 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "var(--brand-bg)", border: "1px solid var(--brand-border)", borderRadius: 14, padding: "8px 18px", marginBottom: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
              <span style={{ fontSize: 22 }}>🚀</span>
              <span className="gt-brand" style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 18 }}>Skylent Global</span>
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 6, color: "var(--text-app)" }}>
              {forgotMode ? "Reset Password" : tab === "signin" ? "Welcome back" : "Get started"}
            </h2>
            <p style={{ color: "var(--text-aside)", fontSize: 14 }}>
              {forgotMode ? "We'll help you secure your account credentials." : "Please enter your details to proceed."}
            </p>
          </div>

          <div className="card" style={{ padding: 28 }}>
            {forgotMode ? (
              /* FORGOT PASSWORD FORM */
              <div>
                <div style={{ marginBottom: 20 }}>
                  <label className="lbl">EMAIL ADDRESS</label>
                  <input
                    className="inp"
                    type="email"
                    placeholder="you@skylent.in"
                    value={forgotEmail}
                    onChange={e => setForgotEmail(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleResetPassword()}
                  />
                </div>

                {err && (
                  <div style={{ background: "#ef444408", border: "1px solid #ef444420", borderRadius: 8, padding: "10px 14px", color: "#ef4444", fontSize: 13, marginBottom: 16, display: "flex", gap: 8 }}>
                    ⚠ {err}
                  </div>
                )}

                <button
                  className="btn-p"
                  style={{ width: "100%", padding: "12px", fontSize: 14, marginBottom: 14 }}
                  onClick={handleResetPassword}
                  disabled={loading}
                >
                  {loading ? "Sending link..." : "Send Reset Link →"}
                </button>

                <button
                  className="btn-g"
                  style={{ width: "100%", padding: "11px", fontSize: 13 }}
                  onClick={() => {
                    setForgotMode(false);
                    setErr("");
                  }}
                >
                  Back to Sign In
                </button>
              </div>
            ) : (
              /* SIGN IN / SIGN UP FORM */
              <div>
                {/* Sign In / Sign Up tabs */}
                <div style={{ display: "flex", background: "var(--student-item-bg)", border: "1px solid var(--border-card)", borderRadius: 10, padding: 4, marginBottom: 24, gap: 4 }}>
                  {[["signin", "Sign In"], ["signup", "Sign Up"]].map(([t, l]) => (
                    <button key={t} className={`tab ${tab === t ? "act" : ""}`} style={{ flex: 1, padding: "8px 12px" }}
                      onClick={() => { setTab(t); setErr(""); }}>
                      {l}
                    </button>
                  ))}
                </div>

                {/* Role dropdown */}
                <div style={{ marginBottom: 16 }}>
                  <label className="lbl">LOGIN AS</label>
                  <div className="csel">
                    <select className="inp" value={role} onChange={e => setRole(e.target.value)} style={{ paddingLeft: 42, paddingRight: 36 }}>
                      <option value="student">🎓  Student</option>
                      <option value="admin">⚡  Admin</option>
                    </select>
                    <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 18, pointerEvents: "none" }}>
                      {role === "student" ? "🎓" : "⚡"}
                    </span>
                  </div>
                </div>

                {/* Name (sign up only) */}
                {tab === "signup" && (
                  <div style={{ marginBottom: 14 }}>
                    <label className="lbl">FULL NAME</label>
                    <input className="inp" placeholder="e.g. Priyanshu Sharma" value={name} onChange={e => setName(e.target.value)} />
                  </div>
                )}

                <div style={{ marginBottom: 14 }}>
                  <label className="lbl">EMAIL ADDRESS</label>
                  <input className="inp" type="email" placeholder={role === "admin" ? "admin@skylent.in" : "you@skylent.in"} value={email} onChange={e => setEmail(e.target.value)} />
                </div>

                <div style={{ marginBottom: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <label className="lbl" style={{ margin: 0 }}>PASSWORD</label>
                    {tab === "signin" && (
                      <button
                        type="button"
                        onClick={() => {
                          setForgotMode(true);
                          setErr("");
                        }}
                        style={{ background: "none", border: "none", color: "#6366f1", fontSize: 11, fontWeight: 600, padding: 0, cursor: "pointer" }}
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <input className="inp" type="password" placeholder="••••••••" value={pass} onChange={e => setPass(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && (tab === "signin" ? signIn() : signUp())} />
                </div>

                {tab === "signup" && (
                  <div style={{ marginBottom: 20 }}>
                    <label className="lbl">CONFIRM PASSWORD</label>
                    <input className="inp" type="password" placeholder="••••••••" value={confirm} onChange={e => setConfirm(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && signUp()} />
                  </div>
                )}

                {err && (
                  <div style={{ background: "#ef444408", border: "1px solid #ef444420", borderRadius: 8, padding: "10px 14px", color: "#ef4444", fontSize: 13, marginBottom: 16, display: "flex", gap: 8 }}>
                    ⚠ {err}
                  </div>
                )}

                <button className="btn-p" style={{ width: "100%", padding: "12px", fontSize: 14 }}
                  onClick={tab === "signin" ? signIn : signUp} disabled={loading}>
                  {loading
                    ? <span style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
                      <span style={{ width: 14, height: 14, border: "2px solid #fff4", borderTopColor: "#fff", borderRadius: "50%", animation: "spin .7s linear infinite", display: "inline-block" }} />
                      Processing…
                    </span>
                    : tab === "signin" ? `Sign In as ${role === "admin" ? "Admin" : "Student"} →` : "Create Account →"
                  }
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right side: Premium Visual Marketing Panel */}
      <div className="login-visual" style={{
        flex: "1 1 50%",
        background: theme === "dark"
          ? "linear-gradient(145deg, #12121e, #1a1a2e, #131326)"
          : theme === "mix"
            ? "linear-gradient(145deg, #09090f, #110e25, #140e2c)"
            : "linear-gradient(145deg, #f1f5f9, #e2e8f0, #f1f5f9)",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 60px",
        position: "relative",
        borderLeft: "1px solid var(--border-divider)"
      }}>
        {/* Glow effect */}
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(99, 102, 241, 0.05),transparent 70%)", top: "20%", right: "10%", pointerEvents: "none" }} />
        
        <div className="fade-up" style={{ maxWidth: 460, position: "relative", zIndex: 1 }}>
          <h2 className={theme === "dark" || theme === "mix" ? "gt-text-dark" : "gt-text-light"} style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontSize: 32,
            fontWeight: 700,
            lineHeight: 1.25,
            marginBottom: 20
          }}>
            Accelerate your potential, master complex skills.
          </h2>
          <p style={{ color: "var(--text-aside)", fontSize: 16, lineHeight: 1.6, marginBottom: 36 }}>
            Gain hands-on knowledge in Web Development, Data Science, and Design from the industry's most esteemed guides.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              { icon: "🌐", title: "Interactive Coursework", desc: "Gain critical project experience by working on real production challenges." },
              { icon: "☁️", title: "Cloud Integration", desc: "Direct code and prototype uploads with custom preview triggers built in." },
              { icon: "🏆", title: "Performance Insights", desc: "Interactive instructor scoring, rubrics, and detailed step-by-step feedback." }
            ].map((f, idx) => (
              <div key={idx} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: "rgba(99, 102, 241, 0.05)",
                  border: "1px solid rgba(99, 102, 241, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  flexShrink: 0
                }}>
                  {f.icon}
                </div>
                <div>
                  <h4 style={{ color: "var(--text-aside-name)", fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{f.title}</h4>
                  <p style={{ color: "var(--text-aside)", fontSize: 13, lineHeight: 1.5 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
