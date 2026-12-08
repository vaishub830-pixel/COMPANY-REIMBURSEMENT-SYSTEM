import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import {
  MessageSquare,
  Send,
  User,
  Search,
  CheckCheck,
  Building,
  Smile,
  Paperclip
} from "lucide-react";
import {
  getUsers,
  getMessagesForEmployee,
  sendMessage,
  markMessagesAsRead
} from "../utils/api";
import styles from "./AdminMessages.module.css";

export function AdminMessages() {
  const [searchParams, setSearchParams] = useSearchParams();
  const targetEmailParam = searchParams.get("employee");

  const [employees, setEmployees] = useState([]);
  const [activeEmployee, setActiveEmployee] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessageText, setNewMessageText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const messagesEndRef = useRef(null);

  const loadEmployeesAndMessages = async () => {
    const allUsers = await getUsers();
    setEmployees(allUsers);

    let currentActive = activeEmployee;
    if (!currentActive) {
      if (targetEmailParam) {
        currentActive = allUsers.find((e) => e.email?.toLowerCase() === targetEmailParam.toLowerCase());
      }
      if (!currentActive && allUsers.length > 0) {
        currentActive = allUsers[0];
      }
      setActiveEmployee(currentActive);
    }

    if (currentActive) {
      const thread = await getMessagesForEmployee(currentActive.email);
      setMessages(thread);
      await markMessagesAsRead(currentActive.email);
    }
  };

  useEffect(() => {
    loadEmployeesAndMessages();
    const interval = setInterval(loadEmployeesAndMessages, 2000);
    return () => clearInterval(interval);
    // Intentionally use the current route/user snapshot for this effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetEmailParam, activeEmployee?.email]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSelectEmployee = async (emp) => {
    setActiveEmployee(emp);
    setSearchParams({ employee: emp.email });
    const thread = await getMessagesForEmployee(emp.email);
    setMessages(thread);
    await markMessagesAsRead(emp.email);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessageText.trim() || !activeEmployee) return;

    await sendMessage({
      employeeEmail: activeEmployee.email,
      text: newMessageText.trim()
    });

    setNewMessageText("");
    await loadEmployeesAndMessages();
  };

  const filteredEmployees = employees.filter((emp) => {
    const q = searchQuery.toLowerCase().trim();
    return !q || emp.name.toLowerCase().includes(q) || emp.email.toLowerCase().includes(q);
  });

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Employee Direct Communications</h1>
        <p>Chat directly with employees regarding reimbursement queries and receipt verification.</p>
      </div>

      <div className={styles.chatApp}>
        {/* Left Side: Employee List */}
        <div className={styles.employeeListPanel}>
          <div className={styles.panelHeader}>
            <div className={styles.searchBar}>
              <Search size={16} color="#94a3b8" />
              <input
                type="text"
                placeholder="Search employee threads..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.employeeList}>
            {filteredEmployees.map((emp) => {
              const thread = messages.filter(m => (m.employee?.email || "") === emp.email);
              const lastMsg = thread[thread.length - 1];
              const unreadCount = thread.filter((m) => (m.sender?.role === "EMPLOYEE") && !m.readByAdmin).length;
              const isActive = activeEmployee?.email === emp.email;

              return (
                <div
                  key={emp.email}
                  className={`${styles.employeeItem} ${isActive ? styles.activeEmployee : ""}`}
                  onClick={() => handleSelectEmployee(emp)}
                >
                  <div className={styles.avatarCircle}>{emp.avatar || emp.name[0]}</div>
                  <div className={styles.itemDetails}>
                    <div className={styles.nameLine}>
                      <strong>{emp.name}</strong>
                      {lastMsg && (
                        <span className={styles.timeText}>
                          {new Date(lastMsg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      )}
                    </div>
                    <div className={styles.previewLine}>
                      <span className={styles.previewText}>
                        {lastMsg ? lastMsg.text : "No messages yet"}
                      </span>
                      {unreadCount > 0 && (
                        <span className={styles.unreadBadge}>{unreadCount}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Chat Window */}
        <div className={styles.chatWindow}>
          {activeEmployee ? (
            <>
              {/* Chat Window Header */}
              <div className={styles.chatHeader}>
                <div className={styles.chatHeaderLeft}>
                  <div className={styles.avatarCircle}>
                    {activeEmployee.avatar || activeEmployee.name[0]}
                  </div>
                  <div>
                    <h3>{activeEmployee.name}</h3>
                    <span>{activeEmployee.email} • {activeEmployee.department} ({activeEmployee.employeeId})</span>
                  </div>
                </div>
                <div className={styles.onlineBadge}>
                  <span className={styles.onlineDot}></span> Active
                </div>
              </div>

              {/* Message Feed */}
              <div className={styles.messageFeed}>
                {messages.length > 0 ? (
                  messages.map((msg) => {
                    const isAdminMsg = msg.sender?.role === "ADMIN" || msg.senderRole === "ADMIN";

                    return (
                      <div
                        key={msg.id}
                        className={`${styles.messageRow} ${isAdminMsg ? styles.sentRow : styles.receivedRow}`}
                      >
                        <div className={`${styles.messageBubble} ${isAdminMsg ? styles.sentBubble : styles.receivedBubble}`}>
                          <span className={styles.senderNameTag}>{msg.sender?.name || msg.senderName}</span>
                          <p>{msg.text}</p>
                          <span className={styles.timestamp}>
                            {new Date(msg.createdAt || msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            {isAdminMsg && <CheckCheck size={13} className={styles.checkIcon} />}
                          </span>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className={styles.emptyChat}>
                    <MessageSquare size={36} color="#94a3b8" />
                    <p>Start a conversation with {activeEmployee.name}.</p>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input Form */}
              <form className={styles.inputArea} onSubmit={handleSendMessage}>
                <input
                  type="text"
                  placeholder={`Reply to ${activeEmployee.name}...`}
                  value={newMessageText}
                  onChange={(e) => setNewMessageText(e.target.value)}
                />
                <button type="submit" className={styles.sendBtn} disabled={!newMessageText.trim()}>
                  <Send size={16} /> Send
                </button>
              </form>
            </>
          ) : (
            <div className={styles.noChatSelected}>
              <MessageSquare size={48} color="#cbd5e1" />
              <p>Select an employee from the left panel to begin messaging.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminMessages;
