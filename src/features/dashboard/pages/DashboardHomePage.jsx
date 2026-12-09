import { KPI_DATA, DEPARTMENT_FEATURES, INSIGHTS_DATA, AGENTS, CEO_RECOMMENDATIONS, STATUS_MAP } from "../data/dashboardData";
import { CHART_DATA, MONTHS } from "../data/dashboardCharts";
import { AreaChart, BarChart, DonutChart, WeeklyBars } from "../components/charts/DashboardCharts";

export default function DashboardHomePage({ roleKey, role, navigate, filteredReports, toast, setAudioReport, Icon, StatCard }) {
      const cd = CHART_DATA[roleKey] || CHART_DATA.finance;
      const departmentFeatures = DEPARTMENT_FEATURES[roleKey];
      return (
        <>
          {/* Hero */}
          <section className="hero">
            <div className="hero-text">
              <h1>Welcome back, {role.name}</h1>
              <p>Turn your reports into powerful audio insights with Audio Intelligence.</p>
            </div>
          </section>

          {/* KPI Cards */}
          <div className="stats">
            {(KPI_DATA[roleKey] || []).map((kpi) => (
              <StatCard key={kpi.label} {...kpi} />
            ))}
          </div>

          {departmentFeatures && (
            <section className="department-workspace">
              <div className="department-workspace-head">
                <h2>{departmentFeatures.title}</h2>
                <span>Quick access to department tools</span>
              </div>
              <div className="department-feature-grid">
                {departmentFeatures.cards.map((feature) => (
                  <button
                    key={feature.title}
                    className="department-feature-card"
                    onClick={() => navigate(feature.page)}
                  >
                    <span className="department-feature-icon"><Icon name={feature.icon} size={19} /></span>
                    <span className="department-feature-title">{feature.title}</span>
                    <span className="department-feature-description">{feature.description}</span>
                    <span className="department-feature-action">Open <Icon name="arrowRight" size={14} /></span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* ---- Row 2: Area Chart + Bar Chart ---- */}
          <div className="dash-grid-2">
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-blue sm"><Icon name="trend" size={16} /></span>{cd.areaLabel}</h2>
                <span className="chart-unit">{cd.areaUnit}</span>
              </div>
              <AreaChart values={cd.areaValues} labels={MONTHS.slice(0, cd.areaValues.length)} unit={cd.areaUnit} />
            </section>

            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-green sm"><Icon name="barChart" size={16} /></span>{cd.barLabel}</h2>
                <span className="chart-unit">{cd.barUnit}</span>
              </div>
              <BarChart data={cd.barValues} unit={cd.barUnit} />
            </section>
          </div>

          {/* ---- Row 3: Donut + Weekly Bars + Metric Cards ---- */}
          <div className="dash-grid-3">
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-purple sm"><Icon name="chart" size={16} /></span>{cd.donutLabel}</h2>
              </div>
              <DonutChart data={cd.donutData} />
            </section>

            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-amber sm"><Icon name="activity" size={16} /></span>{cd.weeklyLabel}</h2>
              </div>
              <WeeklyBars values={cd.weeklyValues} />
            </section>

            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-indigo sm"><Icon name="bulb" size={16} /></span>Quick Metrics</h2>
              </div>
              <div className="metric-stack">
                {cd.metricCards.map((mc) => (
                  <div key={mc.label} className="metric-row">
                    <div>
                      <div className="metric-val">{mc.value}</div>
                      <div className="metric-label">{mc.label}</div>
                    </div>
                    <span className="metric-sub">{mc.sub}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ---- Row 4: Line Chart + AI Insights ---- */}
          <div className="dash-grid-2">
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-blue sm"><Icon name="activity" size={16} /></span>{cd.lineLabel}</h2>
              </div>
              <AreaChart values={cd.lineValues} labels={MONTHS.slice(0, cd.lineValues.length)} unit="" color="#10b981" height={150} />
            </section>

            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-green sm"><Icon name="bulb" size={16} /></span>AI Insights</h2>
              </div>
              <div className="insights-mini">
                {(INSIGHTS_DATA[role.dept] || INSIGHTS_DATA.Finance || []).slice(0, 3).map((ins) => (
                  <div key={ins.title} className="insight-mini-row">
                    <div className="insight-mini-dot" />
                    <div>
                      <b>{ins.title}</b>
                      <p>{ins.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ---- Admin extras ---- */}
          {roleKey === "admin" && (
            <div className="dash-grid-2">
              <section className="card panel">
                <div className="panel-head">
                  <h2><span className="chip chip-green sm"><Icon name="activity" size={16} /></span>Agent Status</h2>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10 }}>
                  {AGENTS.map((ag) => (
                    <div key={ag.name} className="card" style={{ padding: 12, border: `1px solid ${ag.status === "Online" ? "#10b981" : ag.status === "Processing" ? "#0F87D7" : "var(--line)"}` }}>
                      <span className={`status ${ag.status === "Online" ? "processed" : ag.status === "Processing" ? "analyzing" : "queued"}`}><i />{ag.status}</span>
                      <b style={{ display: "block", fontSize: 12, marginTop: 8 }}>{ag.name}</b>
                      <div style={{ fontSize: 10.5, color: "var(--muted)", marginTop: 4, display: "flex", justifyContent: "space-between" }}>
                        <span>{ag.uptime}</span><span>{ag.queries.toLocaleString()} q</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="card panel">
                <div className="panel-head">
                  <h2><span className="chip chip-indigo sm"><Icon name="activity" size={16} /></span>System Health</h2>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))", gap: 10 }}>
                  {[
                    { label: "CPU", value: "34%", color: "#10b981" },
                    { label: "Memory", value: "62%", color: "#1F5F97" },
                    { label: "Storage", value: "42.8 GB", color: "#f59e0b" },
                    { label: "Latency", value: "142ms", color: "#8b5cf6" },
                    { label: "Error Rate", value: "0.02%", color: "#10b981" },
                  ].map((h) => (
                    <div key={h.label} style={{ textAlign: "center", padding: 10, background: "var(--bg, #f4f6f9)", borderRadius: 10 }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: h.color }}>{h.value}</div>
                      <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{h.label}</div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* ---- CEO extras ---- */}
          {roleKey === "ceo" && (
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-purple sm"><Icon name="bulb" size={16} /></span>Strategic Recommendations</h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
                {CEO_RECOMMENDATIONS.map((r) => (
                  <div key={r.title} className="insight" style={{ "--c": r.priority === "High" ? "#ef4444" : "#f59e0b" }}>
                    <span className="tag"><Icon name="alert" size={14} />{r.priority} Priority</span>
                    <h3>{r.title}</h3>
                    <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "4px 0 0" }}>{r.impact}</p>
                    <span style={{ fontSize: 11, color: "var(--muted)" }}>{r.dept}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ---- Recent Reports ---- */}
          <section className="card panel">
            <div className="panel-head">
              <h2><span className="chip chip-blue sm"><Icon name="file" size={16} /></span>Recent Reports</h2>
              <button className="link" onClick={() => navigate("reports")}>View all <Icon name="arrowRight" size={13} /></button>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th>Report Name</th><th>Department</th><th>Upload Date</th><th>Status</th><th>Insights</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {filteredReports.slice(0, 5).map((r) => (
                    <tr key={r.name + r.date}>
                      <td><div className="file-cell"><span className="chip chip-blue sm"><Icon name="file" size={14} /></span>{r.name}</div></td>
                      <td>{r.dept}</td>
                      <td>{r.date}</td>
                      <td><span className={`status ${STATUS_MAP[r.status].cls}`}><i />{STATUS_MAP[r.status].label}</span></td>
                      <td className="strong">{r.insights > 0 ? `${r.insights} insights` : r.status === 2 ? "Analyzing..." : "Pending"}</td>
                      <td>
                        <div className="actions">
                          <button className="act text-action" title="View" onClick={() => toast("Opening report view")}>View</button>
                          <button className="act text-action" title="Listen" disabled={r.status !== 1} onClick={() => { setAudioReport(r); navigate("audio"); }}>Listen</button>
                          <button className="act text-action" title="Download" onClick={() => toast("Downloading (demo)")}>Download</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredReports.length === 0 && (<tr><td colSpan={6} className="empty">No reports available.</td></tr>)}
                </tbody>
              </table>
            </div>
          </section>
        </>
      );
}
