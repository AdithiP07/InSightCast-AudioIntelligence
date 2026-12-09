export default function ReportComparisonPage({ filteredReports, comparing, compareSelected, setComparing, setCompareSelected, toggleCompareSelect, Icon, ComparisonView }) {
      const compReports = filteredReports.filter((r) => r.status === 1);
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 16px" }}>Report Comparison</h1>

          {!comparing && (
            <section className="card panel">
              <div className="panel-head">
                <button
                  className="btn-solid"
                  disabled={compareSelected.length < 2}
                  onClick={() => setComparing(true)}
                  style={{ opacity: compareSelected.length < 2 ? 0.5 : 1 }}
                >
                  Compare Selected ({compareSelected.length}/2)
                </button>
              </div>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th style={{ width: 40 }}>Select</th>
                      <th>Report Name</th>
                      <th>Department</th>
                      <th>Date</th>
                      <th>Insights</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compReports.map((r) => {
                      const sel = compareSelected.some((x) => x.name === r.name);
                      return (
                        <tr key={r.name} style={{ background: sel ? "rgba(37,99,235,0.06)" : undefined, cursor: "pointer" }} onClick={() => toggleCompareSelect(r)}>
                          <td>
                            <div style={{
                              width: 20, height: 20, borderRadius: 6,
                              border: sel ? "2px solid #1F5F97" : "2px solid var(--line)",
                              background: sel ? "#1F5F97" : "transparent",
                              display: "grid", placeItems: "center", color: "#fff"
                            }}>
                              {sel && <Icon name="check" size={12} stroke={3} />}
                            </div>
                          </td>
                          <td>
                            <div className="file-cell">
                              <span className="chip chip-blue sm"><Icon name="file" size={15} /></span>
                              {r.name}
                            </div>
                          </td>
                          <td>{r.dept}</td>
                          <td>{r.date}</td>
                          <td className="strong">{r.insights} insights</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {comparing && compareSelected.length >= 2 && (
            <ComparisonView reports={compareSelected} onClose={() => { setComparing(false); setCompareSelected([]); }} />
          )}
        </>
      );
}
