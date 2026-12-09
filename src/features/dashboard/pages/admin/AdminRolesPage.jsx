import { ADMIN_ROLE_DEFS, PERM_LABELS } from "../../data/dashboardData";

export default function AdminRolesPage({ Icon, toast }) {
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 16px" }}>Role Management</h1>

          {/* Role cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14, marginBottom: 20 }}>
            {ADMIN_ROLE_DEFS.map((r) => (
              <div key={r.name} className="card" style={{ padding: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <span className="chip chip-indigo"><Icon name="shield" size={18} /></span>
                  <div style={{ flex: 1 }}>
                    <b style={{ fontSize: 15 }}>{r.name}</b>
                    <div style={{ fontSize: 11, color: "var(--muted)" }}>{r.users} user{r.users !== 1 ? "s" : ""}</div>
                  </div>
                  <button className="act text-action" title="Edit role" onClick={() => toast("Edit role — Cognito group management")}>Edit</button>
                </div>
                <p style={{ fontSize: 13, color: "var(--muted)", margin: 0, lineHeight: 1.5 }}>{r.desc}</p>
              </div>
            ))}
          </div>

          {/* Permissions matrix */}
          <section className="card panel">
            <div className="panel-head">
              <h2><span className="chip chip-indigo sm"><Icon name="shield" size={16} /></span>Permissions Matrix</h2>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Role</th>
                    {Object.values(PERM_LABELS).map((p) => <th key={p} style={{ textAlign: "center", fontSize: 10 }}>{p}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {ADMIN_ROLE_DEFS.map((r) => (
                    <tr key={r.name}>
                      <td><b>{r.name}</b></td>
                      {Object.keys(PERM_LABELS).map((k) => (
                        <td key={k} style={{ textAlign: "center" }}>
                          {r.perms[k] ? (
                            <span style={{ color: "#10b981" }}><Icon name="check" size={16} stroke={3} /></span>
                          ) : (
                            <span style={{ color: "var(--line)" }}><Icon name="minus" size={16} /></span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      );
}
