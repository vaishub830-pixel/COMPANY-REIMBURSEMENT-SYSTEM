
export const SAMPLE_PAYTM_RECEIPT =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="420" height="600">
      <rect width="420" height="600" fill="#f8fafc"/>
      <rect x="25" y="25" width="370" height="550" rx="18"
        fill="white" stroke="#cbd5e1"/>
      <text x="210" y="100" text-anchor="middle"
        font-size="28" font-family="Arial" fill="#0f766e">
        Payment Receipt
      </text>
      <text x="210" y="200" text-anchor="middle"
        font-size="20" font-family="Arial" fill="#64748b">
        CRMS Demo Transaction
      </text>
      <text x="210" y="300" text-anchor="middle"
        font-size="40" font-family="Arial" fill="#0f172a">
        ₹1,499.00
      </text>
      <text x="210" y="360" text-anchor="middle"
        font-size="20" font-family="Arial" fill="green">
        Payment Successful
      </text>
      <text x="210" y="520" text-anchor="middle"
        font-size="13" font-family="Arial" fill="#94a3b8">
        Sample Demo Receipt
      </text>
    </svg>
  `);

export const SAMPLE_BILL_RECEIPT =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="420" height="600">
      <rect width="420" height="600" fill="#f1f5f9"/>
      <rect x="35" y="25" width="350" height="550"
        fill="white" stroke="#cbd5e1"/>
      <text x="210" y="100" text-anchor="middle"
        font-size="30" font-family="Arial" fill="#0f172a">
        TAX INVOICE
      </text>
      <text x="210" y="160" text-anchor="middle"
        font-size="18" font-family="Arial" fill="#64748b">
        CRMS Sample Vendor
      </text>
      <text x="70" y="260" font-size="18"
        font-family="Arial" fill="#64748b">
        Software Subscription
      </text>
      <text x="70" y="350" font-size="18"
        font-family="Arial" fill="#64748b">
        Total Amount
      </text>
      <text x="350" y="350" text-anchor="end"
        font-size="24" font-family="Arial" fill="#0f766e">
        ₹1,499
      </text>
      <text x="210" y="520" text-anchor="middle"
        font-size="13" font-family="Arial" fill="#94a3b8">
        Sample Demo Invoice
      </text>
    </svg>
  `);
