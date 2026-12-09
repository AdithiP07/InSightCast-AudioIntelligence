import { SYSTEM_LOGS } from "../../data/dashboardData";

export default function AdminSystemLogsPage({ Icon, toast, Dropdown }) {
      return (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>System Logs</h1>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--muted)" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", animation: "pulse-dot 1.5s ease-in-out infinite" }} />
              Live tail active
            </div>
          </div>

          {/* Filter bar */}
          <section className="card" style={{ padding: "12px 16px", marginBottom: 16, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)" }}>Filters:</span>
            <Dropdown variant="box" label="Level" value="All Levels" options={["All Levels", "INFO", "WARN", "ERROR"]} onChange={(v) => toast(`Filter: ${v}`)} />
            <Dropdown variant="box" label="Source" value="All Sources" options={["All Sources", "Supervisor Agent", "Preprocessing Agent", "KPI Agent", "Audio Agent", "Q&A Agent", "Lambda", "Cognito", "S3", "DynamoDB", "API Gateway", "CloudWatch"]} onChange={(v) => toast(`Filter: ${v}`)} />
            <div style={{ flex: 1 }} />
            <button className="act" style={{ width: "auto", padding: "6px 14px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 6 }} onClick={() => toast("Logs refreshed")}>
              <Icon name="refresh" size={14} /> Refresh
            </button>
          </section>

          <section className="card panel">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th style={{ width: 90 }}>Time</th>
                    <th style={{ width: 70 }}>Level</th>
                    <th style={{ width: 140 }}>Source</th>
                    <th>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {SYSTEM_LOGS.map((log, i) => (
                    <tr key={i}>
                      <td style={{ fontFamily: "monospace", fontSize: 11.5, color: "var(--muted)" }}>{log.time}</td>
                      <td>
                        <span className={`status ${log.level === "INFO" ? "processed" : log.level === "WARN" ? "queued" : ""}`}
                          style={log.level === "ERROR" ? { background: "#fee2e2", color: "#dc2626" } : undefined}>
                          <i style={log.level === "ERROR" ? { background: "#dc2626" } : undefined} />
                          {log.level}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <span style={{
                            width: 6, height: 6, borderRadius: "50%", flexShrink: 0,
                            background: log.source.includes("Agent") || log.source === "Titan Embedding" ? "#1F5F97" : log.source === "Cognito" ? "#4457C8" : log.source === "S3" || log.source === "DynamoDB" ? "#D8AE23" : "#707A87"
                          }} />
                          <b style={{ fontSize: 12 }}>{log.source}</b>
                        </div>
                      </td>
                      <td style={{ whiteSpace: "normal", maxWidth: 460, fontSize: 12.5, lineHeight: 1.5 }}>{log.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ padding: "12px 4px 0", borderTop: "1px solid var(--line)", marginTop: 8, fontSize: 12, color: "var(--muted)", display: "flex", justifyContent: "space-between" }}>
              <span>Showing {SYSTEM_LOGS.length} entries — connected to CloudWatch Logs</span>
              <button className="link" onClick={() => toast("Load more logs")}>Load more <Icon name="arrowDown" size={12} /></button>
            </div>
          </section>
        </>
      );
}
