import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileSpreadsheet,
  Clock,
  CheckCircle2,
  XCircle,
  Banknote,
  Users,
  TrendingUp,
  ArrowRight,
  Eye,
  MessageSquare,
  BarChart2,
  AlertCircle,
  Bell,
  Settings,
  Shield,
  Activity,
  ChevronRight,
  CircleDollarSign,
  UserCheck,
  CalendarDays,
  Inbox
} from "lucide-react";
import {
  getAllRequests,
  getAdminStats,
  getUsers,
  getUnreadMessageCount,
  getNotificationsForUser,
  updateRequestStatus,
  updatePaymentStatus
} from "../utils/api";
import StatusBadge from "../components/StatusBadge";
import RequestModal from "../components/RequestModal";
import styles from "./AdminDashboard.module.css";

export function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(getAdminStats());
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [, setNotifications] = useState([]);
  const [employees, setEmployees] = useState([]);

  const loadDashboardData = async () => {
    const statsData = await getAdminStats();
    setStats(statsData);
    const all = await getAllRequests();
    setRequests(all);
    const msgCount = await getUnreadMessageCount();
    setUnreadMessages(msgCount);
    const notifs = await getNotificationsForUser();
    setNotifications(notifs.slice(0, 5));
    const users = await getUsers();
    setEmployees(users);
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleApprove = async (id, remarks) => {
    await updateRequestStatus(id, "Approved", remarks);
    await loadDashboardData();
    setSelectedRequest(null);
  };

  const handleReject = async (id, rejectionReason, remarks) => {
    await updateRequestStatus(id, "Rejected", remarks, rejectionReason);
    await loadDashboardData();
    setSelectedRequest(null);
  };

  const handleMarkReimbursed = async (id) => {
    await updatePaymentStatus(id, "Reimbursed");
    await loadDashboardData();
    setSelectedRequest(null);
  };

  const pendingRequests = requests.filter((r) => r.status === "Pending");
  const recentActivity = requests.slice(0, 6);

  // Calculate ring chart percentages
  const total = stats.totalRequests || 1;
  const approvedPct = (stats.approvedRequests / total) * 100;
  const pendingPct = (stats.pendingRequests / total) * 100;
  const rejectedPct = (stats.rejectedRequests / total) * 100;

  // Get current date info
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Employee claim summary
  const employeeSummary = employees.map((emp) => {
    const empRequests = requests.filter(
      (r) => (r.employee?.email || r.employeeEmail || "").toLowerCase() === (emp.email || "").toLowerCase()
    );
    const totalClaimed = empRequests.reduce(
      (sum, r) => sum + (Number(r.amount) || 0), 0
    );
    const pendingCount = empRequests.filter((r) => r.status === "PENDING" || r.status === "Pending").length;
    return { ...emp, totalClaimed, claimCount: empRequests.length, pendingCount };
  });

  return (
    <div className={styles.container}>
      {/* Admin Command Center Header */}
      <div className={styles.headerBanner}>
        <div className={styles.headerGlow}></div>
        <div className={styles.headerContent}>
          <div className={styles.headerLeft}>
            <div className={styles.adminBadge}>
              <Shield size={14} />
              <span>Admin Control Panel</span>
            </div>
            <h1>Command Center</h1>
            <p className={styles.headerDate}>
              <CalendarDays size={15} />
              {dateStr}
            </p>
          </div>
          <div className={styles.headerRight}>
            <div className={styles.headerAlerts}>
              {stats.pendingRequests > 0 && (
                <div className={styles.urgentAlert}>
                  <AlertCircle size={16} />
                  <span>
                    <strong>{stats.pendingRequests}</strong> pending approval
                    {stats.pendingRequests > 1 ? "s" : ""}
                  </span>
                </div>
              )}
              {unreadMessages > 0 && (
                <div className={styles.messageAlert}>
                  <MessageSquare size={16} />
                  <span>
                    <strong>{unreadMessages}</strong> unread message
                    {unreadMessages > 1 ? "s" : ""}
                  </span>
                </div>
              )}
            </div>
            <button
              className={styles.primaryBtn}
              onClick={() => navigate("/admin/requests?filter=Pending")}
            >
              <Inbox size={17} />
              Review Queue
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.statBlue}`}>
          <div className={styles.statAccent}></div>
          <div className={styles.statBody}>
            <div className={styles.statTop}>
              <span className={styles.statLabel}>Total Claims</span>
              <div className={`${styles.iconBox} ${styles.blueIcon}`}>
                <FileSpreadsheet size={18} />
              </div>
            </div>
            <div className={styles.statValue}>{stats.totalRequests}</div>
            <div className={styles.statSub}>
              From {stats.totalEmployees} employees
            </div>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.statAmber}`}>
          <div className={styles.statAccent}></div>
          <div className={styles.statBody}>
            <div className={styles.statTop}>
              <span className={styles.statLabel}>Pending Review</span>
              <div className={`${styles.iconBox} ${styles.amberIcon}`}>
                <Clock size={18} />
              </div>
            </div>
            <div className={styles.statValue}>{stats.pendingRequests}</div>
            <div className={`${styles.statSub} ${styles.urgentSub}`}>
              {stats.pendingRequests > 0
                ? "⚡ Action required"
                : "✓ All caught up"}
            </div>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.statGreen}`}>
          <div className={styles.statAccent}></div>
          <div className={styles.statBody}>
            <div className={styles.statTop}>
              <span className={styles.statLabel}>Approved</span>
              <div className={`${styles.iconBox} ${styles.greenIcon}`}>
                <CheckCircle2 size={18} />
              </div>
            </div>
            <div className={styles.statValue}>{stats.approvedRequests}</div>
            <div className={styles.statSub}>
              ₹{stats.approvedAmount.toLocaleString()} authorized
            </div>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.statRed}`}>
          <div className={styles.statAccent}></div>
          <div className={styles.statBody}>
            <div className={styles.statTop}>
              <span className={styles.statLabel}>Rejected</span>
              <div className={`${styles.iconBox} ${styles.redIcon}`}>
                <XCircle size={18} />
              </div>
            </div>
            <div className={styles.statValue}>{stats.rejectedRequests}</div>
            <div className={styles.statSub}>Claims declined</div>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.statIndigo}`}>
          <div className={styles.statAccent}></div>
          <div className={styles.statBody}>
            <div className={styles.statTop}>
              <span className={styles.statLabel}>Total Reimbursed</span>
              <div className={`${styles.iconBox} ${styles.indigoIcon}`}>
                <CircleDollarSign size={18} />
              </div>
            </div>
            <div className={styles.statValue}>
              ₹{stats.totalReimbursedAmount.toLocaleString()}
            </div>
            <div className={styles.statSub}>
              {stats.reimbursedRequests} claims paid
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className={styles.mainGrid}>
        {/* Left Column */}
        <div className={styles.leftCol}>
          {/* Pending Actions Panel */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardHeaderLeft}>
                <div className={styles.cardIconWrap}>
                  <Clock size={18} />
                </div>
                <div>
                  <h3>Pending Actions</h3>
                  <p className={styles.cardSubtitle}>
                    Requests awaiting your review
                  </p>
                </div>
              </div>
              <button
                className={styles.cardLink}
                onClick={() => navigate("/admin/requests?filter=Pending")}
              >
                View All <ArrowRight size={14} />
              </button>
            </div>

            <div className={styles.pendingList}>
              {pendingRequests.length > 0 ? (
                pendingRequests.slice(0, 4).map((req) => (
                  <div key={req.id} className={styles.pendingItem}>
                    <div className={styles.pendingAvatar}>
                      {req.employeeName?.charAt(0) || "?"}
                    </div>
                    <div className={styles.pendingInfo}>
                      <strong>{req.expense}</strong>
                      <span>
                        {req.employeeName} • {req.id} •{" "}
                        ₹{Number(req.amount).toLocaleString()}
                      </span>
                    </div>
                    <div className={styles.pendingActions}>
                      <button
                        className={styles.reviewBtn}
                        onClick={() => setSelectedRequest(req)}
                      >
                        <Eye size={14} /> Review
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className={styles.emptyState}>
                  <CheckCircle2 size={28} color="#22c55e" />
                  <p>All caught up! No pending requests.</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Activity Timeline */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardHeaderLeft}>
                <div className={styles.cardIconWrap}>
                  <Activity size={18} />
                </div>
                <div>
                  <h3>Recent Activity</h3>
                  <p className={styles.cardSubtitle}>
                    Latest claim submissions & updates
                  </p>
                </div>
              </div>
              <button
                className={styles.cardLink}
                onClick={() => navigate("/admin/requests")}
              >
                All Requests <ArrowRight size={14} />
              </button>
            </div>

            <div className={styles.timeline}>
              {recentActivity.map((req, idx) => (
                <div
                  key={req.id}
                  className={`${styles.timelineItem} ${
                    idx === recentActivity.length - 1 ? styles.timelineLast : ""
                  }`}
                >
                  <div
                    className={`${styles.timelineDot} ${
                      req.status === "Approved"
                        ? styles.dotGreen
                        : req.status === "Rejected"
                        ? styles.dotRed
                        : req.payment === "Reimbursed"
                        ? styles.dotBlue
                        : styles.dotAmber
                    }`}
                  ></div>
                  <div className={styles.timelineContent}>
                    <div className={styles.timelineMain}>
                      <strong>{req.employeeName}</strong>
                      <span className={styles.timelineAction}>
                        {req.status === "Pending"
                          ? "submitted"
                          : req.status === "Approved" &&
                            req.payment === "Reimbursed"
                          ? "reimbursed"
                          : req.status === "Approved"
                          ? "approved"
                          : "rejected"}
                      </span>
                      <span className={styles.timelineExpense}>
                        {req.expense}
                      </span>
                    </div>
                    <div className={styles.timelineMeta}>
                      <span className={styles.timelineAmount}>
                        ₹{Number(req.amount).toLocaleString()}
                      </span>
                      <span className={styles.timelineDate}>{req.date}</span>
                      <StatusBadge status={req.status} payment={req.payment} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.rightCol}>
          {/* Status Distribution Ring Chart */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardHeaderLeft}>
                <div className={styles.cardIconWrap}>
                  <BarChart2 size={18} />
                </div>
                <h3>Status Overview</h3>
              </div>
              <button
                className={styles.cardLink}
                onClick={() => navigate("/admin/analytics")}
              >
                Analytics <ArrowRight size={14} />
              </button>
            </div>

            <div className={styles.ringChartContainer}>
              <div className={styles.ringChart}>
                <svg viewBox="0 0 120 120" className={styles.ringSvg}>
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#f1f5f9"
                    strokeWidth="12"
                  />
                  {/* Approved */}
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="12"
                    strokeDasharray={`${approvedPct * 3.14} ${314 - approvedPct * 3.14}`}
                    strokeDashoffset="0"
                    transform="rotate(-90 60 60)"
                    className={styles.ringSegment}
                  />
                  {/* Pending */}
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="12"
                    strokeDasharray={`${pendingPct * 3.14} ${314 - pendingPct * 3.14}`}
                    strokeDashoffset={`${-approvedPct * 3.14}`}
                    transform="rotate(-90 60 60)"
                    className={styles.ringSegment}
                  />
                  {/* Rejected */}
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="12"
                    strokeDasharray={`${rejectedPct * 3.14} ${314 - rejectedPct * 3.14}`}
                    strokeDashoffset={`${-(approvedPct + pendingPct) * 3.14}`}
                    transform="rotate(-90 60 60)"
                    className={styles.ringSegment}
                  />
                </svg>
                <div className={styles.ringCenter}>
                  <span className={styles.ringTotal}>{stats.totalRequests}</span>
                  <span className={styles.ringLabel}>Total</span>
                </div>
              </div>
              <div className={styles.ringLegend}>
                <div className={styles.legendRow}>
                  <span
                    className={styles.legendDot}
                    style={{ background: "#22c55e" }}
                  ></span>
                  <span>Approved</span>
                  <strong>{stats.approvedRequests}</strong>
                </div>
                <div className={styles.legendRow}>
                  <span
                    className={styles.legendDot}
                    style={{ background: "#f59e0b" }}
                  ></span>
                  <span>Pending</span>
                  <strong>{stats.pendingRequests}</strong>
                </div>
                <div className={styles.legendRow}>
                  <span
                    className={styles.legendDot}
                    style={{ background: "#ef4444" }}
                  ></span>
                  <span>Rejected</span>
                  <strong>{stats.rejectedRequests}</strong>
                </div>
                <div className={styles.legendRow}>
                  <span
                    className={styles.legendDot}
                    style={{ background: "#3b82f6" }}
                  ></span>
                  <span>Reimbursed</span>
                  <strong>{stats.reimbursedRequests}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Employee Overview */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardHeaderLeft}>
                <div className={styles.cardIconWrap}>
                  <Users size={18} />
                </div>
                <h3>Employee Overview</h3>
              </div>
              <button
                className={styles.cardLink}
                onClick={() => navigate("/admin/employees")}
              >
                All Employees <ArrowRight size={14} />
              </button>
            </div>

            <div className={styles.employeeList}>
              {employeeSummary.map((emp) => (
                <div key={emp.id} className={styles.employeeItem}>
                  <div className={styles.empAvatar}>{emp.avatar || emp.name?.charAt(0)}</div>
                  <div className={styles.empInfo}>
                    <strong>{emp.name}</strong>
                    <span>{emp.designation}</span>
                  </div>
                  <div className={styles.empStats}>
                    <span className={styles.empClaims}>
                      {emp.claimCount} claims
                    </span>
                    <span className={styles.empAmount}>
                      ₹{emp.totalClaimed.toLocaleString()}
                    </span>
                    {emp.pendingCount > 0 && (
                      <span className={styles.empPending}>
                        {emp.pendingCount} pending
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardHeaderLeft}>
                <div className={styles.cardIconWrap}>
                  <TrendingUp size={18} />
                </div>
                <h3>Quick Navigation</h3>
              </div>
            </div>
            <div className={styles.quickNavGrid}>
              <button
                className={styles.quickNavItem}
                onClick={() => navigate("/admin/requests")}
              >
                <FileSpreadsheet size={20} />
                <span>All Requests</span>
                <ChevronRight size={14} className={styles.navArrow} />
              </button>
              <button
                className={styles.quickNavItem}
                onClick={() => navigate("/admin/employees")}
              >
                <UserCheck size={20} />
                <span>Employees</span>
                <ChevronRight size={14} className={styles.navArrow} />
              </button>
              <button
                className={styles.quickNavItem}
                onClick={() => navigate("/admin/messages")}
              >
                <MessageSquare size={20} />
                <span>Messages</span>
                {unreadMessages > 0 && (
                  <span className={styles.navBadge}>{unreadMessages}</span>
                )}
                <ChevronRight size={14} className={styles.navArrow} />
              </button>
              <button
                className={styles.quickNavItem}
                onClick={() => navigate("/admin/analytics")}
              >
                <BarChart2 size={20} />
                <span>Analytics</span>
                <ChevronRight size={14} className={styles.navArrow} />
              </button>
              <button
                className={styles.quickNavItem}
                onClick={() => navigate("/admin/notifications")}
              >
                <Bell size={20} />
                <span>Notifications</span>
                <ChevronRight size={14} className={styles.navArrow} />
              </button>
              <button
                className={styles.quickNavItem}
                onClick={() => navigate("/admin/settings")}
              >
                <Settings size={20} />
                <span>Settings</span>
                <ChevronRight size={14} className={styles.navArrow} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Request Details Modal */}
      {selectedRequest && (
        <RequestModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          isAdmin={true}
          onApprove={handleApprove}
          onReject={handleReject}
          onMarkReimbursed={handleMarkReimbursed}
        />
      )}
    </div>
  );
}

export default AdminDashboard;