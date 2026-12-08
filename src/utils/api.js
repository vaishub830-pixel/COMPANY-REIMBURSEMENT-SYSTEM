/**
 * CRMS - Frontend-only data service.
 * All demo data is stored in the browser's localStorage.
 * No Spring Boot, database, API server, or backend is required.
 */

const STORAGE_KEYS = {
  users: "crms_users",
  requests: "crms_requests",
  messages: "crms_messages",
  notifications: "crms_notifications",
  currentUser: "crms_current_user",
  token: "crms_token",
};

const DEMO_USERS = [
  {
    id: 1,
    name: "CRMS Administrator",
    email: "admin@crms.com",
    password: "admin123",
    role: "ADMIN",
    department: "Administration",
    designation: "System Administrator",
    employeeId: "ADM001",
    phone: "9000000000",
    avatar: "A",
  },
  {
    id: 2,
    name: "Riya Sharma",
    email: "employee@crms.com",
    password: "employee123",
    role: "EMPLOYEE",
    department: "Engineering",
    designation: "Software Developer",
    employeeId: "EMP001",
    phone: "9876543210",
    joiningDate: "2025-06-10",
    manager: "CRMS Administrator",
    upiId: "riya@paytm",
    avatar: "R",
  },
  {
    id: 3,
    name: "Arjun Rao",
    email: "arjun@crms.com",
    password: "employee123",
    role: "EMPLOYEE",
    department: "Data Science",
    designation: "Data Analyst",
    employeeId: "EMP002",
    phone: "9876543211",
    joiningDate: "2025-07-15",
    manager: "CRMS Administrator",
    upiId: "arjun@upi",
    avatar: "A",
  },
  {
    id: 4,
    name: "Sneha Reddy",
    email: "sneha@crms.com",
    password: "employee123",
    role: "EMPLOYEE",
    department: "Human Resources",
    designation: "HR Associate",
    employeeId: "EMP003",
    phone: "9876543212",
    joiningDate: "2025-08-01",
    manager: "CRMS Administrator",
    upiId: "sneha@upi",
    avatar: "S",
  },
];

const DEMO_REQUESTS = [
  {
    id: 1001,
    employeeId: 2,
    employeeName: "Riya Sharma",
    employeeEmail: "employee@crms.com",
    employee: {
      id: 2,
      name: "Riya Sharma",
      email: "employee@crms.com",
    },
    expense: "Development Software Subscription",
    category: "Software",
    amount: 1499,
    date: "2026-10-15",
    description: "Monthly software subscription required for project development.",
    paytmScreenshot: "",
    billImage: "",
    status: "Pending",
    payment: "Pending",
    remarks: "",
    rejectionReason: "",
    createdAt: "2026-10-15T10:00:00.000Z",
  },
  {
    id: 1002,
    employeeId: 3,
    employeeName: "Arjun Rao",
    employeeEmail: "arjun@crms.com",
    employee: {
      id: 3,
      name: "Arjun Rao",
      email: "arjun@crms.com",
    },
    expense: "Data Analytics Certification",
    category: "Training",
    amount: 2500,
    date: "2026-10-12",
    description: "Certification course relevant to current project responsibilities.",
    paytmScreenshot: "",
    billImage: "",
    status: "Approved",
    payment: "Pending",
    remarks: "Approved for reimbursement.",
    rejectionReason: "",
    createdAt: "2026-10-12T09:30:00.000Z",
  },
  {
    id: 1003,
    employeeId: 4,
    employeeName: "Sneha Reddy",
    employeeEmail: "sneha@crms.com",
    employee: {
      id: 4,
      name: "Sneha Reddy",
      email: "sneha@crms.com",
    },
    expense: "Office Supplies",
    category: "Office Supplies",
    amount: 850,
    date: "2026-10-08",
    description: "Stationery and office supplies purchased for work.",
    paytmScreenshot: "",
    billImage: "",
    status: "Approved",
    payment: "Reimbursed",
    remarks: "Approved and reimbursed.",
    rejectionReason: "",
    createdAt: "2026-10-08T08:00:00.000Z",
  },
];

const safeRead = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (error) {
    console.error(`CRMS: could not read ${key}`, error);
    return fallback;
  }
};

const safeWrite = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`CRMS: could not save ${key}`, error);
    throw new Error(
      "Browser storage is full. Please use smaller receipt images and try again."
    );
  }
};

const nextId = (items) =>
  items.reduce((largest, item) => Math.max(largest, Number(item.id) || 0), 0) + 1;

const withoutPassword = (user) => {
  const copy = { ...user };
  delete copy.password;
  return copy;
};

const normalizeStatus = (value) => {
  const text = String(value || "Pending").toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const usersData = () => safeRead(STORAGE_KEYS.users, DEMO_USERS);
const requestsData = () => safeRead(STORAGE_KEYS.requests, DEMO_REQUESTS);
const messagesData = () => safeRead(STORAGE_KEYS.messages, []);
const notificationsData = () => safeRead(STORAGE_KEYS.notifications, []);

const initializeDemoData = () => {
  if (window.localStorage.getItem(STORAGE_KEYS.users) === null) {
    safeWrite(STORAGE_KEYS.users, DEMO_USERS);
  }
  if (window.localStorage.getItem(STORAGE_KEYS.requests) === null) {
    safeWrite(STORAGE_KEYS.requests, DEMO_REQUESTS);
  }
  if (window.localStorage.getItem(STORAGE_KEYS.messages) === null) {
    safeWrite(STORAGE_KEYS.messages, []);
  }
  if (window.localStorage.getItem(STORAGE_KEYS.notifications) === null) {
    safeWrite(STORAGE_KEYS.notifications, []);
  }
};

if (typeof window !== "undefined") {
  initializeDemoData();
}

// ======================================================
// AUTHENTICATION
// ======================================================

export const getToken = () => safeRead(STORAGE_KEYS.token, null);

export const setToken = (token) =>
  safeWrite(STORAGE_KEYS.token, token);

export const removeToken = () => {
  window.localStorage.removeItem(STORAGE_KEYS.token);
};

export const getCurrentUser = () =>
  safeRead(STORAGE_KEYS.currentUser, null);

export const setCurrentUser = (user) =>
  safeWrite(STORAGE_KEYS.currentUser, user);

export const removeCurrentUser = () => {
  window.localStorage.removeItem(STORAGE_KEYS.currentUser);
};

export const authenticateUser = async (email, password) => {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const user = usersData().find(
    (item) =>
      String(item.email || "").toLowerCase() === normalizedEmail &&
      item.password === password
  );

  if (!user) {
    return {
      success: false,
      message: "Invalid email or password.",
    };
  }

  const safeUser = withoutPassword(user);
  setCurrentUser(safeUser);
  setToken(`crms-demo-${user.id}`);

  return { success: true, user: safeUser };
};

export const logoutUser = () => {
  removeCurrentUser();
  removeToken();
};

export const updateUserProfile = async (email, updates) => {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  let updatedUser = null;
  const updatedUsers = usersData().map((user) => {
    if (String(user.id) !== String(currentUser.id)) return user;
    updatedUser = { ...user, ...updates };
    return updatedUser;
  });

  safeWrite(STORAGE_KEYS.users, updatedUsers);

  if (updatedUser) {
    const safeUser = withoutPassword(updatedUser);
    setCurrentUser(safeUser);
    return safeUser;
  }
  return null;
};

// ======================================================
// EMPLOYEE MANAGEMENT
// ======================================================

export const getUsers = () =>
  usersData()
    .filter((user) => user.role === "EMPLOYEE")
    .map(withoutPassword);

export const getUserById = (id) => {
  const user = usersData().find(
    (item) => String(item.id) === String(id)
  );
  if (!user) return null;
  return withoutPassword(user);
};

export const createEmployee = async (employeeData) => {
  const users = usersData();
  const email = String(employeeData.email || "").trim().toLowerCase();

  if (!email) throw new Error("Employee email is required.");
  if (users.some((user) => user.email.toLowerCase() === email)) {
    throw new Error("An account with this email already exists.");
  }

  const employee = {
    id: nextId(users),
    role: "EMPLOYEE",
    department: "General",
    designation: "Employee",
    password: employeeData.password || "employee123",
    ...employeeData,
    email,
  };

  safeWrite(STORAGE_KEYS.users, [...users, employee]);
  return withoutPassword(employee);
};

export const updateEmployee = async (id, updates) => {
  let result = null;
  const updatedUsers = usersData().map((user) => {
    if (String(user.id) !== String(id)) return user;
    result = { ...user, ...updates };
    return result;
  });

  if (!result) throw new Error("Employee not found.");
  safeWrite(STORAGE_KEYS.users, updatedUsers);

  return withoutPassword(result);
};

export const deleteEmployee = async (id) => {
  safeWrite(
    STORAGE_KEYS.users,
    usersData().filter((user) => String(user.id) !== String(id))
  );
  return true;
};

// ======================================================
// REIMBURSEMENT REQUESTS
// ======================================================

export const getAllRequests = () => {
  const currentUser = getCurrentUser();
  const allRequests = requestsData().slice().sort(
    (a, b) =>
      new Date(b.createdAt || b.date || 0) -
      new Date(a.createdAt || a.date || 0)
  );

  if (currentUser?.role === "EMPLOYEE") {
    return allRequests.filter(
      (request) =>
        request.employeeEmail?.toLowerCase() ===
        currentUser.email?.toLowerCase()
    );
  }
  return allRequests;
};

export const getRequestsByEmployee = (email) =>
  requestsData().filter(
    (request) =>
      request.employeeEmail?.toLowerCase() ===
      String(email || "").toLowerCase()
  );

export const getRequestById = (id) =>
  requestsData().find(
    (request) => String(request.id) === String(id)
  ) || null;

export const createRequest = async (requestData) => {
  const currentUser = getCurrentUser();
  if (!currentUser || currentUser.role !== "EMPLOYEE") {
    throw new Error("Please sign in with an employee account.");
  }

  const requests = requestsData();
  const newRequest = {
    id: nextId(requests),
    employeeId: currentUser.id,
    employeeName: currentUser.name,
    employeeEmail: currentUser.email,
    employee: {
      id: currentUser.id,
      name: currentUser.name,
      email: currentUser.email,
    },
    expense: String(requestData.expense || "").trim(),
    category: requestData.category || "Other",
    amount: Number(requestData.amount) || 0,
    date: requestData.date || new Date().toISOString().slice(0, 10),
    description: requestData.description || "",
    paytmScreenshot: requestData.paytmScreenshot || "",
    paytmScreenshotName: requestData.paytmScreenshotName || "",
    billImage: requestData.billImage || "",
    billName: requestData.billName || "",
    status: "Pending",
    payment: "Pending",
    remarks: "",
    rejectionReason: "",
    createdAt: new Date().toISOString(),
  };

  safeWrite(STORAGE_KEYS.requests, [newRequest, ...requests]);

  addNotification({
    title: "New reimbursement request",
    message: `${currentUser.name} submitted ${newRequest.expense} for ₹${newRequest.amount}.`,
    type: "request",
    link: "/admin/requests",
    audience: "ADMIN",
  });

  return newRequest;
};

export const updateRequestStatus = async (
  id,
  status,
  remarks = "",
  rejectionReason = ""
) => {
  let updatedRequest = null;
  const updatedRequests = requestsData().map((request) => {
    if (String(request.id) !== String(id)) return request;

    updatedRequest = {
      ...request,
      status: normalizeStatus(status),
      remarks,
      rejectionReason,
      reviewedAt: new Date().toISOString(),
    };
    return updatedRequest;
  });

  if (!updatedRequest) throw new Error("Reimbursement request not found.");

  safeWrite(STORAGE_KEYS.requests, updatedRequests);

  addNotification({
    title: `Reimbursement ${updatedRequest.status}`,
    message: `Your claim "${updatedRequest.expense}" has been ${updatedRequest.status.toLowerCase()}.`,
    type: updatedRequest.status === "Approved" ? "success" : "warning",
    link: "/employee/requests",
    audience: updatedRequest.employeeEmail,
  });

  return updatedRequest;
};

export const updatePaymentStatus = async (id, payment) => {
  let updatedRequest = null;
  const updatedRequests = requestsData().map((request) => {
    if (String(request.id) !== String(id)) return request;

    updatedRequest = {
      ...request,
      payment: normalizeStatus(payment),
      paymentDate: new Date().toISOString(),
    };
    return updatedRequest;
  });

  if (!updatedRequest) throw new Error("Reimbursement request not found.");

  safeWrite(STORAGE_KEYS.requests, updatedRequests);

  addNotification({
    title: "Reimbursement payment updated",
    message: `Payment for "${updatedRequest.expense}" is marked as ${updatedRequest.payment}.`,
    type: "success",
    link: "/employee/requests",
    audience: updatedRequest.employeeEmail,
  });

  return updatedRequest;
};

// ======================================================
// DASHBOARD STATISTICS
// ======================================================

const calculateStats = (requests) => {
  const sumAmount = (items) =>
    items.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

  const pending = requests.filter((item) => item.status === "Pending");
  const approved = requests.filter((item) => item.status === "Approved");
  const rejected = requests.filter((item) => item.status === "Rejected");
  const reimbursed = requests.filter((item) => item.payment === "Reimbursed");

  return {
    totalRequests: requests.length,
    totalClaimed: sumAmount(requests),
    totalClaimedAmount: sumAmount(requests),
    pendingRequests: pending.length,
    pendingCount: pending.length,
    approvedRequests: approved.length,
    approvedCount: approved.length,
    approvedAmount: sumAmount(approved),
    rejectedRequests: rejected.length,
    rejectedCount: rejected.length,
    reimbursedRequests: reimbursed.length,
    reimbursedAmount: sumAmount(reimbursed),
    totalReimbursedAmount: sumAmount(reimbursed),
    totalEmployees: getUsers().length,
  };
};

export const getAdminStats = () => calculateStats(requestsData());

export const getEmployeeStats = () => calculateStats(getAllRequests());

// ======================================================
// EMPLOYEE / ADMIN MESSAGES
// ======================================================

export const getMessagesForEmployee = (employeeEmail = null) => {
  const currentUser = getCurrentUser();
  const email = employeeEmail || currentUser?.email;
  if (!email) return [];

  return messagesData()
    .filter(
      (message) =>
        message.employeeEmail?.toLowerCase() === String(email).toLowerCase()
    )
    .sort(
      (a, b) =>
        new Date(a.createdAt || a.timestamp) -
        new Date(b.createdAt || b.timestamp)
    );
};

export const getMessagesForEmployeeStrict = (employeeEmail = null) =>
  getMessagesForEmployee(employeeEmail);

export const sendMessage = async ({ employeeEmail, text }) => {
  const currentUser = getCurrentUser();
  if (!currentUser) throw new Error("Please sign in before sending a message.");

  const cleanText = String(text || "").trim();
  if (!cleanText) throw new Error("Please enter a message.");

  const employee = usersData().find(
    (item) =>
      item.role === "EMPLOYEE" &&
      item.email?.toLowerCase() === String(employeeEmail || "").toLowerCase()
  );

  if (!employee) throw new Error("Employee account was not found.");

  const messages = messagesData();
  const now = new Date().toISOString();

  const newMessage = {
    id: nextId(messages),
    employeeEmail: employee.email,
    employee: {
      id: employee.id,
      name: employee.name,
      email: employee.email,
    },
    sender: {
      id: currentUser.id,
      name: currentUser.name,
      role: currentUser.role,
    },
    senderName: currentUser.name,
    senderRole: currentUser.role,
    text: cleanText,
    timestamp: now,
    createdAt: now,
    readByAdmin: currentUser.role === "ADMIN",
    readByEmployee: currentUser.role === "EMPLOYEE",
  };

  safeWrite(STORAGE_KEYS.messages, [...messages, newMessage]);

  addNotification({
    title: "New message",
    message: `${currentUser.name}: ${cleanText}`,
    type: "message",
    link:
      currentUser.role === "ADMIN"
        ? "/employee/messages"
        : `/admin/messages?employee=${encodeURIComponent(employee.email)}`,
    audience: currentUser.role === "ADMIN" ? employee.email : "ADMIN",
  });

  return newMessage;
};

export const markMessagesAsRead = async (employeeEmail) => {
  const currentUser = getCurrentUser();
  if (!currentUser || !employeeEmail) return;

  const updatedMessages = messagesData().map((message) => {
    if (
      message.employeeEmail?.toLowerCase() !==
      String(employeeEmail).toLowerCase()
    ) {
      return message;
    }

    if (currentUser.role === "ADMIN" && message.senderRole === "EMPLOYEE") {
      return { ...message, readByAdmin: true };
    }

    if (currentUser.role === "EMPLOYEE" && message.senderRole === "ADMIN") {
      return { ...message, readByEmployee: true };
    }

    return message;
  });

  safeWrite(STORAGE_KEYS.messages, updatedMessages);
};

export const getUnreadMessageCount = () => {
  const currentUser = getCurrentUser();
  if (!currentUser) return 0;

  return messagesData().filter((message) => {
    if (currentUser.role === "ADMIN") {
      return message.senderRole === "EMPLOYEE" && !message.readByAdmin;
    }
    return (
      message.employeeEmail === currentUser.email &&
      message.senderRole === "ADMIN" &&
      !message.readByEmployee
    );
  }).length;
};

export const getEmployeesWithMessages = () => {
  const emails = new Set(messagesData().map((message) => message.employeeEmail));
  return getUsers().filter((employee) => emails.has(employee.email));
};

// ======================================================
// NOTIFICATIONS
// ======================================================

const addNotification = (notification) => {
  const notifications = notificationsData();
  const now = new Date().toISOString();

  const item = {
    id: nextId(notifications),
    title: notification.title || "CRMS Update",
    message: notification.message || "You have a new update.",
    type: notification.type || "info",
    link: notification.link || "",
    audience: notification.audience || "ALL",
    read: false,
    createdAt: now,
    timestamp: now,
  };

  safeWrite(STORAGE_KEYS.notifications, [item, ...notifications]);
};

export const getNotificationsForUser = () => {
  const currentUser = getCurrentUser();
  if (!currentUser) return [];

  return notificationsData()
    .filter((notification) => {
      const audience = notification.audience || "ALL";
      return (
        audience === "ALL" ||
        audience === currentUser.role ||
        audience === currentUser.email
      );
    })
    .sort(
      (a, b) =>
        new Date(b.createdAt || b.timestamp) -
        new Date(a.createdAt || a.timestamp)
    );
};

export const markNotificationRead = async (id) => {
  const visibleIds = new Set(
    getNotificationsForUser().map((notification) => String(notification.id))
  );

  if (!visibleIds.has(String(id))) return;

  const updated = notificationsData().map((notification) =>
    String(notification.id) === String(id)
      ? { ...notification, read: true }
      : notification
  );

  safeWrite(STORAGE_KEYS.notifications, updated);
};

export const markAllNotificationsRead = async () => {
  const visibleIds = new Set(
    getNotificationsForUser().map((notification) => String(notification.id))
  );

  const updated = notificationsData().map((notification) =>
    visibleIds.has(String(notification.id))
      ? { ...notification, read: true }
      : notification
  );

  safeWrite(STORAGE_KEYS.notifications, updated);
};

export const getUnreadNotificationCount = () =>
  getNotificationsForUser().filter((notification) => !notification.read).length;

// ======================================================
// DEMO DATA RESET
// ======================================================

export const resetDemoData = () => {
  Object.values(STORAGE_KEYS).forEach((key) => {
    window.localStorage.removeItem(key);
  });
  initializeDemoData();
};


// ======================================================
// BACKWARD-COMPATIBILITY HELPERS FOR LEGACY ADMIN PAGES
// ======================================================

export const getRequests = () => getAllRequests();

export const isAdminLoggedIn = () =>
  getCurrentUser()?.role === "ADMIN";

export const updateRequest = async (id, updates) => {
  let updatedRequest = null;
  const updatedRequests = requestsData().map((request) => {
    if (String(request.id) !== String(id)) return request;
    updatedRequest = { ...request, ...updates };
    return updatedRequest;
  });

  if (!updatedRequest) {
    throw new Error("Reimbursement request not found.");
  }

  safeWrite(STORAGE_KEYS.requests, updatedRequests);
  return updatedRequests;
};
