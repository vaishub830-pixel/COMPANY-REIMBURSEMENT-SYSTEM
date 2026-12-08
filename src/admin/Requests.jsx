import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Requests.module.css";
import { getRequests } from "../utils/api";

function Requests() {
  const navigate = useNavigate();

  const [requests, setRequests] =
    useState([]);

  const [filter, setFilter] =
    useState("All");

  useEffect(() => {
    setRequests(getRequests());
  }, []);

  const filteredRequests =
    filter === "All"
      ? requests
      : requests.filter(
          (request) =>
            request.status === filter
        );

  return (
    <div className={styles.page}>

      <div className={styles.header}>

        <div>
          <button
            className={styles.back}
            onClick={() =>
              navigate("/admin")
            }
          >
            ← Dashboard
          </button>

          <h1>Reimbursement Requests</h1>

          <p>
            Review and manage employee requests.
          </p>
        </div>

        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value)
          }
        >
          <option value="All">
            All Requests
          </option>

          <option value="Pending">
            Pending
          </option>

          <option value="Approved">
            Approved
          </option>

          <option value="Rejected">
            Rejected
          </option>
        </select>

      </div>

      <div className={styles.stats}>

        <div>
          <span>Total</span>
          <strong>
            {requests.length}
          </strong>
        </div>

        <div>
          <span>Pending</span>
          <strong>
            {
              requests.filter(
                (r) =>
                  r.status === "Pending"
              ).length
            }
          </strong>
        </div>

        <div>
          <span>Approved</span>
          <strong>
            {
              requests.filter(
                (r) =>
                  r.status === "Approved"
              ).length
            }
          </strong>
        </div>

        <div>
          <span>Rejected</span>
          <strong>
            {
              requests.filter(
                (r) =>
                  r.status === "Rejected"
              ).length
            }
          </strong>
        </div>

      </div>

      <div className={styles.tableCard}>

        <table>

          <thead>
            <tr>
              <th>Request ID</th>
              <th>Employee</th>
              <th>Expense</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredRequests.map(
              (request) => (

                <tr key={request.id}>

                  <td>
                    <strong>
                      {request.id}
                    </strong>
                  </td>

                  <td>
                    {request.employeeName}
                  </td>

                  <td>
                    {request.expense}
                  </td>

                  <td>
                    {request.category}
                  </td>

                  <td>
                    ₹
                    {request.amount.toLocaleString()}
                  </td>

                  <td>
                    {request.date}
                  </td>

                  <td>
                    <span
                      className={
                        request.status ===
                        "Approved"
                          ? styles.approved
                          : request.status ===
                            "Pending"
                          ? styles.pending
                          : styles.rejected
                      }
                    >
                      {request.status}
                    </span>
                  </td>

                  <td>

                    <button
                      className={styles.view}
                      onClick={() =>
                        navigate(
                          `/admin/requests/${request.id}`
                        )
                      }
                    >
                      View
                    </button>

                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Requests;