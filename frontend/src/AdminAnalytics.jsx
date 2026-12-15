import React from "react";
import "./admin-analytics.css";

function AdminAnalytics({ stats = {}, complaints = [] }) {
  const safeComplaints = Array.isArray(complaints) ? complaints : [];

  const countStatus = (status) =>
    safeComplaints.filter(
      (item) =>
        String(item.status || "").toUpperCase() === status
    ).length;

  const total = Number(
    stats.totalComplaints ?? safeComplaints.length
  );

  const submitted = Number(
    stats.submittedComplaints ?? countStatus("SUBMITTED")
  );

  const assigned = Number(
    stats.assignedComplaints ?? countStatus("ASSIGNED")
  );

  const inProgress = Number(
    stats.inProgressComplaints ?? countStatus("IN_PROGRESS")
  );

  const resolved = Number(
    stats.resolvedComplaints ?? countStatus("RESOLVED")
  );

  const percentage = (value) =>
    total > 0 ? Math.round((value / total) * 100) : 0;

  const resolutionRate = percentage(resolved);

  const statusItems = [
    { label: "Submitted", value: submitted, color: "#f59e0b" },
    { label: "Assigned", value: assigned, color: "#6366f1" },
    { label: "In Progress", value: inProgress, color: "#0ea5e9" },
    { label: "Resolved", value: resolved, color: "#10b981" },
  ];

  let currentAngle = 0;

  const donutGradient =
    total > 0
      ? `conic-gradient(${statusItems
          .map((item) => {
            const start = currentAngle;
            const angle = (item.value / total) * 360;
            currentAngle += angle;
            return `${item.color} ${start}deg ${currentAngle}deg`;
          })
          .join(", ")})`
      : "conic-gradient(#e5e7eb 0deg 360deg)";

  const getDepartmentName = (complaint) =>
    complaint.department?.name ||
    complaint.departmentName ||
    complaint.department ||
    "Unassigned";

  const departmentCounts = {};

  safeComplaints.forEach((complaint) => {
    const name = getDepartmentName(complaint);
    departmentCounts[name] = (departmentCounts[name] || 0) + 1;
  });

  const departmentItems = Object.entries(departmentCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const maxDepartmentCount = Math.max(
    ...departmentItems.map((item) => item[1]),
    1
  );

  const recentComplaints = [...safeComplaints]
    .sort((a, b) => {
      return (
        new Date(b.createdAt || b.date || 0) -
        new Date(a.createdAt || a.date || 0)
      );
    })
    .slice(0, 5);

  const formatStatus = (status) =>
    String(status || "SUBMITTED")
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <div className="analytics-page">
      <div className="analytics-heading">
        <div>
          <span className="analytics-eyebrow">CAMPUSCARE / ADMIN</span>
          <h1>Analytics Overview</h1>
          <p>
            Monitor complaints, department performance and resolution
            progress across your campus.
          </p>
        </div>

        <div className="analytics-live">
          <span></span>
          Live Dashboard
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <section className="analytics-stat-grid">
        <div className="analytics-stat-card">
          <div className="analytics-stat-top">
            <span>Total Complaints</span>
            <div className="analytics-icon blue-icon">▤</div>
          </div>
          <h2>{total}</h2>
          <p>All complaints received</p>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-top">
            <span>Resolved</span>
            <div className="analytics-icon green-icon">✓</div>
          </div>
          <h2>{resolved}</h2>
          <p>{resolutionRate}% resolution rate</p>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-top">
            <span>In Progress</span>
            <div className="analytics-icon cyan-icon">◷</div>
          </div>
          <h2>{inProgress}</h2>
          <p>Currently being handled</p>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-top">
            <span>Awaiting Action</span>
            <div className="analytics-icon orange-icon">!</div>
          </div>
          <h2>{submitted + assigned}</h2>
          <p>Submitted and assigned</p>
        </div>
      </section>

      {/* CHARTS */}
      <section className="analytics-chart-grid">
        <div className="analytics-panel status-panel">
          <div className="analytics-panel-heading">
            <div>
              <h3>Complaint Status Ratio</h3>
              <p>Distribution of all campus complaints</p>
            </div>
            <span className="panel-tag">STATUS</span>
          </div>

          <div className="donut-layout">
            <div
              className="donut-chart"
              style={{ background: donutGradient }}
            >
              <div className="donut-hole">
                <strong>{total}</strong>
                <span>Total</span>
              </div>
            </div>

            <div className="donut-legend">
              {statusItems.map((item) => (
                <div className="legend-item" key={item.label}>
                  <div className="legend-name">
                    <span
                      className="legend-dot"
                      style={{ background: item.color }}
                    ></span>
                    {item.label}
                  </div>
                  <div className="legend-value">
                    <strong>{item.value}</strong>
                    <span>{percentage(item.value)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="analytics-panel resolution-panel">
          <div className="analytics-panel-heading">
            <div>
              <h3>Resolution Performance</h3>
              <p>Overall complaint resolution rate</p>
            </div>
            <span className="panel-tag">PERFORMANCE</span>
          </div>

          <div className="resolution-content">
            <div
              className="resolution-ring"
              style={{
                background: `conic-gradient(#10b981 ${
                  resolutionRate * 3.6
                }deg, #e8edf4 0deg)`,
              }}
            >
              <div className="resolution-ring-inner">
                <strong>{resolutionRate}%</strong>
                <span>Resolved</span>
              </div>
            </div>

            <div className="resolution-details">
              <div>
                <span className="resolution-dot resolved-dot"></span>
                <p>Resolved complaints</p>
                <strong>{resolved}</strong>
              </div>
              <div>
                <span className="resolution-dot pending-dot"></span>
                <p>Not yet resolved</p>
                <strong>{Math.max(total - resolved, 0)}</strong>
              </div>
            </div>
          </div>

          <div className="resolution-progress">
            <div>
              <span>Resolution progress</span>
              <strong>{resolutionRate}%</strong>
            </div>
            <div className="progress-track">
              <div style={{ width: `${resolutionRate}%` }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* DEPARTMENT ANALYSIS */}
      <section className="analytics-panel department-panel">
        <div className="analytics-panel-heading">
          <div>
            <h3>Department-wise Analysis</h3>
            <p>Complaints received by each department</p>
          </div>
          <span className="panel-tag">DEPARTMENTS</span>
        </div>

        {departmentItems.length > 0 ? (
          <div className="department-bars">
            {departmentItems.map(([name, value]) => (
              <div className="department-bar-item" key={name}>
                <div className="department-bar-label">
                  <strong>{name}</strong>
                  <span>{value} complaints</span>
                </div>
                <div className="department-track">
                  <div
                    className="department-fill"
                    style={{
                      width: `${(value / maxDepartmentCount) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="analytics-empty">
            Department analysis will appear when complaint records are loaded.
          </div>
        )}
      </section>

      {/* RECENT COMPLAINTS */}
      <section className="analytics-panel recent-panel">
        <div className="analytics-panel-heading">
          <div>
            <h3>Recent Complaints</h3>
            <p>Latest complaint activity on campus</p>
          </div>
          <span className="panel-tag">LATEST RECORDS</span>
        </div>

        {recentComplaints.length > 0 ? (
          <div className="analytics-table-wrap">
            <table className="analytics-table">
              <thead>
                <tr>
                  <th>Complaint</th>
                  <th>Department</th>
                  <th>Category</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentComplaints.map((complaint, index) => (
                  <tr key={complaint.id || index}>
                    <td>
                      <strong>
                        {complaint.title || `Complaint #${complaint.id}`}
                      </strong>
                      <small>#{complaint.id || "—"}</small>
                    </td>
                    <td>{getDepartmentName(complaint)}</td>
                    <td>{complaint.category || "General"}</td>
                    <td>
                      <span
                        className={`analytics-status status-${String(
                          complaint.status || "SUBMITTED"
                        ).toLowerCase()}`}
                      >
                        {formatStatus(complaint.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="analytics-empty">
            No complaint records are available to display.
          </div>
        )}
      </section>
    </div>
  );
}

export default AdminAnalytics;