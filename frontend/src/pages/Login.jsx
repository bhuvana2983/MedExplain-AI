import { useState } from "react";

const API = "https://medexplain-ai.onrender.com/api";;

export default function Login({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "doctor" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      const url = mode === "login" ? `${API}/auth/login` : `${API}/auth/register`;
      const payload = mode === "login"
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password, role: form.role };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user || { email: form.email }));
      onLogin();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* LEFT PANEL */}
      <div style={styles.leftPanel}>
        <div style={styles.overlay}>
          <div style={styles.leftContent}>
            <div style={styles.bigIcon}>🩺</div>
            <h1 style={styles.heroTitle}>MedExplain AI</h1>
            <p style={styles.heroSubtitle}>
              AI-powered medical report analysis for healthcare professionals
            </p>
            <div style={styles.featureList}>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>📄</span>
                <span>Upload any medical PDF report</span>
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>🤖</span>
                <span>Get instant AI-powered analysis</span>
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>⚠️</span>
                <span>Risk level: Low / Medium / High</span>
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>📋</span>
                <span>Key findings & recommendations</span>
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>🔒</span>
                <span>Secure JWT-protected access</span>
              </div>
            </div>
            <div style={styles.statsRow}>
              <div style={styles.stat}>
                <span style={styles.statNum}>AI</span>
                <span style={styles.statLabel}>Powered</span>
              </div>
              <div style={styles.statDivider} />
              <div style={styles.stat}>
                <span style={styles.statNum}>PDF</span>
                <span style={styles.statLabel}>Analysis</span>
              </div>
              <div style={styles.statDivider} />
              <div style={styles.stat}>
                <span style={styles.statNum}>24/7</span>
                <span style={styles.statLabel}>Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div style={styles.rightPanel}>
        <div style={styles.card}>
          <div style={styles.logoRow}>
            <span style={styles.logo}>🩺</span>
            <h2 style={styles.brand}>MedExplain AI</h2>
          </div>
          <p style={styles.welcomeText}>
            {mode === "login" ? "Welcome back, Doctor" : "Create your account"}
          </p>

          <div style={styles.tabs}>
            <button
              style={{ ...styles.tab, ...(mode === "login" ? styles.activeTab : {}) }}
              onClick={() => setMode("login")}
            >
              Sign In
            </button>
            <button
              style={{ ...styles.tab, ...(mode === "register" ? styles.activeTab : {}) }}
              onClick={() => setMode("register")}
            >
              Register
            </button>
          </div>

          {mode === "register" && (
            <div style={styles.inputGroup}>
              <label style={styles.label}>Full Name</label>
              <input
                style={styles.input}
                name="name"
                placeholder="Dr. Ravi Teja"
                value={form.name}
                onChange={handleChange}
              />
            </div>
          )}

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.input}
              name="email"
              type="email"
              placeholder="doctor@hospital.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              name="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          {mode === "register" && (
            <div style={styles.inputGroup}>
              <label style={styles.label}>Role</label>
              <select style={styles.input} name="role" value={form.role} onChange={handleChange}>
                <option value="doctor">Doctor</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}

          {error && (
            <div style={styles.errorBox}>
              ⚠️ {error}
            </div>
          )}

          <button style={styles.btn} onClick={handleSubmit} disabled={loading}>
            {loading ? "⏳ Please wait..." : mode === "login" ? "Sign In →" : "Create Account →"}
          </button>

          <p style={styles.switchText}>
            {mode === "login" ? "New here? " : "Already have an account? "}
            <span
              style={styles.switchLink}
              onClick={() => setMode(mode === "login" ? "register" : "login")}
            >
              {mode === "login" ? "Register" : "Sign In"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Arial, sans-serif",
  },

  // LEFT PANEL
  leftPanel: {
    flex: 1,
    background: "linear-gradient(160deg, #0a2a4a 0%, #0f4c75 40%, #1565a8 70%, #1976d2 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  overlay: {
    position: "relative",
    zIndex: 2,
    padding: "48px 40px",
    width: "100%",
    maxWidth: 480,
  },
  leftContent: {
    color: "#fff",
  },
  bigIcon: {
    fontSize: 64,
    marginBottom: 16,
    display: "block",
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: 800,
    margin: "0 0 12px",
    letterSpacing: -1,
    color: "#fff",
  },
  heroSubtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.75)",
    marginBottom: 36,
    lineHeight: 1.6,
    maxWidth: 340,
  },
  featureList: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
    marginBottom: 40,
  },
  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    fontSize: 15,
    color: "rgba(255,255,255,0.9)",
  },
  featureIcon: {
    fontSize: 20,
    width: 32,
    textAlign: "center",
  },
  statsRow: {
    display: "flex",
    alignItems: "center",
    gap: 24,
    background: "rgba(255,255,255,0.1)",
    borderRadius: 12,
    padding: "16px 24px",
    backdropFilter: "blur(10px)",
  },
  stat: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  statNum: {
    fontSize: 20,
    fontWeight: 800,
    color: "#fff",
  },
  statLabel: {
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 32,
    background: "rgba(255,255,255,0.2)",
  },

  // RIGHT PANEL
  rightPanel: {
    width: 480,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8fafc",
    padding: "40px 32px",
  },
  card: {
    width: "100%",
    maxWidth: 400,
    background: "#fff",
    borderRadius: 20,
    padding: "40px 36px",
    boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
    border: "1px solid #e8edf2",
  },
  logoRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 6,
  },
  logo: { fontSize: 28 },
  brand: {
    margin: 0,
    fontSize: 20,
    color: "#0f4c75",
    fontWeight: 700,
  },
  welcomeText: {
    color: "#64748b",
    fontSize: 14,
    marginBottom: 24,
    marginTop: 4,
  },
  tabs: {
    display: "flex",
    marginBottom: 24,
    background: "#f1f5f9",
    borderRadius: 10,
    padding: 4,
  },
  tab: {
    flex: 1,
    padding: "9px",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 14,
    color: "#64748b",
    fontWeight: 600,
    borderRadius: 8,
    transition: "all 0.2s",
  },
  activeTab: {
    background: "#fff",
    color: "#0f4c75",
    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    color: "#374151",
    marginBottom: 6,
  },
  input: {
    display: "block",
    width: "100%",
    padding: "11px 14px",
    border: "1.5px solid #e2e8f0",
    borderRadius: 10,
    fontSize: 14,
    boxSizing: "border-box",
    outline: "none",
    color: "#1a202c",
    background: "#fafafa",
    transition: "border 0.2s",
  },
  errorBox: {
    background: "#fff5f5",
    border: "1px solid #fed7d7",
    color: "#c53030",
    borderRadius: 8,
    padding: "10px 14px",
    fontSize: 13,
    marginBottom: 14,
  },
  btn: {
    width: "100%",
    padding: "13px",
    background: "linear-gradient(135deg, #0f4c75, #1976d2)",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    marginTop: 4,
    letterSpacing: 0.3,
  },
  switchText: {
    textAlign: "center",
    fontSize: 13,
    color: "#64748b",
    marginTop: 16,
    marginBottom: 0,
  },
  switchLink: {
    color: "#0f4c75",
    fontWeight: 700,
    cursor: "pointer",
    textDecoration: "underline",
  },
};