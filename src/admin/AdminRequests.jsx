import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  Filter,
  Eye,
  CheckCircle2,
  XCircle,
  Banknote,
  Smartphone,
  Receipt,
  FileSpreadsheet,
  RefreshCw,
  SlidersHorizontal
} from "lucide-react";
import {
  getAllRequests,
  getUsers,
  updateRequestStatus,
  updatePaymentStatus
} from "../utils/api";
import StatusBadge from "../components/StatusBadge";
import RequestModal from "../components/RequestModal";
import styles from "./AdminRequests.module.css";

export function AdminRequests() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = searchParams.get("filter") || "All";

  const [requests, setRequests] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState(initialFilter);
  const [employeeFilter, setEmployeeFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const loadRequests = async () => {
    const all = await getAllRequests();
    setRequests(all);
    const users = await getUsers();
    setEmployees(users);
  };

  useEffect(() => {
    loadRequests();
  }, []);

  useEffect(() => {
    const urlFilter = searchParams.get("filter");
    if (urlFilter) {
      setStatusFilter(urlFilter);
    }
  }, [searchParams]);

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status);
    if (status === "All") {
      searchParams.delete("filter");
      setSearchParams(searchParams);
    } else {
      setSearchParams({ filter: status });
    }
  };

  const handleApprove = async (id, remarks) => {
    await updateRequestStatus(id, "Approved", remarks);
    await loadRequests();
    setSelectedRequest(null);
  };

  const handleReject = async (id, rejectionReason, remarks) => {
    await updateRequestStatus(id, "Rejected", remarks, rejectionReason);
    await loadRequests();
    setSelectedRequest(null);
  };

  const handleMarkReimbursed = async (id) => {
    await updatePaymentStatus(id, "Reimbursed");
    await loadRequests();
    setSelectedRequest(null);
  };

  // Filter Logic
  const filteredRequests = requests.filter((req) => {
    const query = searchTerm.toLowerCase().trim();
    const empName = req.employee?.name || req.employeeName || "";
    const empEmail = req.employee?.email || req.employeeEmail || "";
    const reqId = String(req.id);

    const matchesSearch =
      !query ||
      reqId.toLowerCase().includes(query) ||
      req.expense.toLowerCase().includes(query) ||
      empName.toLowerCase().includes(query) ||
      empEmail.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Reimbursed"
        ? req.payment === "REIMBURSED" || req.payment === "Reimbursed"
        : req.status === statusFilter.toUpperCase() || req.status === statusFilter);

    const matchesEmployee =
      employeeFilter === "All" ||
      empEmail.toLowerCase() === employeeFilter.toLowerCase();

    const matchesCategory =
      categoryFilter === "All" || req.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesEmployee && matchesCategory;
  });

  const categories = ["All", "Software", "Travel", "Food", "Office Supplies", "Training", "Other"];

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1>Reimbursement Request Management</h1>
          <p>Review, verify payment proofs, approve, and disburse employee expense claims.</p>
        </div>
        <button className={styles.refreshBtn} onClick={loadRequests} title="Refresh requests">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {/* Filter Tabs */}
      <div className={styles.statusTabs}>
        {["All", "Pending", "Approved", "Rejected", "Reimbursed"].map((tab) => {
          const count =
            tab === "All"
              ? requests.length
              : tab === "Reimbursed"
              ? requests.filter((r) => r.payment === "REIMBURSED" || r.payment === "Reimbursed").length
              : requests.filter((r) => r.status === tab.toUpperCase() || r.status === tab).length;

          return (
            <button
              key={tab}
              className={`${styles.tabBtn} ${statusFilter === tab ? styles.activeTab : ""}`}
              onClick={() => handleStatusFilterChange(tab)}
            >
              <span>{tab}</span>
              <span className={styles.tabCount}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Search and Secondary Filter Controls */}
      <div className={styles.controlsBar}>
        {/* Search Input */}
        <div className={styles.searchBox}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search by ID, Employee, or Expense name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filters Group */}
        <div className={styles.filtersGroup}>
          {/* Employee Dropdown */}
          <div className={styles.selectWrapper}>
            <label>Employee:</label>
            <select
              value={employeeFilter}
              onChange={(e) => setEmployeeFilter(e.target.value)}
            >
              <option value="All">All Employees ({employees.length})</option>
              {employees.map((emp) => (
                <option key={emp.email} value={emp.email}>
                  {emp.name} ({emp.employeeId})
                </option>
              ))}
            </select>
          </div>

          {/* Category Dropdown */}
          <div className={styles.selectWrapper}>
            <label>Category:</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Requests Data Table */}
      <div className={styles.tableCard}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Employee Details</th>
                <th>Expense & Purpose</th>
                <th>Category</th>
                <th>Claim Amount</th>
                <th>Expense Date</th>
                <th>Proofs Uploaded</th>
                <th>Status</th>
                <th>Actions</th>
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
                      <div className={styles.empCell}>
                        <strong>{req.employee?.name || req.employeeName}</strong>
                        <span>{req.employee?.email || req.employeeEmail}</span>
                        <small>{req.employee?.employeeId || req.employeeId}</small>
                      </div>
                    </td>
                    <td>
                      <div className={styles.expenseCell}>
                        <strong>{req.expense}</strong>
                        {req.description && (
                          <p>{req.description.length > 45 ? `${req.description.slice(0, 45)}...` : req.description}</p>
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
                        {req.paytmScreenshot ? (
                          <span className={styles.paytmProofTag} title="Paytm Payment Proof Uploaded">
                            <Smartphone size={13} /> Paytm
                          </span>
                        ) : null}
                        {req.billImage ? (
                          <span className={styles.billProofTag} title="Bill / Invoice Uploaded">
                            <Receipt size={13} /> Bill
                          </span>
                        ) : null}
                        {!req.paytmScreenshot && !req.billImage && (
                          <span className={styles.noneProofTag}>No Proof</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <StatusBadge status={req.status} payment={req.payment} />
                    </td>
                    <td>
                      <button
                        className={styles.reviewBtn}
                        onClick={() => setSelectedRequest(req)}
                      >
                        <Eye size={15} /> Review
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className={styles.noDataCell}>
                    <div className={styles.noDataContent}>
                      <FileSpreadsheet size={32} />
                      <p>No reimbursement requests match your active filters.</p>
                      <button
                        className={styles.resetFiltersBtn}
                        onClick={() => {
                          setSearchTerm("");
                          setStatusFilter("All");
                          setEmployeeFilter("All");
                          setCategoryFilter("All");
                        }}
                      >
                        Reset All Filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for Details & Actions */}
      {selectedRequest && (
        <RequestModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          isAdmin={true}
          onApprove={handleApprove}
          onReject={handleReject}
          onMarkReimbursed={handleMarkReimbursed}
        />
      )}
    </div>
  );
}

export default AdminRequests;
