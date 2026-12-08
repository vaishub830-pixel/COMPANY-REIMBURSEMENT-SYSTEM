import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Wallet,
  PlusCircle,
  Clock,
  CheckCircle2,
  XCircle,
  Banknote,
  Receipt,
  ArrowRight,
  Eye,
  MessageCircle,
  AlertCircle,
  Bell
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  getAllRequests,
  getEmployeeStats,
  getNotificationsForUser
} from "../utils/api";
import StatusBadge from "../components/StatusBadge";
import RequestModal from "../components/RequestModal";
import styles from "./EmployeeDashboard.module.css";

export function EmployeeDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalClaimed: 0,
    approvedAmount: 0,
    pendingCount: 0,
    reimbursedAmount: 0,
    totalRequests: 0,
  });
  const [requests, setRequests] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const loadData = async () => {
    if (user?.email) {
      const s = await getEmployeeStats();
      setStats({
        totalClaimed: s.totalClaimed || 0,
        approvedAmount: s.approvedAmount || 0,
        pendingCount: s.pendingCount || 0,
        reimbursedAmount: s.reimbursedAmount || 0,
        totalRequests: s.totalRequests || 0,
      });
      const reqs = await getAllRequests();
      setRequests(reqs);
      const notifs = await getNotificationsForUser();
      setNotifications(notifs.slice(0, 3));
    }
  };

  useEffect(() => {
    loadData();
    // Intentionally use the current route/user snapshot for this effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const recentRequests = requests.slice(0, 4);

  return (
    <div className={styles.container}>
      {/* Welcome Banner */}
      <div className={styles.welcomeBanner}>
        <div>
          <h1>Welcome back, {user?.name || "Employee"} 👋</h1>
          <p>Submit work expenses, track approval timelines, and receive fast reimbursements.</p>
        </div>
        <button
          className={styles.newClaimBtn}
          onClick={() => navigate("/employee/new-request")}
        >
          <PlusCircle size={18} /> Submit New Expense
        </button>
      </div>

      {/* Employee Personal Metric Cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Total Expenses Claimed</span>
            <div className={`${styles.iconBox} ${styles.blueIcon}`}>
              <Wallet size={18} />
            </div>
          </div>
          <div className={styles.statValue}>₹{stats.totalClaimed.toLocaleString()}</div>
          <span className={styles.statSub}>{stats.totalRequests} claims submitted to date</span>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Approved Amount</span>
            <div className={`${styles.iconBox} ${styles.greenIcon}`}>
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className={`${styles.statValue} ${styles.greenValue}`}>
            ₹{stats.approvedAmount.toLocaleString()}
          </div>
          <span className={styles.statSub}>Authorized by Finance Team</span>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Claims Under Review</span>
            <div className={`${styles.iconBox} ${styles.amberIcon}`}>
              <Clock size={18} />
            </div>
          </div>
          <div className={styles.statValue}>{stats.pendingCount}</div>
          <span className={`${styles.statSub} ${stats.pendingCount > 0 ? styles.amberText : ""}`}>
            {stats.pendingCount > 0 ? "Pending HR / Admin review" : "No pending claims"}
          </span>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statTop}>
            <span className={styles.statLabel}>Reimbursed Funds (Paid)</span>
            <div className={`${styles.iconBox} ${styles.indigoIcon}`}>
              <Banknote size={18} />
            </div>
          </div>
          <div className={styles.statValue}>₹{stats.reimbursedAmount.toLocaleString()}</div>
          <span className={styles.statSub}>Credited via Paytm UPI / Bank</span>
        </div>
      </div>

      {/* Main Split Content */}
      <div className={styles.mainGrid}>
        {/* Recent Personal Claims */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h3>My Recent Claims</h3>
              <p className={styles.cardSubtitle}>Your latest expense submissions</p>
            </div>
            <button
              className={styles.linkBtn}
              onClick={() => navigate("/employee/requests")}
            >
              View All ({requests.length}) <ArrowRight size={14} />
            </button>
          </div>

          <div className={styles.requestList}>
            {recentRequests.length > 0 ? (
              recentRequests.map((req) => (
                <div key={req.id} className={styles.requestItem}>
                  <div className={styles.reqIconBox}>
                    <Receipt size={20} />
                  </div>
                  <div className={styles.reqInfo}>
                    <strong>{req.expense}</strong>
                    <span>
                      {req.id} • {req.date} • {req.category}
                    </span>
                  </div>
                  <div className={styles.reqRight}>
                    <strong className={styles.reqAmount}>
                      ₹{Number(req.amount).toLocaleString()}
                    </strong>
                    <StatusBadge status={req.status} payment={req.payment} />
                    <button
                      className={styles.viewBtn}
                      onClick={() => setSelectedRequest(req)}
                    >
                      <Eye size={14} /> View
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className={styles.emptyState}>
                <Receipt size={32} color="#94a3b8" />
                <p>No reimbursement requests submitted yet.</p>
                <button
                  className={styles.miniCreateBtn}
                  onClick={() => navigate("/employee/new-request")}
                >
                  Create your first request
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Quick Notifications & Chat Shortcut */}
        <div className={styles.sideCol}>
          {/* Notifications Card */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.headerLeftWithIcon}>
                <Bell size={18} color="#3b82f6" />
                <h3>Recent Alerts</h3>
              </div>
              <button
                className={styles.linkBtn}
                onClick={() => navigate("/employee/notifications")}
              >
                View All
              </button>
            </div>

            <div className={styles.notifList}>
              {notifications.length > 0 ? (
                notifications.map((n) => (
                  <div key={n.id} className={styles.notifItem}>
                    <div className={styles.notifBullet}></div>
                    <div>
                      <strong>{n.title}</strong>
                      <p>{n.message}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className={styles.noNotif}>No new notifications.</p>
              )}
            </div>
          </div>

          {/* Chat with Admin CTA */}
          <div className={styles.chatCtaCard}>
            <div className={styles.chatCtaIcon}>
              <MessageCircle size={24} color="#ffffff" />
            </div>
            <div>
              <h4>Have Questions About Your Claim?</h4>
              <p>Chat directly with the Finance & HR Admin team for fast resolution.</p>
            </div>
            <button
              className={styles.chatCtaBtn}
              onClick={() => navigate("/employee/messages")}
            >
              Open HR Chat <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {selectedRequest && (
        <RequestModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          isAdmin={false}
        />
      )}
    </div>
  );
}

export default EmployeeDashboard;