
import React, { useState } from "react";
import {
  Building,
  Phone,
  Smartphone,
  Save,
  CheckCircle2
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import styles from "./EmployeeProfile.module.css";

function EmployeeProfile() {
  const { user, updateProfile } = useAuth();

  const [phone, setPhone] = useState(user?.phone || "");
  const [upiId, setUpiId] = useState(user?.upiId || "");
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSavedSuccess(false);

    try {
      const updated = await updateProfile({ phone, upiId });

      if (updated) {
        setSavedSuccess(true);
      } else {
        setError("Unable to update profile. Please try again.");
      }
    } catch {
      setError("Unable to update profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Employee Profile</h1>
          <p>
            CRMS - Company Reimbursement Management System.
            Manage your employment and reimbursement details.
          </p>
        </div>
      </div>

      {savedSuccess && (
        <div className={styles.successBanner}>
          <CheckCircle2 size={18} />
          <span>
            Profile details and payout UPI ID updated successfully!
          </span>
        </div>
      )}

      {error && (
        <div className={styles.successBanner}>
          <span>{error}</span>
        </div>
      )}

      <div className={styles.profileHeaderCard}>
        <div className={styles.avatarLarge}>
          {user?.avatar || (user?.name ? user.name[0].toUpperCase() : "E")}
        </div>

        <div className={styles.profileSummary}>
          <div className={styles.nameBadgeRow}>
            <h2>{user?.name || "Employee"}</h2>
            <span className={styles.roleBadge}>
              Corporate Employee
            </span>
          </div>

          <p className={styles.designationText}>
            {user?.designation || "Employee"} •{" "}
            {user?.department || "Technology"}
          </p>

          <div className={styles.headerMetaTags}>
            <span className={styles.metaTag}>
              ID: {user?.employeeId || "Not assigned"}
            </span>

            <span className={styles.metaTag}>
              Joined: {user?.joiningDate || "Not available"}
            </span>

            <span className={styles.metaTag}>
              Manager: {user?.manager || "Not assigned"}
            </span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <Building size={18} color="#10b981" />
            <h3>Employment Details</h3>
          </div>

          <div className={styles.infoList}>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>
                Official Work Email
              </span>
              <strong className={styles.infoValue}>
                {user?.email || "employee@crms.com"}
              </strong>
            </div>

            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>
                Employee ID
              </span>
              <strong className={styles.infoValue}>
                {user?.employeeId || "Not assigned"}
              </strong>
            </div>

            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>
                Department
              </span>
              <strong className={styles.infoValue}>
                {user?.department || "Engineering"}
              </strong>
            </div>

            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>
                Reporting Manager
              </span>
              <strong className={styles.infoValue}>
                {user?.manager || "Not assigned"}
              </strong>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <Smartphone size={18} color="#3b82f6" />
            <h3>Payout & Contact Preferences</h3>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="upiInput">
              Paytm / Primary UPI ID for Reimbursements
            </label>

            <div className={styles.inputWrap}>
              <Smartphone
                size={18}
                className={styles.inputIcon}
              />

              <input
                id="upiInput"
                type="text"
                placeholder="e.g. username@paytm or mobilenumber@upi"
                value={upiId}
                onChange={(event) => setUpiId(event.target.value)}
                required
              />
            </div>

            <small className={styles.helperText}>
              Your approved reimbursement payout details.
            </small>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="phoneInput">
              Contact Phone Number
            </label>

            <div className={styles.inputWrap}>
              <Phone
                size={18}
                className={styles.inputIcon}
              />

              <input
                id="phoneInput"
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className={styles.saveBtn}
            disabled={saving}
          >
            <Save size={16} />
            {saving ? "Saving..." : "Update Preferences"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EmployeeProfile;
