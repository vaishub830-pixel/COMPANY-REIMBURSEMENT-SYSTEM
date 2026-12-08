import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Search,
  Mail,
  Phone,
  Calendar,
  MessageCircle,
  FileSpreadsheet,
  Building,
  CheckCircle2,
  Clock,
  ArrowRight,
  ExternalLink
} from "lucide-react";
import { getUsers, getAllRequests } from "../utils/api";
import RequestModal from "../components/RequestModal";
import StatusBadge from "../components/StatusBadge";
import styles from "./AdminEmployees.module.css";

export function AdminEmployees() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [requests, setRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const loadData = async () => {
    const allUsers = await getUsers();
    const allReqs = await getAllRequests();
    setEmployees(allUsers);
    setRequests(allReqs);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredEmployees = employees.filter((emp) => {
    const query = searchTerm.toLowerCase().trim();
    return (
      !query ||
      emp.name.toLowerCase().includes(query) ||
      emp.email.toLowerCase().includes(query) ||
      emp.department.toLowerCase().includes(query) ||
      (emp.employeeId && emp.employeeId.toLowerCase().includes(query))
    );
  });

  const getEmployeeStats = (email) => {
    const empReqs = requests.filter((r) =>
      (r.employee?.email || r.employeeEmail || "").toLowerCase() === email.toLowerCase()
    );
    const totalClaimed = empReqs.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
    const totalReimbursed = empReqs
      .filter((r) => r.payment === "REIMBURSED" || r.payment === "Reimbursed")
      .reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
    const pendingCount = empReqs.filter((r) => r.status === "PENDING" || r.status === "Pending").length;

    return {
      count: empReqs.length,
      totalClaimed,
      totalReimbursed,
      pendingCount,
      requests: empReqs
    };
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1>Employee Reimbursement Management</h1>
          <p>View registered company employees, their reimbursement claims, and total disbursements.</p>
        </div>
        <div className={styles.searchBox}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search employees by name, email, department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Employees Grid */}
      <div className={styles.grid}>
        {filteredEmployees.map((emp) => {
          const stats = getEmployeeStats(emp.email);

          return (
            <div key={emp.email} className={styles.card}>
              {/* Employee Top */}
              <div className={styles.cardTop}>
                <div className={styles.avatarCircle}>{emp.avatar || emp.name[0]}</div>
                <div className={styles.empHeaderInfo}>
                  <div className={styles.nameRow}>
                    <h3>{emp.name}</h3>
                    <span className={styles.empIdBadge}>{emp.employeeId || "EMP"}</span>
                  </div>
                  <span className={styles.designationText}>{emp.designation}</span>
                  <span className={styles.deptBadge}>{emp.department}</span>
                </div>
              </div>

              {/* Contact Meta */}
              <div className={styles.contactMeta}>
                <div className={styles.metaRow}>
                  <Mail size={14} />
                  <span>{emp.email}</span>
                </div>
                <div className={styles.metaRow}>
                  <Phone size={14} />
                  <span>{emp.phone || "+91 98765 00000"}</span>
                </div>
                <div className={styles.metaRow}>
                  <Calendar size={14} />
                  <span>Joined: {emp.joiningDate || "June 2025"}</span>
                </div>
              </div>

              {/* Reimbursement Stats */}
              <div className={styles.statsStrip}>
                <div className={styles.statBox}>
                  <span className={styles.statLabel}>Total Claims</span>
                  <strong>{stats.count}</strong>
                </div>
                <div className={styles.statBox}>
                  <span className={styles.statLabel}>Reimbursed</span>
                  <strong className={styles.reimbursedAmount}>
                    ₹{stats.totalReimbursed.toLocaleString()}
                  </strong>
                </div>
                <div className={styles.statBox}>
                  <span className={styles.statLabel}>Pending</span>
                  <strong className={stats.pendingCount > 0 ? styles.pendingAlert : ""}>
                    {stats.pendingCount}
                  </strong>
                </div>
              </div>

              {/* Actions Footer */}
              <div className={styles.cardActions}>
                <button
                  className={styles.viewHistoryBtn}
                  onClick={() => setSelectedEmployee({ ...emp, stats })}
                >
                  <FileSpreadsheet size={15} /> Claim History ({stats.count})
                </button>
                <button
                  className={styles.msgBtn}
                  onClick={() => navigate(`/admin/messages?employee=${encodeURIComponent(emp.email)}`)}
                  title={`Chat with ${emp.name}`}
                >
                  <MessageCircle size={15} /> Message
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Employee Details Modal / Claims History */}
      {selectedEmployee && (
        <div className={styles.overlay} onClick={() => setSelectedEmployee(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div className={styles.modalEmpInfo}>
                <div className={styles.avatarCircle}>
                  {selectedEmployee.avatar || selectedEmployee.name[0]}
                </div>
                <div>
                  <h2>{selectedEmployee.name} - Reimbursement History</h2>
                  <p>{selectedEmployee.email} • {selectedEmployee.employeeId} • {selectedEmployee.department}</p>
                </div>
              </div>
              <button
                className={styles.closeBtn}
                onClick={() => setSelectedEmployee(null)}
              >
                ✕
              </button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.historyStats}>
                <div>
                  <span>Total Submitted:</span>
                  <strong>₹{selectedEmployee.stats.totalClaimed.toLocaleString()}</strong>
                </div>
                <div>
                  <span>Total Reimbursed:</span>
                  <strong style={{ color: "#16a34a" }}>
                    ₹{selectedEmployee.stats.totalReimbursed.toLocaleString()}
                  </strong>
                </div>
                <div>
                  <span>Claims Count:</span>
                  <strong>{selectedEmployee.stats.count}</strong>
                </div>
              </div>

              <h3>All Submitted Claims</h3>
              <div className={styles.historyList}>
                {selectedEmployee.stats.requests.length > 0 ? (
                  selectedEmployee.stats.requests.map((r) => (
                    <div key={r.id} className={styles.historyItem}>
                      <div className={styles.historyItemLeft}>
                        <strong>{r.expense}</strong>
                        <span>{r.id} • {r.date} • {r.category}</span>
                      </div>
                      <div className={styles.historyItemRight}>
                        <strong>₹{Number(r.amount).toLocaleString()}</strong>
                        <StatusBadge status={r.status} payment={r.payment} />
                        <button
                          className={styles.reviewMiniBtn}
                          onClick={() => setSelectedRequest(r)}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className={styles.noClaimsText}>No reimbursement claims submitted by this employee yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full Request Details Modal */}
      {selectedRequest && (
        <RequestModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          isAdmin={true}
          onApprove={() => { loadData(); setSelectedRequest(null); }}
          onReject={() => { loadData(); setSelectedRequest(null); }}
          onMarkReimbursed={() => { loadData(); setSelectedRequest(null); }}
        />
      )}
    </div>
  );
}

export default AdminEmployees;
