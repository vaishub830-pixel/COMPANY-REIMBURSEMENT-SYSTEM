import React, { useState } from "react";
import {
  Settings,
  Bell,
  CheckCircle2,
  Shield,
  Smartphone,
  Save
} from "lucide-react";
import styles from "./EmployeeSettings.module.css";

export function EmployeeSettings() {
  const [emailNotif, setEmailNotif] = useState(true);
  const [statusUpdateNotif, setStatusUpdateNotif] = useState(true);
  const [chatNotif, setChatNotif] = useState(true);
  const [payoutAlerts, setPayoutAlerts] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Employee Account Settings</h1>
          <p>Manage notification preferences and reimbursement alerts.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className={styles.successBanner}>
          <CheckCircle2 size={18} />
          <span>Notification preferences updated successfully!</span>
        </div>
      )}

      <form onSubmit={handleSave} className={styles.formGrid}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <Bell size={18} color="#10b981" />
            <h3>Notification Preferences</h3>
          </div>

          <div className={styles.settingRow}>
            <div>
              <strong>Claim Status Updates</strong>
              <p>Receive instant in-app alerts when HR approves or updates your claim</p>
            </div>
            <label className={styles.switch}>
              <input
                type="checkbox"
                checked={statusUpdateNotif}
                onChange={(e) => setStatusUpdateNotif(e.target.checked)}
              />
              <span className={styles.slider}></span>
            </label>
          </div>

          <div className={styles.settingRow}>
            <div>
              <strong>Payment Disbursal Alerts</strong>
              <p>Get notified when reimbursement funds are credited to your UPI account</p>
            </div>
            <label className={styles.switch}>
              <input
                type="checkbox"
                checked={payoutAlerts}
                onChange={(e) => setPayoutAlerts(e.target.checked)}
              />
              <span className={styles.slider}></span>
            </label>
          </div>

          <div className={styles.settingRow}>
            <div>
              <strong>HR Chat Messages</strong>
              <p>Get notified when the Finance team sends a direct message</p>
            </div>
            <label className={styles.switch}>
              <input
                type="checkbox"
                checked={chatNotif}
                onChange={(e) => setChatNotif(e.target.checked)}
              />
              <span className={styles.slider}></span>
            </label>
          </div>

          <div className={styles.settingRow}>
            <div>
              <strong>Email Digest</strong>
              <p>Receive weekly summary of all processed reimbursements</p>
            </div>
            <label className={styles.switch}>
              <input
                type="checkbox"
                checked={emailNotif}
                onChange={(e) => setEmailNotif(e.target.checked)}
              />
              <span className={styles.slider}></span>
            </label>
          </div>

          <button type="submit" className={styles.saveBtn}>
            <Save size={16} /> Save Notification Settings
          </button>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <Shield size={18} color="#3b82f6" />
            <h3>Security & Role Access Information</h3>
          </div>

          <div className={styles.securityInfo}>
            <p>
              Your account is authenticated as <strong>EMPLOYEE</strong>. Role permissions strictly prevent access to administrator management tools and company-wide financial summaries.
            </p>
            <div className={styles.securityBullet}>
              <span>✓</span> Direct 1-on-1 private messaging with HR
            </div>
            <div className={styles.securityBullet}>
              <span>✓</span> Encrypted Paytm payment proof storage
            </div>
            <div className={styles.securityBullet}>
              <span>✓</span> Protected route enforcement
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default EmployeeSettings;
