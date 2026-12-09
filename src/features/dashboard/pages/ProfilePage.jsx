export default function ProfilePage({ role, profileImg, profileFileRef, initials, Icon }) {
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 20px" }}>My Profile</h1>
          <div className="dash-grid-2">
            {/* Profile card */}
            <section className="card panel" style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 24px" }}>
              <div className="avatar avatar-upload" style={{ width: 96, height: 96, fontSize: 32, marginBottom: 16, cursor: "pointer" }}
                onClick={() => profileFileRef.current?.click()}>
                {profileImg ? (
                  <img src={profileImg} alt={role.name} />
                ) : (
                  initials
                )}
                <div className="avatar-overlay"><Icon name="upload" size={20} /></div>
              </div>
              <h2 style={{ margin: "0 0 4px", fontSize: 20 }}>{role.name}</h2>
              <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>{role.title}</p>
              <span className="status processed" style={{ marginTop: 12 }}><i />Active</span>
            </section>

            {/* Profile details */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-blue sm"><Icon name="users" size={16} /></span>Profile Details</h2>
              </div>
              <div style={{ display: "grid", gap: 0 }}>
                {[
                  { label: "Full Name", value: role.name },
                  { label: "Role", value: role.title },
                  { label: "Department", value: role.dept === "All" ? "All Departments" : role.dept === "System" ? "System Administration" : role.dept },
                  { label: "Email", value: `${role.name.split(" ")[0].toLowerCase()}@insightcast.ai` },
                  { label: "Status", value: "Active" },
                  { label: "Member Since", value: "March 2026" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 4px", borderBottom: "1px solid var(--line)" }}>
                    <span style={{ fontSize: 13, color: "var(--muted)" }}>{item.label}</span>
                    <b style={{ fontSize: 13 }}>{item.value}</b>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Activity summary */}
          <section className="card panel" style={{ marginTop: 20 }}>
            <div className="panel-head">
              <h2><span className="chip chip-green sm"><Icon name="activity" size={16} /></span>Activity Summary</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14 }}>
              {[
                { label: "Reports Uploaded", value: role.dept === "All" ? "156" : role.dept === "System" ? "—" : "48", icon: "file", color: "#1F5F97" },
                { label: "Audio Listened", value: role.dept === "System" ? "—" : "32", icon: "headphones", color: "#10b981" },
                { label: "AI Queries", value: role.dept === "System" ? "42" : "312", icon: "chat", color: "#8b5cf6" },
                { label: "Comparisons Made", value: role.dept === "System" ? "—" : "8", icon: "columns", color: "#f59e0b" },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: "center", padding: 16, background: "var(--bg, #f4f6f9)", borderRadius: 12 }}>
                  <Icon name={s.icon} size={22} style={{ color: s.color, marginBottom: 8 }} />
                  <div style={{ fontSize: 24, fontWeight: 700 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </section>
        </>
      );
}
