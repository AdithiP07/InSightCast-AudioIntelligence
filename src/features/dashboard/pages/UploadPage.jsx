export default function UploadPage({ onDrop, onDragOver, fileRef, Icon, uploadFile, uploadDone, uploadStep, uploadProgress, ProcessingTracker, setChatOpen, toast, setAudioReport, role, navigate }) {
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 20px" }}>Upload Reports</h1>

          <div
            onDrop={onDrop}
            onDragOver={onDragOver}
            onClick={() => fileRef.current?.click()}
            style={{
              border: "1.5px dashed #d6d3d1",
              borderRadius: 16,
              padding: "56px 24px",
              textAlign: "center",
              cursor: "pointer",
              background: "#fff",
            }}
          >
            <div style={{ color: "#a8a29e", marginBottom: 16, display: "flex", justifyContent: "center" }}>
              <Icon name="cloud" size={44} stroke={1.5} />
            </div>
            <p style={{ margin: "0 0 4px", fontSize: 16, fontWeight: 600, color: "#2A2A2A" }}>
              Drag and Drop file here
            </p>
            <p style={{ margin: "0 0 20px", color: "#a8a29e", fontSize: 13 }}>
              or click to browse — PDF, Excel, CSV, PPTX, DOCX
            </p>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "9px 24px", borderRadius: 8,
              border: "1px solid #e7e5e4", background: "#fafaf9",
              fontSize: 13, fontWeight: 500, color: "#57534e",
            }} onClick={(e) => { e.stopPropagation(); fileRef.current?.click(); }}>
              <Icon name="upload" size={15} /> Browse Files
            </span>
          </div>

          {uploadFile && (
            <section className="card panel" style={{ marginTop: 16 }}>
              <div className="panel-head">
                <h2>
                  <span className={`chip ${uploadDone ? "chip-green" : "chip-blue"} sm`}><Icon name={uploadDone ? "check" : "processor"} size={16} /></span>
                  {uploadDone ? "Completed" : "Processing"}: {uploadFile.name}
                </h2>
              </div>
              <ProcessingTracker step={uploadStep} progress={uploadProgress} />

              {/* Success actions after processing completes */}
              {uploadDone && (
                <div style={{ marginTop: 20, padding: "20px 0 8px", borderTop: "1px solid var(--line)", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#10b981" }}>
                    <Icon name="check" size={20} stroke={3} />
                    <span style={{ fontSize: 15, fontWeight: 600 }}>Report processed successfully!</span>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--muted)", margin: 0, textAlign: "center" }}>
                    Your document is ready. You can now ask questions, listen to audio summaries, or view insights.
                  </p>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
                    <button className="btn-solid" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
                      onClick={() => { setChatOpen(true); toast("Ask questions about " + uploadFile.name); }}>
                      <Icon name="chat" size={16} /> Ask Questions
                    </button>
                    <button className="btn-solid" style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "var(--success, #10b981)" }}
                      onClick={() => { setAudioReport({ name: uploadFile.name, dept: role.dept, dur: 120, status: 1, insights: 12 }); navigate("audio"); }}>
                      <Icon name="headphones" size={16} /> Listen to Audio
                    </button>
                    <button className="act" style={{ width: "auto", padding: "8px 16px", fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6 }}
                      onClick={() => navigate("reports")}>
                      <Icon name="eye" size={15} /> View Reports
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}
        </>
      );
}
