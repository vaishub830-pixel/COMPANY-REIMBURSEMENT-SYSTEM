import React from "react";
import styles from "./StatusBadge.module.css";

export function StatusBadge({ status, payment }) {
  const normStatus = (status || "").toLowerCase();
  const isReimbursed = payment === "Reimbursed";

  if (isReimbursed) {
    return (
      <span className={`${styles.badge} ${styles.reimbursed}`}>
        <span className={styles.dot}></span> Reimbursed
      </span>
    );
  }

  return (
    <span className={`${styles.badge} ${styles[normStatus] || styles.pending}`}>
      <span className={styles.dot}></span> {status || "Pending"}
    </span>
  );
}

export default StatusBadge;
