import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Search,
  PlusCircle,
  Eye,
  FileSpreadsheet,
  Receipt,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  RefreshCw
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getAllRequests } from "../utils/api";
import StatusBadge from "../components/StatusBadge";
import RequestModal from "../components/RequestModal";
import styles from "./EmployeeRequests.module.css";

export function EmployeeRequests() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [requests, setRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [toastMessage, setToastMessage] = useState(location.state?.message || "");

  const loadRequests = async () => {
    const data = await getAllRequests();
    setRequests(data);
  };

  useEffect(() => {
    loadRequests();
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(""), 5000);
      return () => clearTimeout(timer);
    }
    // Intentionally use the current route/user snapshot for this effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const categories = ["All", "Software", "Travel", "Food", "Office Supplies", "Training", "Other"];

  const filteredRequests = requests.filter((req) => {
    const q = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !q ||
      String(req.id).toLowerCase().includes(q) ||
      req.expense.toLowerCase().includes(q) ||
      (req.description && req.description.toLowerCase().includes(q));

    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Reimbursed"
        ? req.payment === "REIMBURSED" || req.payment === "Reimbursed"
        : req.status === statusFilter.toUpperCase() || req.status === statusFilter);

    const matchesCategory =
      categoryFilter === "All" || req.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div className={styles.container}>
      {/* Top Banner Toast */}
      {toastMessage && (
        <div className={styles.toastBanner}>
          <CheckCircle2 size={18} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1>My Reimbursement Requests</h1>
          <p>Track your submitted expense claims, approval updates, and payment disbursals.</p>
        </div>
        <button
          className={styles.newClaimBtn}
          onClick={() => navigate("/employee/new-request")}
        >
          <PlusCircle size={17} /> New Claim
        </button>
      </div>

      {/* Status Filter Tabs */}
      <div className={styles.statusTabs}>
        {["All", "Pending", "Approved", "Rejected", "Reimbursed"].map((tab) => {
          const count =
            tab === "All"
              ? requests.length
              : tab === "Reimbursed"
              ? requests.filter((r) => r.payment === "Reimbursed").length
              : requests.filter((r) => r.status === tab).length;

          return (
            <button
              key={tab}
              className={`${styles.tabBtn} ${statusFilter === tab ? styles.activeTab : ""}`}
              onClick={() => setStatusFilter(tab)}
            >
              <span>{tab}</span>
              <span className={styles.tabCount}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Search & Secondary Filter Bar */}
      <div className={styles.controlsBar}>
        <div className={styles.searchBox}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search claims by ID or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className={styles.selectWrapper}>
          <label>Category:</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Requests Table Card */}
      <div className={styles.tableCard}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Claim ID</th>
                <th>Expense & Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Expense Date</th>
                <th>Attached Proofs</th>
                <th>Approval Status</th>
                <th>Payment</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.length > 0 ? (
                filteredRequests.map((req) => (
                  <tr key={req.id}>
                    <td>
                      <span className={styles.idBadge}>{req.id}</span>
                    </td>
                    <td>
                      <div className={styles.expenseCell}>
                        <strong>{req.expense}</strong>
                        {req.description && (
                          <p>{req.description.length > 50 ? `${req.description.slice(0, 50)}...` : req.description}</p>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={styles.categoryBadge}>{req.category}</span>
                    </td>
                    <td>
                      <strong className={styles.amountText}>
                        ₹{Number(req.amount).toLocaleString()}
                      </strong>
                    </td>
                    <td>
                      <span className={styles.dateText}>{req.date}</span>
                    </td>
                    <td>
                      <div className={styles.proofsCell}>
                        {req.paytmScreenshot && (
                          <span className={styles.paytmProofTag}>
                            <Smartphone size={12} /> Paytm
                          </span>
                        )}
                        {req.billImage && (
                          <span className={styles.billProofTag}>
                            <Receipt size={12} /> Bill
                          </span>
                        )}
                        {!req.paytmScreenshot && !req.billImage && (
                          <span className={styles.noProofTag}>-</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <StatusBadge status={req.status} />
                    </td>
                    <td>
                      <span
                        className={`${styles.paymentStatusPill} ${
                          req.payment === "Reimbursed" ? styles.paidPill : styles.unpaidPill
                        }`}
                      >
                        {req.payment === "Reimbursed" ? "Reimbursed" : "Not Paid"}
                      </span>
                    </td>
                    <td>
                      <button
                        className={styles.viewBtn}
                        onClick={() => setSelectedRequest(req)}
                      >
                        <Eye size={14} /> Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className={styles.emptyTableCell}>
                    <div className={styles.emptyContent}>
                      <FileSpreadsheet size={36} color="#94a3b8" />
                      <p>No reimbursement claims found matching the criteria.</p>
                      <button
                        className={styles.resetBtn}
                        onClick={() => {
                          setSearchTerm("");
                          setStatusFilter("All");
                          setCategoryFilter("All");
                        }}
                      >
                        Clear Filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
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

export default EmployeeRequests;
