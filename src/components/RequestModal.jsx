import React, { useState } from "react";
import {
  X,
  CheckCircle2,
  XCircle,
  Clock,
  Check,
  Download,
  ExternalLink,
  Receipt,
  Smartphone,
  AlertCircle,
  DollarSign
} from "lucide-react";
import StatusBadge from "./StatusBadge";
import styles from "./RequestModal.module.css";

export function RequestModal({
  request,
  onClose,
  isAdmin = false,
  onApprove,
  onReject,
  onMarkReimbursed
}) {
  const [rejecting, setRejecting] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [remarks] = useState(request?.remarks || "");
  const [previewImage, setPreviewImage] = useState(null);

  if (!request) return null;

  const handleRejectSubmit = (e) => {
    e.preventDefault();
    if (!rejectionReason.trim()) {
      alert("Please provide a reason for rejecting this reimbursement request.");
      return;
    }
    if (onReject) {
      onReject(request.id, rejectionReason, remarks);
    }
    setRejecting(false);
  };

  const handleApprove = () => {
    if (onApprove) {
      onApprove(request.id, remarks);
    }
  };

  const handleReimburse = () => {
    if (onMarkReimbursed) {
      onMarkReimbursed(request.id);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <div className={styles.iconCircle}>
              <Receipt size={22} />
            </div>
            <div>
              <div className={styles.idRow}>
                <h2>{request.expense}</h2>
                <span className={styles.reqId}>{request.id}</span>
              </div>
              <p className={styles.submittedBy}>
                Submitted by <strong>{request.employeeName}</strong> on {request.date}
              </p>
            </div>
          </div>

          <div className={styles.headerActions}>
            <StatusBadge status={request.status} payment={request.payment} />
            <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className={styles.body}>
          {/* Key Metric Strip */}
          <div className={styles.metricStrip}>
            <div className={styles.metricItem}>
              <span className={styles.metricLabel}>Amount</span>
              <strong className={styles.amountValue}>₹{Number(request.amount).toLocaleString()}</strong>
            </div>
            <div className={styles.metricItem}>
              <span className={styles.metricLabel}>Category</span>
              <strong className={styles.metricValue}>{request.category}</strong>
            </div>
            <div className={styles.metricItem}>
              <span className={styles.metricLabel}>Expense Date</span>
              <strong className={styles.metricValue}>{request.date}</strong>
            </div>
            <div className={styles.metricItem}>
              <span className={styles.metricLabel}>Payment Status</span>
              <strong className={request.payment === "Reimbursed" ? styles.paidText : styles.unpaidText}>
                {request.payment === "Reimbursed" ? "Reimbursed" : "Not Paid"}
              </strong>
            </div>
          </div>

          {/* Description */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Purpose / Description</h4>
            <div className={styles.descriptionBox}>
              <p>{request.description || "No description provided."}</p>
            </div>
          </div>

          {/* Rejection Alert if rejected */}
          {request.status === "Rejected" && request.rejectionReason && (
            <div className={styles.rejectionAlert}>
              <AlertCircle size={18} className={styles.alertIcon} />
              <div>
                <strong>Rejection Reason:</strong>
                <p>{request.rejectionReason}</p>
              </div>
            </div>
          )}

          {/* Uploaded Documents / Payment Proofs Grid */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Uploaded Proofs & Documents</h4>
            <div className={styles.proofGrid}>
              {/* 1. Paytm Payment Screenshot */}
              <div className={styles.proofCard}>
                <div className={styles.proofCardHeader}>
                  <div className={styles.proofLabel}>
                    <Smartphone size={16} color="#00BAF2" />
                    <span>Paytm Payment Screenshot</span>
                  </div>
                  {request.paytmScreenshot && (
                    <button
                      type="button"
                      className={styles.viewProofBtn}
                      onClick={() => setPreviewImage({ title: "Paytm Payment Proof", src: request.paytmScreenshot })}
                    >
                      <ExternalLink size={13} /> View Full
                    </button>
                  )}
                </div>

                <div className={styles.previewContainer}>
                  {request.paytmScreenshot ? (
                    <img
                      src={request.paytmScreenshot}
                      alt="Paytm screenshot"
                      className={styles.proofThumbnail}
                      onClick={() => setPreviewImage({ title: "Paytm Payment Proof", src: request.paytmScreenshot })}
                    />
                  ) : (
                    <div className={styles.noProof}>
                      <Smartphone size={24} />
                      <span>No Paytm screenshot uploaded</span>
                    </div>
                  )}
                </div>
              </div>

              {/* 2. Bill / Tax Invoice Receipt */}
              <div className={styles.proofCard}>
                <div className={styles.proofCardHeader}>
                  <div className={styles.proofLabel}>
                    <Receipt size={16} color="#6366f1" />
                    <span>Bill / Product Invoice</span>
                  </div>
                  {request.billImage && (
                    <button
                      type="button"
                      className={styles.viewProofBtn}
                      onClick={() => setPreviewImage({ title: "Bill / Tax Invoice", src: request.billImage })}
                    >
                      <ExternalLink size={13} /> View Full
                    </button>
                  )}
                </div>

                <div className={styles.previewContainer}>
                  {request.billImage ? (
                    <img
                      src={request.billImage}
                      alt="Bill receipt"
                      className={styles.proofThumbnail}
                      onClick={() => setPreviewImage({ title: "Bill / Tax Invoice", src: request.billImage })}
                    />
                  ) : (
                    <div className={styles.noProof}>
                      <Receipt size={24} />
                      <span>No product bill uploaded</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Request Lifecycle Timeline</h4>
            <div className={styles.timeline}>
              {/* Step 1 */}
              <div className={`${styles.timelineStep} ${styles.completed}`}>
                <div className={styles.stepDot}>
                  <Check size={14} />
                </div>
                <div className={styles.stepContent}>
                  <strong>Claim Submitted</strong>
                  <p>Expense logged by {request.employeeName} for ₹{Number(request.amount).toLocaleString()}</p>
                </div>
              </div>

              {/* Step 2 */}
              <div
                className={`${styles.timelineStep} ${
                  request.status === "Approved"
                    ? styles.completed
                    : request.status === "Rejected"
                    ? styles.failed
                    : styles.current
                }`}
              >
                <div className={styles.stepDot}>
                  {request.status === "Approved" ? (
                    <Check size={14} />
                  ) : request.status === "Rejected" ? (
                    <X size={14} />
                  ) : (
                    <Clock size={14} />
                  )}
                </div>
                <div className={styles.stepContent}>
                  <strong>
                    {request.status === "Approved"
                      ? "HR / Admin Approved"
                      : request.status === "Rejected"
                      ? "Request Rejected"
                      : "Pending Review"}
                  </strong>
                  <p>
                    {request.status === "Approved"
                      ? "The reimbursement claim has been authorized by finance team."
                      : request.status === "Rejected"
                      ? "The claim could not be approved based on company policies."
                      : "Under evaluation by company finance administrator."}
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div
                className={`${styles.timelineStep} ${
                  request.payment === "Reimbursed" ? styles.completed : styles.pending
                }`}
              >
                <div className={styles.stepDot}>
                  {request.payment === "Reimbursed" ? <Check size={14} /> : <DollarSign size={14} />}
                </div>
                <div className={styles.stepContent}>
                  <strong>
                    {request.payment === "Reimbursed" ? "Payment Disbursed" : "Reimbursement Payout"}
                  </strong>
                  <p>
                    {request.payment === "Reimbursed"
                      ? "Funds successfully credited to employee UPI / Bank account."
                      : "Awaiting final batch payout."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Admin Control Actions Section */}
          {isAdmin && (
            <div className={styles.adminActionArea}>
              <h4 className={styles.sectionTitle}>Admin Actions & Remarks</h4>

              {rejecting ? (
                <form onSubmit={handleRejectSubmit} className={styles.rejectForm}>
                  <label htmlFor="rejectionInput">
                    <strong>Specify Reason for Rejection *</strong>
                  </label>
                  <textarea
                    id="rejectionInput"
                    rows="3"
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="e.g., GST invoice missing, or expense exceeds eligible allowance..."
                    required
                  />
                  <div className={styles.formBtnGroup}>
                    <button
                      type="button"
                      className={styles.cancelBtn}
                      onClick={() => setRejecting(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className={styles.dangerBtn}>
                      Confirm Rejection
                    </button>
                  </div>
                </form>
              ) : (
                <div className={styles.adminButtons}>
                  {request.status === "Pending" && (
                    <>
                      <button
                        type="button"
                        className={styles.approveBtn}
                        onClick={handleApprove}
                      >
                        <CheckCircle2 size={17} /> Approve Request
                      </button>
                      <button
                        type="button"
                        className={styles.rejectBtn}
                        onClick={() => setRejecting(true)}
                      >
                        <XCircle size={17} /> Reject Request...
                      </button>
                    </>
                  )}

                  {request.status === "Approved" && request.payment !== "Reimbursed" && (
                    <button
                      type="button"
                      className={styles.reimburseBtn}
                      onClick={handleReimburse}
                    >
                      <DollarSign size={17} /> Mark as Reimbursed (Disburse ₹{Number(request.amount).toLocaleString()})
                    </button>
                  )}

                  {request.payment === "Reimbursed" && (
                    <div className={styles.settledNotice}>
                      <CheckCircle2 size={18} color="#15803d" />
                      <span>This claim has been fully approved and reimbursed.</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <button type="button" className={styles.closeModalBtn} onClick={onClose}>
            Close
          </button>
        </div>
      </div>

      {/* Full Image Zoom Preview Lightbox */}
      {previewImage && (
        <div className={styles.zoomOverlay} onClick={() => setPreviewImage(null)}>
          <div className={styles.zoomModal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.zoomHeader}>
              <h3>{previewImage.title}</h3>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setPreviewImage(null)}
              >
                <X size={20} />
              </button>
            </div>
            <div className={styles.zoomBody}>
              <img src={previewImage.src} alt={previewImage.title} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RequestModal;
