
import { useState } from "react";
import {
  Settings,
  User,
  Bell,
  Shield,
  Lock,
  Save,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

import styles from "./AdminSettings.module.css";

function AdminSettings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: "CRMS Administrator",
    email: "admin@crms.com",
    department: "Administration",
    designation: "System Administrator"
  });

  const [notifications, setNotifications] = useState({
    newRequests: true,
    requestUpdates: true,
    employeeMessages: true,
    monthlyReports: false
  });

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const handleProfileChange = (event) => {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value
    });
    setSaved(false);
  };

  const handleNotificationChange = (event) => {
    setNotifications({
      ...notifications,
      [event.target.name]: event.target.checked
    });
    setSaved(false);
  };

  const handleSecurityChange = (event) => {
    setSecurity({
      ...security,
      [event.target.name]: event.target.value
    });
    setSaved(false);
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (activeTab === "security") {
      if (security.newPassword !== security.confirmPassword) {
        alert("New password and confirm password do not match.");
        return;
      }

      if (security.newPassword.length < 8) {
        alert("Password must contain at least 8 characters.");
        return;
      }
    }

    setSaved(true);

    if (activeTab === "security") {
      setSecurity({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
    }

    setTimeout(() => setSaved(false), 3000);
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield }
  ];

  return (
    <div className={styles.container}>

      {/* Page Header */}
      <div className={styles.header}>
        <div>
          <h1>Settings</h1>
          <p>Manage your CRMS administrator account preferences.</p>
        </div>
        <Settings size={28} />
      </div>

      {/* Settings Layout */}
      <div className={styles.settingsContainer}>

        {/* Settings Tabs */}
        <aside className={styles.settingsSidebar}>
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                className={
                  activeTab === tab.id ? styles.activeTab : ""
                }
                onClick={() => {
                  setActiveTab(tab.id);
                  setSaved(false);
                }}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Settings Content */}
        <main className={styles.settingsContent}>

          {saved && (
            <div className={styles.successMessage}>
              <CheckCircle2 size={18} />
              Changes saved successfully.
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <form onSubmit={handleSave}>
              <div className={styles.sectionHeader}>
                <div className={styles.sectionIcon}>
                  <User size={21} />
                </div>
                <div>
                  <h2>Administrator Profile</h2>
                  <p>Update your account information.</p>
                </div>
              </div>

              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="admin-name">Full name</label>
                  <input
                    id="admin-name"
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="admin-profile-email">Email address</label>
                  <input
                    id="admin-profile-email"
                    name="email"
                    type="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="admin-department">Department</label>
                  <input
                    id="admin-department"
                    name="department"
                    value={profile.department}
                    onChange={handleProfileChange}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="admin-designation">Designation</label>
                  <input
                    id="admin-designation"
                    name="designation"
                    value={profile.designation}
                    onChange={handleProfileChange}
                  />
                </div>
              </div>

              <div className={styles.buttonRow}>
                <button type="submit" className={styles.saveButton}>
                  <Save size={17} />
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {/* Notifications Tab */}
          {activeTab === "notifications" && (
            <form onSubmit={handleSave}>
              <div className={styles.sectionHeader}>
                <div className={styles.sectionIcon}>
                  <Bell size={21} />
                </div>
                <div>
                  <h2>Notification Preferences</h2>
                  <p>Choose which administrator notifications you want to receive.</p>
                </div>
              </div>

              <div className={styles.notificationOptions}>
                <label className={styles.toggleRow}>
                  <span>
                    <strong>New reimbursement requests</strong>
                    <small>Receive an alert when an employee submits a claim.</small>
                  </span>
                  <input
                    type="checkbox"
                    name="newRequests"
                    checked={notifications.newRequests}
                    onChange={handleNotificationChange}
                  />
                </label>

                <label className={styles.toggleRow}>
                  <span>
                    <strong>Request status updates</strong>
                    <small>Receive updates when reimbursement requests change status.</small>
                  </span>
                  <input
                    type="checkbox"
                    name="requestUpdates"
                    checked={notifications.requestUpdates}
                    onChange={handleNotificationChange}
                  />
                </label>

                <label className={styles.toggleRow}>
                  <span>
                    <strong>Employee messages</strong>
                    <small>Receive notifications about new employee messages.</small>
                  </span>
                  <input
                    type="checkbox"
                    name="employeeMessages"
                    checked={notifications.employeeMessages}
                    onChange={handleNotificationChange}
                  />
                </label>

                <label className={styles.toggleRow}>
                  <span>
                    <strong>Monthly reports</strong>
                    <small>Receive monthly reimbursement report reminders.</small>
                  </span>
                  <input
                    type="checkbox"
                    name="monthlyReports"
                    checked={notifications.monthlyReports}
                    onChange={handleNotificationChange}
                  />
                </label>
              </div>

              <div className={styles.buttonRow}>
                <button type="submit" className={styles.saveButton}>
                  <Save size={17} />
                  Save Preferences
                </button>
              </div>
            </form>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <form onSubmit={handleSave}>
              <div className={styles.sectionHeader}>
                <div className={styles.sectionIcon}>
                  <Shield size={21} />
                </div>
                <div>
                  <h2>Security Settings</h2>
                  <p>Change your administrator account password.</p>
                </div>
              </div>

              <div className={styles.securityForm}>
                <div className={styles.formGroup}>
                  <label htmlFor="current-password">Current password</label>
                  <input
                    id="current-password"
                    name="currentPassword"
                    type="password"
                    value={security.currentPassword}
                    onChange={handleSecurityChange}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="new-password">New password</label>
                  <div className={styles.passwordField}>
                    <input
                      id="new-password"
                      name="newPassword"
                      type={showPassword ? "text" : "password"}
                      value={security.newPassword}
                      onChange={handleSecurityChange}
                      minLength={8}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="confirm-password">Confirm new password</label>
                  <input
                    id="confirm-password"
                    name="confirmPassword"
                    type="password"
                    value={security.confirmPassword}
                    onChange={handleSecurityChange}
                    minLength={8}
                    required
                  />
                </div>
              </div>

              <div className={styles.buttonRow}>
                <button type="submit" className={styles.saveButton}>
                  <Lock size={17} />
                  Update Password
                </button>
              </div>
            </form>
          )}

        </main>
      </div>
    </div>
  );
}

export default AdminSettings;
