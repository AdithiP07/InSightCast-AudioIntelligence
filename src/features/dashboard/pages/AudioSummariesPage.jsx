export default function AudioSummariesPage({ filteredReports, audioReport, AudioPlayer, lang, speed, setAudioReport, setLang, toast, Icon, fmtTime }) {
      const audioReports = filteredReports.filter((r) => r.status === 1);
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 16px" }}>Audio Summaries</h1>

          {audioReport && (
            <AudioPlayer
              report={audioReport}
              lang={lang}
              speed={speed}
              onClose={() => setAudioReport(null)}
              onLangChange={(l) => { setLang(l); toast(`Audio language switched to ${l}`); }}
            />
          )}

          {audioReport && (
            <section className="card panel" style={{ marginTop: 16 }}>
              <div className="panel-head">
                <h2>
                  <span className="chip chip-indigo sm"><Icon name="file" size={16} /></span>
                  Transcript
                </h2>
              </div>
              <div style={{ padding: "12px 0", fontSize: 13, color: "var(--muted)", lineHeight: 1.8 }}>
                <p>This is an AI-generated audio summary of <b>{audioReport.name}</b>. The report covers key
                  financial metrics, performance indicators, and strategic recommendations for the {audioReport.dept} department.</p>
                <p>Key highlights include revenue trends, profitability analysis, operational efficiency metrics,
                  and risk assessment. The full transcript is available in {lang} and can be exported for review.</p>
                <p>For detailed analysis, please refer to the original report or use the AI Chatbot for specific queries.</p>
              </div>
            </section>
          )}

          <section className="card panel" style={{ marginTop: audioReport ? 16 : 0 }}>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Report Name</th>
                    <th>Department</th>
                    <th>Duration</th>
                    <th>Insights</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {audioReports.map((r) => (
                    <tr key={r.name} style={{ background: audioReport?.name === r.name ? "rgba(37,99,235,0.06)" : undefined }}>
                      <td>
                        <div className="file-cell">
                          <span className="chip chip-green sm"><Icon name="headphones" size={15} /></span>
                          {r.name}
                        </div>
                      </td>
                      <td>{r.dept}</td>
                      <td>{fmtTime(r.dur)}</td>
                      <td className="strong">{r.insights} insights</td>
                      <td>
                        <div className="actions">
                          <button className="act" title="Play audio" aria-label="Play audio" onClick={() => setAudioReport(r)}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="m8 5 12 7-12 7V5Z" />
                            </svg>
                          </button>
                          <button className="act" title="Download audio" aria-label="Download audio" onClick={() => toast("Downloading audio (demo)")}>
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
                </tbody>
              </table>
            </div>
          </section>
        </>
      );
}
