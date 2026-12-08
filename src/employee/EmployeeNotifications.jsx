import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  CheckCheck,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Banknote,
  Clock,
  ArrowRight
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  getNotificationsForUser,
  markNotificationRead,
  markAllNotificationsRead
} from "../utils/api";
import styles from "./EmployeeNotifications.module.css";

export function EmployeeNotifications() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);

  const loadNotifications = async () => {
    const list = await getNotificationsForUser();
    setNotifications(list || []);
  };

  useEffect(() => {
    loadNotifications();
  }, [user]);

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
      case "success":
        return <CheckCircle2 size={18} color="#16a34a" />;
      case "warning":
        return <AlertCircle size={18} color="#ef4444" />;
      case "message":
        return <MessageCircle size={18} color="#3b82f6" />;
      default:
        return <Bell size={18} color="#10b981" />;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>My Notifications</h1>
          <p>Status alerts on your submitted expenses, approval updates, and messages from HR.</p>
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
            <p>No notifications for your account.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployeeNotifications;
