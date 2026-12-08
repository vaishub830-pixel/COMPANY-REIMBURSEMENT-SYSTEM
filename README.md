# CRMS — Frontend Only

Company Reimbursement Management System built with React, Vite, CSS Modules and browser localStorage.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run the project
1. Extract this folder.
2. Open the `CRMS-Frontend` folder in VS Code (the folder containing `package.json`).
3. Open Terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (normally http://localhost:5173).

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@crms.com | admin123 |
| Employee | employee@crms.com | employee123 |
| Employee | arjun@crms.com | employee123 |
| Employee | sneha@crms.com | employee123 |

## Frontend-only behavior
- No Spring Boot, Java, MySQL, API server or backend is needed.
- Login, reimbursement claims, approval actions, messages, notifications and profile updates use browser localStorage.
- Data stays in the same browser profile on the same computer. It is demo data, not shared across devices.
- Uploaded receipt images are stored in localStorage. Use small images to avoid browser storage limits.
- Use the browser's site data / localStorage clear option to reset demo data. This resets login and all demo claims/messages.

## Optional checks
```bash
npm run lint
npm run build
```

## If Vite reports a Rollup optional dependency error
This can happen if a `node_modules` folder copied from another operating system is reused. Do not copy `node_modules` between computers. In Windows PowerShell, from this project folder run:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
npm run dev
```
# CAMPUS-REIMBURSEMENT-SYSTEM
CRMS is a web-based application that simplifies employee reimbursements. Employees can submit expense claims with bills and payment screenshots. Administrators can approve or reject requests. AI-based OCR extracts bill details, reducing manual work and improving accuracy, transparency, and efficiency
