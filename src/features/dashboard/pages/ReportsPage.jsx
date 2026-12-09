import { STATUS_MAP } from "../data/dashboardData";

export default function ReportsPage({ page, roleKey, reports, q, filteredReports, Icon, toast, setAudioReport, navigate, toggleCompareSelect }) {
      let pageTitle = "Reports";
      let deptFilter = null;
      if (roleKey === "finance" || page === "ceo-finance") { pageTitle = "Financial Reports"; deptFilter = "Finance"; }
      else if (roleKey === "sales" || page === "ceo-sales") { pageTitle = "Sales Reports"; deptFilter = "Sales"; }
      else if (roleKey === "marketing" || page === "ceo-marketing") { pageTitle = "Marketing Reports"; deptFilter = "Marketing"; }
      else if (roleKey === "operations" || page === "ceo-operations") { pageTitle = "Operations Reports"; deptFilter = "Operations"; }

      const deptReports = deptFilter
        ? reports.filter((r) => r.dept === deptFilter && (!q || r.name.toLowerCase().includes(q)))
        : filteredReports;

      return (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{pageTitle}</h1>
          </div>

          <section className="card panel">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Report Name</th>
                    <th>Department</th>
                    <th>Upload Date</th>
                    <th>Status</th>
                    <th>Insights</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {deptReports.map((r) => (
                    <tr key={r.name + r.date}>
                      <td>
                        <div className="file-cell">
                          <span className="chip chip-blue sm"><Icon name="file" size={15} /></span>
                          {r.name}
                        </div>
                      </td>
                      <td>{r.dept}</td>
                      <td>{r.date}</td>
                      <td>
                        <span className={`status ${STATUS_MAP[r.status].cls}`}>
                          <i />{STATUS_MAP[r.status].label}
                        </span>
                      </td>
                      <td className="strong">{r.insights > 0 ? `${r.insights} insights` : r.status === 2 ? "Analyzing..." : "Pending"}</td>
                      <td>
                        <div className="actions">
                          <button className="act" title="View Insights" aria-label="View Insights" onClick={() => toast("Opening insights view")}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                              <circle cx="12" cy="12" r="2.5" />
                            </svg>
                          </button>
                          <button className="act" title="Play Audio" aria-label="Play Audio" disabled={r.status !== 1} onClick={() => { setAudioReport(r); navigate("audio"); }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
                              <path d="M4 14h3v5H5a1 1 0 0 1-1-1v-4Zm16 0h-3v5h2a1 1 0 0 0 1-1v-4Z" />
                            </svg>
                          </button>
                          <button className="act" title="Compare" aria-label="Compare" disabled={r.status !== 1} onClick={() => { toggleCompareSelect(r); navigate("comparison"); }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 3v18M5 6h14M5 6l-3 8h6L5 6Zm14 0-3 8h6l-3-8ZM8 21h8" />
                            </svg>
                          </button>
                          <button className="act" title="Download" aria-label="Download" onClick={() => toast("Downloading (demo)")}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 3v12" />
                              <path d="m7 10 5 5 5-5" />
                              <path d="M5 21h14" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {deptReports.length === 0 && (
                    <tr><td colSpan={6} className="empty">{q ? "No reports match your search." : "No reports available."}</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      );
}
