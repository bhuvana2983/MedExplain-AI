import { useState, useEffect } from "react";

const API = "https://medexplain-ai.onrender.com/api";;

function getToken() {
  return localStorage.getItem("token");
}

export default function Dashboard({ onLogout }) {
  const [view, setView] = useState("list");
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [file, setFile] = useState(null);
  const [patientName, setPatientName] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchingReports, setFetchingReports] = useState(true);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => { fetchReports(); }, []);

  const fetchReports = async () => {
    setFetchingReports(true);
    try {
      const res = await fetch(`${API}/reports/my-reports`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      const data = await res.json();
      setReports(data.reports || []);
    } catch {
      setError("Failed to load reports.");
    } finally {
      setFetchingReports(false);
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a PDF file.");
    setError(""); setLoading(true); setUploadSuccess(false);

    const formData = new FormData();
    formData.append("report", file);
    formData.append("patientName", patientName);

    try {
      const res = await fetch(`${API}/reports/upload-report`, {
        method: "POST",
        headers: { Authorization: `Bearer ${getToken()}` },
        body: formData
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.message);
      }
      setUploadSuccess(true);
      setFile(null); setPatientName("");
      await fetchReports();
      setTimeout(() => setView("list"), 1200);
    } catch (err) {
      setError(err.message || "Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  const openReport = async (id) => {
    try {
      const res = await fetch(`${API}/reports/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      const data = await res.json();
      setSelectedReport(data.report);
      setView("detail");
    } catch {
      setError("Failed to load report.");
    }
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  const riskColor = (summary = "") => {
    const s = summary.toLowerCase();
    if (s.includes("high")) return "#e53e3e";
    if (s.includes("medium")) return "#dd6b20";
    return "#38a169";
  };

  return (
    <div style={styles.shell}>
      <aside style={styles.sidebar}>
        <div>
          <div style={styles.sidebarLogo}>🩺 MedExplain AI</div>
          <nav style={styles.nav}>
            <button style={{ ...styles.navBtn, ...(view === "list" ? styles.navActive : {}) }} onClick={() => setView("list")}>📋 My Reports</button>
            <button style={{ ...styles.navBtn, ...(view === "upload" ? styles.navActive : {}) }} onClick={() => { setView("upload"); setUploadSuccess(false); setError(""); }}>📤 Upload Report</button>
          </nav>
        </div>
        <button style={styles.logoutBtn} onClick={onLogout}>Sign Out</button>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <h2 style={styles.pageTitle}>
            {view === "list" && "Report History"}
            {view === "upload" && "Upload New Report"}
            {view === "detail" && "Report Details"}
          </h2>
          <span style={styles.userBadge}>👤 {user.email || "Doctor"}</span>
        </header>

        {view === "list" && (
          <div>
            {fetchingReports ? (
              <p style={styles.msg}>Loading reports...</p>
            ) : reports.length === 0 ? (
              <div style={styles.emptyState}>
                <p style={{ fontSize: 48 }}>📂</p>
                <p>No reports yet. Upload your first report to get started.</p>
                <button style={styles.primaryBtn} onClick={() => setView("upload")}>Upload Report</button>
              </div>
            ) : (
              <div style={styles.grid}>
                {reports.map((r) => (
                  <div key={r._id} style={styles.card} onClick={() => openReport(r._id)}>
                    <div style={styles.cardTop}>
                      <span style={styles.fileIcon}>📄</span>
                      <span style={{ ...styles.riskDot, background: riskColor(r.aiSummary) }} />
                    </div>
                    <p style={styles.cardTitle}>{r.fileName || "report.pdf"}</p>
                    <p style={styles.cardSub}>{r.patientName && r.patientName !== "Unknown" ? `Patient: ${r.patientName}` : ""}</p>
                    <p style={styles.cardDate}>{formatDate(r.uploadedAt)}</p>
                    <button style={styles.viewBtn}>View Summary →</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {view === "upload" && (
          <div style={styles.uploadBox}>
            <p style={styles.uploadLabel}>Patient Name (optional)</p>
            <input style={styles.inputField} placeholder="e.g. Ravi Kumar" value={patientName} onChange={(e) => setPatientName(e.target.value)} />

            <p style={styles.uploadLabel}>Medical Report PDF</p>
            <label style={styles.dropzone}>
              <input type="file" accept=".pdf" style={{ display: "none" }} onChange={(e) => setFile(e.target.files[0])} />
              {file ? <span>✅ {file.name}</span> : <span>📎 Click to choose a PDF file</span>}
            </label>

            {error && <p style={styles.errText}>{error}</p>}
            {uploadSuccess && <p style={styles.successText}>✅ Report uploaded and analyzed!</p>}

            <button style={styles.primaryBtn} onClick={handleUpload} disabled={loading}>
              {loading ? "⏳ Analyzing with AI..." : "Upload & Analyze"}
            </button>
          </div>
        )}

        {view === "detail" && selectedReport && (
          <div>
            <button style={styles.backBtn} onClick={() => setView("list")}>← Back to Reports</button>
            <div style={styles.detailCard}>
              <div style={styles.detailMeta}>
                <span>📄 {selectedReport.fileName}</span>
                {selectedReport.patientName && selectedReport.patientName !== "Unknown" && (
                  <span>👤 {selectedReport.patientName}</span>
                )}
                <span>📅 {formatDate(selectedReport.uploadedAt)}</span>
              </div>
              <h3 style={styles.summaryTitle}>🤖 AI Medical Summary</h3>
              <div style={styles.summaryBox}>
                <pre style={styles.summaryText}>{selectedReport.aiSummary}</pre>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const styles = {
  shell: { display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', Arial, sans-serif", background: "#f5f7fb" },
  sidebar: {
    width: 220, background: "#0f4c75", color: "#fff", padding: "24px 16px",
    display: "flex", flexDirection: "column", justifyContent: "space-between",
    position: "fixed", top: 0, left: 0, bottom: 0,
  },
  sidebarLogo: { fontSize: 16, fontWeight: 700, marginBottom: 32, padding: "0 8px" },
  nav: { display: "flex", flexDirection: "column", gap: 6 },
  navBtn: {
    background: "transparent", border: "none", color: "#b3cde0", padding: "10px 12px",
    borderRadius: 8, cursor: "pointer", textAlign: "left", fontSize: 14, fontWeight: 500,
  },
  navActive: { background: "rgba(255,255,255,0.15)", color: "#fff" },
  logoutBtn: {
    background: "rgba(255,255,255,0.1)", border: "none", color: "#fff",
    padding: "10px", borderRadius: 8, cursor: "pointer", fontSize: 13,
  },
  main: { marginLeft: 220, flex: 1, padding: "28px 36px" },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    marginBottom: 28, paddingBottom: 16, borderBottom: "1px solid #e2e8f0",
  },
  pageTitle: { margin: 0, fontSize: 22, color: "#1a202c", fontWeight: 700 },
  userBadge: { background: "#e8f4fd", color: "#1b6ca8", padding: "6px 14px", borderRadius: 20, fontSize: 13 },
  msg: { color: "#888", textAlign: "center", marginTop: 60 },
  emptyState: { textAlign: "center", marginTop: 80, color: "#666" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 18 },
  card: {
    background: "#fff", borderRadius: 12, padding: 20, cursor: "pointer",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid #e8edf2",
  },
  cardTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  fileIcon: { fontSize: 28 },
  riskDot: { width: 10, height: 10, borderRadius: "50%", display: "inline-block" },
  cardTitle: { margin: "0 0 4px", fontWeight: 600, fontSize: 14, color: "#1a202c", wordBreak: "break-all" },
  cardSub: { margin: "0 0 4px", fontSize: 12, color: "#888" },
  cardDate: { margin: "0 0 12px", fontSize: 12, color: "#aaa" },
  viewBtn: { background: "none", border: "none", color: "#1b6ca8", fontSize: 13, fontWeight: 600, cursor: "pointer", padding: 0 },
  uploadBox: { background: "#fff", borderRadius: 12, padding: 32, maxWidth: 480, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  uploadLabel: { fontWeight: 600, fontSize: 14, color: "#444", marginBottom: 6, marginTop: 0 },
  inputField: {
    display: "block", width: "100%", padding: "10px 14px", marginBottom: 20,
    border: "1px solid #ddd", borderRadius: 8, fontSize: 14, boxSizing: "border-box",
  },
  dropzone: {
    display: "flex", alignItems: "center", justifyContent: "center",
    border: "2px dashed #1b6ca8", borderRadius: 8, padding: "28px 20px",
    cursor: "pointer", color: "#1b6ca8", fontWeight: 500, fontSize: 14, marginBottom: 20,
  },
  primaryBtn: {
    background: "#1b6ca8", color: "#fff", border: "none", borderRadius: 8,
    padding: "12px 28px", fontSize: 15, fontWeight: 600, cursor: "pointer",
  },
  errText: { color: "#e53e3e", fontSize: 13, marginBottom: 12 },
  successText: { color: "#38a169", fontSize: 13, marginBottom: 12, fontWeight: 600 },
  backBtn: { background: "none", border: "none", color: "#1b6ca8", fontSize: 14, fontWeight: 600, cursor: "pointer", padding: "0 0 16px", display: "block" },
  detailCard: { background: "#fff", borderRadius: 12, padding: 28, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  detailMeta: { display: "flex", gap: 20, flexWrap: "wrap", color: "#666", fontSize: 13, marginBottom: 20 },
  summaryTitle: { margin: "0 0 14px", color: "#1a202c", fontSize: 16 },
  summaryBox: { background: "#f8fafc", borderRadius: 8, padding: 20, border: "1px solid #e2e8f0" },
  summaryText: { margin: 0, whiteSpace: "pre-wrap", fontSize: 14, lineHeight: 1.7, color: "#2d3748", fontFamily: "'Segoe UI', Arial, sans-serif" },
};