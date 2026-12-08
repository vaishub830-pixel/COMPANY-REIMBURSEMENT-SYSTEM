import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PlusCircle,
  Smartphone,
  Receipt,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  FileText,
  DollarSign,
  Calendar,
  Layers,
  ArrowLeft,
  Sparkles
} from "lucide-react";
import { createRequest } from "../utils/api";
import { SAMPLE_PAYTM_RECEIPT, SAMPLE_BILL_RECEIPT } from "../utils/mockData";
import styles from "./NewRequest.module.css";

export function NewRequest() {
  const navigate = useNavigate();

  const [expense, setExpense] = useState("");
  const [category, setCategory] = useState("Software");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [description, setDescription] = useState("");

  // Uploaded Proofs State
  const [paytmScreenshot, setPaytmScreenshot] = useState(null);
  const [paytmScreenshotName, setPaytmScreenshotName] = useState("");
  const [billImage, setBillImage] = useState(null);
  const [billName, setBillName] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // File to Data URL Helper
  const handleFileUpload = (e, setSrc, setName) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("File size exceeds 5MB limit. Please upload a smaller image.");
      return;
    }

    setName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setSrc(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUsePresetPaytm = () => {
    setPaytmScreenshot(SAMPLE_PAYTM_RECEIPT);
    setPaytmScreenshotName("sample_paytm_payment_receipt.svg");
  };

  const handleUsePresetBill = () => {
    setBillImage(SAMPLE_BILL_RECEIPT);
    setBillName("sample_tax_invoice.svg");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!expense.trim()) {
      setErrorMessage("Please enter an expense name.");
      return;
    }
    if (!amount || Number(amount) <= 0) {
      setErrorMessage("Please enter a valid positive amount in ₹.");
      return;
    }
    if (!date) {
      setErrorMessage("Please select the date the expense occurred.");
      return;
    }
    if (!description.trim()) {
      setErrorMessage("Please describe the business purpose of this expense.");
      return;
    }

    setIsSubmitting(true);

    try {
      await createRequest({
        expense: expense.trim(),
        category,
        amount: Number(amount),
        date,
        description: description.trim(),
        paytmScreenshot,
        paytmScreenshotName,
        billImage,
        billName
      });

      navigate("/employee/requests", {
        state: { message: `Reimbursement claim "${expense}" submitted successfully!` }
      });
    } catch (err) {
      setErrorMessage(err.message || "Failed to submit request. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <button className={styles.backBtn} onClick={() => navigate("/employee")}>
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
          <h1>Submit Reimbursement Claim</h1>
          <p>Fill out the expense details and upload your Paytm UPI receipt & vendor invoice.</p>
        </div>
      </div>

      {errorMessage && (
        <div className={styles.errorBanner}>
          <AlertCircle size={18} />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.formGrid}>
        {/* Left Column: Form Fields */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <FileText size={18} color="#10b981" />
            <h3>Expense Information</h3>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="expenseName">
              Expense / Product Name <span className={styles.req}>*</span>
            </label>
            <input
              id="expenseName"
              type="text"
              placeholder="e.g. ChatGPT Plus Subscription, Client Travel Cab"
              value={expense}
              onChange={(e) => setExpense(e.target.value)}
              required
            />
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="category">
                Expense Category <span className={styles.req}>*</span>
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Software">Software & Tools</option>
                <option value="Travel">Travel & Conveyance</option>
                <option value="Food">Meals & Food</option>
                <option value="Office Supplies">Office Supplies & Hardware</option>
                <option value="Training">Training & Certifications</option>
                <option value="Other">Other Expenses</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="amount">
                Claim Amount (₹) <span className={styles.req}>*</span>
              </label>
              <div className={styles.amountInputWrap}>
                <span className={styles.currSymbol}>₹</span>
                <input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  min="1"
                  step="any"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="date">
              Expense Date <span className={styles.req}>*</span>
            </label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="description">
              Business Purpose / Description <span className={styles.req}>*</span>
            </label>
            <textarea
              id="description"
              rows="4"
              placeholder="Explain how this expense was necessary for your project or work..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Right Column: Proof Uploaders */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <Smartphone size={18} color="#3b82f6" />
            <h3>Upload Payment Proofs</h3>
          </div>

          {/* 1. Paytm UPI Screenshot Upload */}
          <div className={styles.uploadSection}>
            <div className={styles.uploadSectionHeader}>
              <label>
                Paytm / UPI Payment Screenshot <span className={styles.req}>*</span>
              </label>
              <button
                type="button"
                className={styles.presetLink}
                onClick={handleUsePresetPaytm}
              >
                <Sparkles size={12} /> Use Demo Paytm Proof
              </button>
            </div>

            {paytmScreenshot ? (
              <div className={styles.previewBox}>
                <img src={paytmScreenshot} alt="Paytm Preview" className={styles.previewThumb} />
                <div className={styles.previewInfo}>
                  <strong>{paytmScreenshotName || "paytm_screenshot.png"}</strong>
                  <span>Paytm payment receipt attached</span>
                </div>
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => { setPaytmScreenshot(null); setPaytmScreenshotName(""); }}
                  aria-label="Remove Paytm image"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <label className={styles.dropzone}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, setPaytmScreenshot, setPaytmScreenshotName)}
                />
                <Smartphone size={28} color="#00BAF2" />
                <strong>Click or drop Paytm payment screenshot here</strong>
                <span>PNG, JPG, SVG up to 5MB</span>
              </label>
            )}
          </div>

          {/* 2. Product Bill / Tax Invoice Upload */}
          <div className={styles.uploadSection}>
            <div className={styles.uploadSectionHeader}>
              <label>Product / Bill / Tax Invoice Image</label>
              <button
                type="button"
                className={styles.presetLink}
                onClick={handleUsePresetBill}
              >
                <Sparkles size={12} /> Use Demo Invoice
              </button>
            </div>

            {billImage ? (
              <div className={styles.previewBox}>
                <img src={billImage} alt="Bill Preview" className={styles.previewThumb} />
                <div className={styles.previewInfo}>
                  <strong>{billName || "tax_invoice.pdf"}</strong>
                  <span>Vendor receipt attached</span>
                </div>
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => { setBillImage(null); setBillName(""); }}
                  aria-label="Remove bill image"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <label className={styles.dropzone}>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileUpload(e, setBillImage, setBillName)}
                />
                <Receipt size={28} color="#6366f1" />
                <strong>Click or drop vendor bill / invoice here</strong>
                <span>Official vendor receipt / PDF invoice</span>
              </label>
            )}
          </div>

          <div className={styles.submitActions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={() => navigate("/employee")}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isSubmitting}
            >
              <CheckCircle2 size={18} />
              {isSubmitting ? "Submitting Claim..." : "Submit Claim for Approval"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default NewRequest;
