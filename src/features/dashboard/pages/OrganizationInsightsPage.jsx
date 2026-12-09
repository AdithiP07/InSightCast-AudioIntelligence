import { CEO_DEPT_REVENUE, CEO_RECOMMENDATIONS } from "../data/dashboardData";

export default function OrganizationInsightsPage({ Icon }) {
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 16px" }}>Organization Insights</h1>

          <section className="card panel">
            <div className="panel-head">
              <h2>
                <span className="chip chip-blue sm"><Icon name="building" size={16} /></span>
                Cross-Department Performance
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
              {CEO_DEPT_REVENUE.map((d) => (
                <div key={d.dept} style={{ padding: 16, background: "var(--bg, #f4f6f9)", borderRadius: 12 }}>
                  <b style={{ fontSize: 14 }}>{d.dept}</b>
                  <div style={{ fontSize: 22, fontWeight: 700, margin: "8px 0 4px" }}>{"\u20B9"}{d.revenue} Cr</div>
                  <div style={{ display: "flex", gap: 12, fontSize: 12 }}>
                    <span style={{ color: "var(--muted)" }}>Profit: {"\u20B9"}{d.profit} Cr</span>
                    <span style={{ color: "#16a34a", fontWeight: 600 }}>+{d.growth}%</span>
                  </div>
                  {/* Mini bar */}
                  <div style={{ marginTop: 10, height: 6, borderRadius: 6, background: "var(--line)" }}>
                    <div style={{ height: "100%", borderRadius: 6, background: "#1F5F97", width: `${(d.revenue / 25) * 100}%`, transition: "width 0.6s" }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card panel" style={{ marginTop: 16 }}>
            <div className="panel-head">
              <h2>
                <span className="chip chip-purple sm"><Icon name="bulb" size={16} /></span>
                Strategic Recommendations
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
              {CEO_RECOMMENDATIONS.map((r) => (
                <div key={r.title} className="insight" style={{ "--c": r.priority === "High" ? "#ef4444" : "#f59e0b" }}>
                  <span className="tag"><Icon name="alert" size={14} /> {r.priority} Priority</span>
                  <h3>{r.title}</h3>
                  <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "4px 0 0" }}>{r.impact}</p>
                  <span style={{ fontSize: 11, color: "var(--muted)" }}>{r.dept}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card panel" style={{ marginTop: 16 }}>
            <div className="panel-head">
              <h2>Company Summary</h2>
            </div>
            <div style={{ padding: "8px 0", fontSize: 13, lineHeight: 1.8, color: "var(--muted)" }}>
              <p>Audio Intelligence is processing <b>156 reports</b> across all departments with a combined revenue of <b>{"\u20B9"}52.4 Cr</b>.
                The company growth rate stands at <b>12.8%</b>, with all departments performing above baseline targets.
                Key risk areas have been identified in vendor concentration (Operations) and Q4 budget overruns (Marketing).
                The overall risk score is <b>Low (2.4/10)</b>.</p>
              <p>Employee engagement with the AI platform is at <b>89%</b>, with Finance leading adoption. Audio summaries
                have saved an estimated <b>340 hours</b> of manual report reading time this quarter.</p>
            </div>
          </section>
        </>
      );
}
