import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  CheckCheck,
  FileSpreadsheet,
  MessageSquare,
  AlertCircle,
  Clock,
  ArrowRight
} from "lucide-react";
import {
  getNotificationsForUser,
  markNotificationRead,
  markAllNotificationsRead
} from "../utils/api";
import styles from "./AdminNotifications.module.css";

export function AdminNotifications() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);

  const loadNotifications = async () => {
    const list = await getNotificationsForUser();
    setNotifications(list || []);
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkAllRead = async () => {
    await markAllNotificationsRead();
    await loadNotifications();
  };

  const handleNotificationClick = async (notif) => {
    await markNotificationRead(notif.id);
    await loadNotifications();
    if (notif.link) {
      navigate(notif.link);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "request":
        return <FileSpreadsheet size={18} color="#3b82f6" />;
      case "message":
        return <MessageSquare size={18} color="#8b5cf6" />;
      case "warning":
        return <AlertCircle size={18} color="#ef4444" />;
      default:
        return <Bell size={18} color="#0f172a" />;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Admin Notifications</h1>
          <p>System events, new reimbursement claim submissions, and employee messages.</p>
        </div>
        <button className={styles.markAllBtn} onClick={handleMarkAllRead}>
          <CheckCheck size={16} /> Mark All as Read
        </button>
      </div>

      <div className={styles.notifCard}>
        {notifications.length > 0 ? (
          <div className={styles.list}>
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className={`${styles.item} ${!notif.read ? styles.unreadItem : ""}`}
                onClick={() => handleNotificationClick(notif)}
              >
                <div className={styles.iconBox}>{getIcon(notif.type)}</div>
                <div className={styles.content}>
                  <div className={styles.titleRow}>
                    <strong>{notif.title}</strong>
                    <span className={styles.time}>
                      <Clock size={12} />
                      {new Date(notif.createdAt || notif.timestamp).toLocaleString([], {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <p>{notif.message}</p>
                </div>
                {!notif.read && <span className={styles.unreadDot} />}
                <ArrowRight size={16} className={styles.arrow} />
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <Bell size={36} color="#cbd5e1" />
            <p>No notifications at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminNotifications;
