import React from "react";
import { AGENTS } from "../../data/dashboardData";

export default function AdminAgentMonitoringPage({ Icon }) {
      return (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Agent Monitoring</h1>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--muted)" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", animation: "pulse-dot 1.5s ease-in-out infinite" }} />
              Auto-refresh: 30s
            </div>
          </div>

          {/* Pipeline flow diagram */}
          <section className="card panel" style={{ marginBottom: 20 }}>
            <div className="panel-head">
              <h2><span className="chip chip-blue sm"><Icon name="activity" size={16} /></span>Strands Agent Pipeline</h2>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, padding: "20px 8px", overflowX: "auto" }}>
              {["S3 Upload", "Supervisor Agent", "Preprocessing Agent", "KPI Agent", "Audio Agent", "S3 Output"].map((step, i) => {
                const isSvc = i === 0 || i === 5;
                const ag = !isSvc && AGENTS[i - 1];
                const statusColor = isSvc ? "#1F5F97" : ag?.status === "Online" ? "#10b981" : ag?.status === "Processing" ? "#0F87D7" : "#f59e0b";
                return (
                  <React.Fragment key={step}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minWidth: 90 }}>
                      <div style={{
                        width: 48, height: 48, borderRadius: 12, display: "grid", placeItems: "center",
                        background: isSvc ? "var(--bg, #f4f6f9)" : `${statusColor}12`,
                        border: `2px solid ${statusColor}`,
                        color: statusColor,
                      }}>
                        <Icon name={isSvc ? "cloud" : (ag?.icon || "activity")} size={20} />
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 600, textAlign: "center", lineHeight: 1.3, maxWidth: 90 }}>{step}</span>
                      {!isSvc && <span className={`status ${ag?.status === "Online" ? "processed" : ag?.status === "Processing" ? "analyzing" : "queued"}`} style={{ fontSize: 9, padding: "2px 8px" }}><i />{ag?.status}</span>}
                    </div>
                    {i < 5 && (
                      <div style={{ flex: "0 0 32px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                        <Icon name="chevronRight" size={18} className="" style={{ color: "var(--muted)" }} />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </section>

          {/* Agent detail cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14 }}>
            {AGENTS.map((ag) => {
              const statusColor = ag.status === "Online" ? "#10b981" : ag.status === "Processing" ? "#0F87D7" : ag.status === "Idle" ? "#f59e0b" : "#ef4444";
              return (
                <div key={ag.name} className="card" style={{ padding: 20, borderTop: `3px solid ${statusColor}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span className="chip" style={{ background: `${statusColor}18`, color: statusColor }}><Icon name={ag.icon} size={18} /></span>
                      <div>
                        <h3 style={{ fontSize: 15, margin: 0 }}>{ag.name}</h3>
                        <span style={{ fontSize: 11, color: "var(--muted)" }}>{ag.model}</span>
                      </div>
                    </div>
                    <span className={`status ${ag.status === "Online" ? "processed" : ag.status === "Processing" ? "analyzing" : "queued"}`}>
                      <i />{ag.status}
                    </span>
                  </div>
                  <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "0 0 14px", lineHeight: 1.5 }}>{ag.desc}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
                    <div>
                      <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>Uptime</div>
                      <b style={{ fontSize: 14 }}>{ag.uptime}</b>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>Queries</div>
                      <b style={{ fontSize: 14 }}>{ag.queries.toLocaleString()}</b>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>Error Rate</div>
                      <b style={{ fontSize: 14, color: parseFloat(ag.errorRate) > 0.1 ? "#f59e0b" : "#10b981" }}>{ag.errorRate}</b>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>Last Active</div>
                      <b style={{ fontSize: 14 }}>{ag.lastActive}</b>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      );
}
