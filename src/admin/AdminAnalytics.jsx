import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  BarChart3,
  PieChart,
  DollarSign,
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowUpRight
} from "lucide-react";
import { getAllRequests, getUsers } from "../utils/api";
import styles from "./AdminAnalytics.module.css";

export function AdminAnalytics() {
  const [requests, setRequests] = useState([]);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    setRequests(getAllRequests());
    setEmployees(getUsers().filter((u) => u.role === "EMPLOYEE"));
  }, []);

  const totalClaimed = requests.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
  const totalReimbursed = requests
    .filter((r) => r.payment === "Reimbursed")
    .reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
  const approvedCount = requests.filter((r) => r.status === "Approved").length;
  const approvalRate = requests.length > 0 ? Math.round((approvedCount / requests.length) * 100) : 0;
  const avgClaimSize = requests.length > 0 ? Math.round(totalClaimed / requests.length) : 0;

  // Category breakdown calculation
  const categories = ["Software", "Travel", "Food", "Office Supplies", "Training", "Other"];
  const categoryStats = categories.map((cat) => {
    const catReqs = requests.filter((r) => r.category === cat);
    const amount = catReqs.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
    const percentage = totalClaimed > 0 ? Math.round((amount / totalClaimed) * 100) : 0;
    return { category: cat, count: catReqs.length, amount, percentage };
  }).sort((a, b) => b.amount - a.amount);

  // Employee-wise spending
  const employeeSpending = employees.map((emp) => {
    const empReqs = requests.filter((r) => r.employeeEmail.toLowerCase() === emp.email.toLowerCase());
    const empTotal = empReqs.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
    const empReimbursed = empReqs
      .filter((r) => r.payment === "Reimbursed")
      .reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
    return {
      name: emp.name,
      email: emp.email,
      dept: emp.department,
      claimsCount: empReqs.length,
      totalClaimed: empTotal,
      totalReimbursed: empReimbursed,
      percentage: totalClaimed > 0 ? Math.round((empTotal / totalClaimed) * 100) : 0
    };
  }).sort((a, b) => b.totalClaimed - a.totalClaimed);

  // Mock Monthly trends
  const monthlyTrends = [
    { month: "May 2026", amount: 18500, claims: 8, height: 45 },
    { month: "Jun 2026", amount: 24200, claims: 12, height: 60 },
    { month: "Jul 2026", amount: 31000, claims: 15, height: 78 },
    { month: "Aug 2026 (Current)", amount: totalClaimed || 36500, claims: requests.length || 18, height: 92 },
  ];

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1>Corporate Reimbursement Analytics</h1>
          <p>Financial spending intelligence, category distributions, and employee claim trends.</p>
        </div>
      </div>

      {/* Top Highlight Cards */}
      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Total Claim Volume</span>
          <div className={styles.kpiValue}>₹{totalClaimed.toLocaleString()}</div>
          <span className={styles.kpiSub}>Across {requests.length} submitted claims</span>
        </div>

        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Total Disbursed (Reimbursed)</span>
          <div className={`${styles.kpiValue} ${styles.greenValue}`}>
            ₹{totalReimbursed.toLocaleString()}
          </div>
          <span className={styles.kpiSub}>Paid out to employee accounts</span>
        </div>

        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Approval Rate</span>
          <div className={styles.kpiValue}>{approvalRate}%</div>
          <span className={styles.kpiSub}>{approvedCount} of {requests.length} claims approved</span>
        </div>

        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Average Claim Size</span>
          <div className={styles.kpiValue}>₹{avgClaimSize.toLocaleString()}</div>
          <span className={styles.kpiSub}>Per reimbursement request</span>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className={styles.chartsGrid}>
        {/* Category Breakdown */}
        <div className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <div className={styles.cardHeaderTitle}>
              <PieChart size={18} color="#3b82f6" />
              <h3>Spending by Expense Category</h3>
            </div>
            <span className={styles.badge}>Live Allocation</span>
          </div>

          <div className={styles.categoryList}>
            {categoryStats.map((item) => (
              <div key={item.category} className={styles.categoryItem}>
                <div className={styles.categoryMeta}>
                  <div className={styles.categoryNameRow}>
                    <strong>{item.category}</strong>
                    <span className={styles.catCount}>({item.count} claims)</span>
                  </div>
                  <strong className={styles.catAmount}>
                    ₹{item.amount.toLocaleString()} ({item.percentage}%)
                  </strong>
                </div>
                <div className={styles.progressTrack}>
                  <div
                    className={styles.progressBar}
                    style={{ width: `${Math.max(item.percentage, item.amount > 0 ? 5 : 0)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Trend Chart */}
        <div className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <div className={styles.cardHeaderTitle}>
              <TrendingUp size={18} color="#10b981" />
              <h3>Monthly Reimbursement Trends</h3>
            </div>
            <span className={styles.badge}>Last 4 Months</span>
          </div>

          <div className={styles.barChartContainer}>
            {monthlyTrends.map((trend) => (
              <div key={trend.month} className={styles.chartColumn}>
                <div className={styles.barWrapper}>
                  <span className={styles.barTooltip}>₹{trend.amount.toLocaleString()}</span>
                  <div
                    className={styles.barFill}
                    style={{ height: `${trend.height}%` }}
                  />
                </div>
                <strong className={styles.columnLabel}>{trend.month}</strong>
                <span className={styles.columnSub}>{trend.claims} claims</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Employee Spending Breakdown Table */}
      <div className={styles.chartCard}>
        <div className={styles.cardHeader}>
          <div className={styles.cardHeaderTitle}>
            <Users size={18} color="#6366f1" />
            <h3>Employee-wise Reimbursement Summary</h3>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Claims Submitted</th>
                <th>Total Claim Amount</th>
                <th>Total Reimbursed</th>
                <th>Spending Share</th>
              </tr>
            </thead>
            <tbody>
              {employeeSpending.map((emp) => (
                <tr key={emp.email}>
                  <td>
                    <strong>{emp.name}</strong>
                    <div className={styles.emailSmall}>{emp.email}</div>
                  </td>
                  <td>
                    <span className={styles.deptTag}>{emp.dept}</span>
                  </td>
                  <td>
                    <strong>{emp.claimsCount}</strong>
                  </td>
                  <td>
                    <strong className={styles.boldAmount}>₹{emp.totalClaimed.toLocaleString()}</strong>
                  </td>
                  <td>
                    <strong style={{ color: "#16a34a" }}>₹{emp.totalReimbursed.toLocaleString()}</strong>
                  </td>
                  <td>
                    <div className={styles.shareCell}>
                      <span>{emp.percentage}%</span>
                      <div className={styles.shareTrack}>
                        <div
                          className={styles.shareBar}
                          style={{ width: `${emp.percentage}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminAnalytics;
