import { ADMIN_USERS } from "../../data/dashboardData";

export default function AdminUsersPage({ Icon, toast }) {
      return (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>User Management</h1>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <button className="btn-solid" style={{ display: "inline-flex", alignItems: "center", gap: 6 }} onClick={() => toast("Add user form — connect to Cognito AdminCreateUser")}>
                <Icon name="plus" size={15} /> Add User
              </button>
            </div>
          </div>
          <section className="card panel">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Department</th>
                    <th>Status</th>
                    <th>Reports</th>
                    <th>AI Queries</th>
                    <th>Last Login</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {ADMIN_USERS.map((u) => (
                    <tr key={u.email}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div className="avatar" style={{ width: 32, height: 32, fontSize: 11 }}>{u.name.split(" ").map((w) => w[0]).join("")}</div>
                          <div>
                            <b style={{ display: "block", fontSize: 13 }}>{u.name}</b>
                            <span style={{ fontSize: 11, color: "var(--muted)" }}>{u.email}</span>
                          </div>
                        </div>
                      </td>
                      <td><span style={{ fontSize: 12 }}>{u.role}</span></td>
                      <td>{u.dept}</td>
                      <td>
                        <span className={`status ${u.status === "Active" ? "processed" : "queued"}`}>
                          <i />{u.status}
                        </span>
                      </td>
                      <td className="strong">{u.reports}</td>
                      <td className="strong">{u.queries}</td>
                      <td style={{ color: "var(--muted)", fontSize: 12 }}>{u.lastLogin}</td>
                      <td>
                        <div className="actions">
                          <button className="act text-action" title="Edit user" onClick={() => toast("Edit user — connect to Cognito AdminUpdateUserAttributes")}>Edit</button>
                          <button className="act text-action" title={u.status === "Active" ? "Disable user" : "Enable user"} onClick={() => toast(`${u.status === "Active" ? "Disable" : "Enable"} user — connect to Cognito`)}>{u.status === "Active" ? "Disable" : "Enable"}</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 4px 0", borderTop: "1px solid var(--line)", marginTop: 8 }}>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>Showing {ADMIN_USERS.length} of {ADMIN_USERS.length} users</span>
              <div style={{ display: "flex", gap: 4 }}>
                <button className="act" style={{ fontSize: 12, width: "auto", padding: "4px 12px" }} disabled>Previous</button>
                <button className="act" style={{ fontSize: 12, width: "auto", padding: "4px 12px", background: "var(--primary, #1F5F97)", color: "#fff", borderColor: "transparent" }}>1</button>
                <button className="act" style={{ fontSize: 12, width: "auto", padding: "4px 12px" }} disabled>Next</button>
              </div>
            </div>
          </section>
        </>
      );
}
