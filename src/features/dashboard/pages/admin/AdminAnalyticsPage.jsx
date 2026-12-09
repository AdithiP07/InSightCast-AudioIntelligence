import { KPI_DATA, AGENTS } from "../../data/dashboardData";
import { MONTHS } from "../../data/dashboardCharts";
import { AreaChart, BarChart, DonutChart } from "../../components/charts/DashboardCharts";

export default function AdminAnalyticsPage({ Icon, toast, StatCard }) {
      const timeRange = "30d";
      return (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Analytics</h1>
            <div className="seg" role="group" aria-label="Time range">
              {["7d", "30d", "90d"].map((t) => (
                <button key={t} className={t === timeRange ? "on" : ""} onClick={() => toast(`Time range: ${t}`)}>{t}</button>
              ))}
            </div>
          </div>

          {/* KPI cards */}
          <div className="stats">
            {(KPI_DATA.admin || []).map((kpi) => (
              <StatCard key={kpi.label} {...kpi} />
            ))}
          </div>

          {/* Charts row */}
          <div className="dash-grid-2" style={{ marginTop: 20 }}>
            {/* Usage trend */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-blue sm"><Icon name="trend" size={16} /></span>Usage Trend</h2>
              </div>
              <AreaChart values={[420, 480, 540, 580, 620, 680, 720, 760, 800, 830, 847]} labels={MONTHS} unit="reports" />
            </section>

            {/* Agent performance bar chart */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-green sm"><Icon name="barChart" size={16} /></span>Agent Queries</h2>
              </div>
              <BarChart data={AGENTS.map((a) => ({ l: a.name.split(" ")[0], v: a.queries }))} unit="" />
            </section>
          </div>

          <div className="dash-grid-3" style={{ marginTop: 20 }}>
            {/* Department adoption donut */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-purple sm"><Icon name="chart" size={16} /></span>Dept Adoption</h2>
              </div>
              <DonutChart data={[
                { label: "Finance", value: 92, color: "#1F5F97" },
                { label: "Sales", value: 88, color: "#10b981" },
                { label: "Marketing", value: 76, color: "#f59e0b" },
                { label: "Operations", value: 72, color: "#8b5cf6" },
              ]} />
            </section>

            {/* AWS resource usage */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-amber sm"><Icon name="cloud" size={16} /></span>AWS Resources</h2>
              </div>
              <div className="metric-stack">
                {[
                  { label: "Lambda Invocations", value: "12,840", sub: "this month" },
                  { label: "S3 Storage", value: "42.8 GB", sub: "total" },
                  { label: "DynamoDB Reads", value: "284K", sub: "this month" },
                  { label: "Bedrock Tokens", value: "1.2M", sub: "consumed" },
                ].map((m) => (
                  <div key={m.label} className="metric-row">
                    <div>
                      <div className="metric-val">{m.value}</div>
                      <div className="metric-label">{m.label}</div>
                    </div>
                    <span className="metric-sub">{m.sub}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Department breakdown */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-indigo sm"><Icon name="building" size={16} /></span>By Department</h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {[
                  { dept: "Finance", reports: 48, audio: 42, queries: 820, pct: 92, color: "#1F5F97" },
                  { dept: "Sales", reports: 36, audio: 31, queries: 740, pct: 88, color: "#10b981" },
                  { dept: "Marketing", reports: 28, audio: 24, queries: 580, pct: 76, color: "#f59e0b" },
                  { dept: "Operations", reports: 29, audio: 22, queries: 490, pct: 72, color: "#8b5cf6" },
                ].map((d) => (
                  <div key={d.dept} style={{ padding: "10px 4px", borderBottom: "1px solid var(--line)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <b style={{ fontSize: 13 }}>{d.dept}</b>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{d.pct}%</span>
                    </div>
                    <div style={{ height: 6, borderRadius: 6, background: "var(--line)" }}>
                      <div style={{ height: "100%", borderRadius: 6, background: d.color, width: `${d.pct}%`, transition: "width 0.6s ease" }} />
                    </div>
                    <div style={{ display: "flex", gap: 16, marginTop: 6, fontSize: 11, color: "var(--muted)" }}>
                      <span>{d.reports} reports</span>
                      <span>{d.audio} audio</span>
                      <span>{d.queries} queries</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </>
      );
}
