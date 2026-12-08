import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./RequestDetails.module.css";
import {
  getRequestById,
  updateRequest
} from "../utils/api";

function RequestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] =
    useState(null);

  const [rejectReason, setRejectReason] =
    useState("");

  useEffect(() => {
    const data = getRequestById(id);

    setRequest(data);
  }, [id]);

  if (!request) {
    return (
      <div className={styles.notFound}>
        <h2>Request not found</h2>

        <button
          onClick={() =>
            navigate("/admin/requests")
          }
        >
          Back to Requests
        </button>
      </div>
    );
  }

  const approveRequest = () => {
    const updated = updateRequest(
      request.id,
      {
        status: "Approved",
        payment: "Not Paid",
        rejectionReason: ""
      }
    );

    setRequest(
      updated.find(
        (item) => item.id === request.id
      )
    );

    alert("Request approved successfully.");
  };

  const rejectRequest = () => {
    if (!rejectReason.trim()) {
      alert(
        "Please enter a rejection reason."
      );

      return;
    }

    const updated = updateRequest(
      request.id,
      {
        status: "Rejected",
        payment: "Not Paid",
        rejectionReason: rejectReason
      }
    );

    setRequest(
      updated.find(
        (item) => item.id === request.id
      )
    );

    alert("Request rejected.");
  };

  const markAsReimbursed = () => {
    const updated = updateRequest(
      request.id,
      {
        status: "Approved",
        payment: "Reimbursed"
      }
    );

    setRequest(
      updated.find(
        (item) => item.id === request.id
      )
    );

    alert(
      "Payment marked as reimbursed."
    );
  };

  return (
    <div className={styles.page}>

      <div className={styles.header}>

        <div>
          <button
            className={styles.back}
            onClick={() =>
              navigate("/admin/requests")
            }
          >
            ← Back to Requests
          </button>

          <h1>Request Details</h1>

          <p>
            Review employee reimbursement request.
          </p>
        </div>

        <span
          className={`${styles.status} ${
            styles[
              request.status.toLowerCase()
            ]
          }`}
        >
          {request.status}
        </span>

      </div>

      <div className={styles.grid}>

        {/* Employee Details */}

        <div className={styles.card}>

          <h2>Employee Information</h2>

          <div className={styles.info}>
            <span>Employee Name</span>
            <strong>
              {request.employeeName}
            </strong>
          </div>

          <div className={styles.info}>
            <span>Employee ID</span>
            <strong>
              {request.employeeId}
            </strong>
          </div>

          <div className={styles.info}>
            <span>Email</span>
            <strong>
              {request.employeeEmail}
            </strong>
          </div>

        </div>

        {/* Expense Details */}

        <div className={styles.card}>

          <h2>Expense Details</h2>

          <div className={styles.info}>
            <span>Request ID</span>
            <strong>{request.id}</strong>
          </div>

          <div className={styles.info}>
            <span>Expense</span>
            <strong>
              {request.expense}
            </strong>
          </div>

          <div className={styles.info}>
            <span>Category</span>
            <strong>
              {request.category}
            </strong>
          </div>

          <div className={styles.info}>
            <span>Amount</span>
            <strong>
              ₹{request.amount.toLocaleString()}
            </strong>
          </div>

          <div className={styles.info}>
            <span>Date</span>
            <strong>{request.date}</strong>
          </div>

        </div>

      </div>

      {/* Purpose */}

      <div className={styles.card}>

        <h2>Purpose / Description</h2>

        <p className={styles.description}>
          {request.description ||
            "No description provided."}
        </p>

      </div>

      {/* Bill */}

      <div className={styles.card}>

        <h2>Payment Proof</h2>

        {request.billData ? (
          request.billData.startsWith(
            "data:image"
          ) ? (
            <img
              src={request.billData}
              alt="Payment proof"
              className={styles.billImage}
            />
          ) : (
            <a
              href={request.billData}
              target="_blank"
              rel="noreferrer"
            >
              View uploaded bill
            </a>
          )
        ) : (
          <div className={styles.noBill}>
            No payment proof uploaded.
          </div>
        )}

      </div>

      {/* Rejection Reason */}

      {request.status === "Rejected" && (
        <div className={styles.rejectionBox}>

          <h3>Rejection Reason</h3>

          <p>
            {request.rejectionReason ||
              "No reason provided."}
          </p>

        </div>
      )}

      {/* Admin Actions */}

      {request.status === "Pending" && (

        <div className={styles.actions}>

          <button
            className={styles.approve}
            onClick={approveRequest}
          >
            ✓ Approve Request
          </button>

          <div className={styles.rejectSection}>

            <textarea
              placeholder="Enter reason for rejection..."
              value={rejectReason}
              onChange={(e) =>
                setRejectReason(
                  e.target.value
                )
              }
            />

            <button
              className={styles.reject}
              onClick={rejectRequest}
            >
              ✕ Reject Request
            </button>

          </div>

        </div>

      )}

      {request.status === "Approved" &&
        request.payment !== "Reimbursed" && (

        <div className={styles.paymentAction}>

          <h3>Payment</h3>

          <p>
            This request has been approved.
          </p>

          <button
            onClick={markAsReimbursed}
            className={styles.reimburse}
          >
            💰 Mark as Reimbursed
          </button>

        </div>
      )}

    </div>
  );
}

export default RequestDetails;