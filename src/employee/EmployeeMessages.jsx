
import { useEffect, useState, useRef } from "react";
import {
  MessageSquare,
  Send,
  ShieldCheck,
  CheckCheck
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import {
  getMessagesForEmployeeStrict,
  sendMessage,
  markMessagesAsRead
} from "../utils/api";

import styles from "./EmployeeMessages.module.css";

function EmployeeMessages() {
  const { user } = useAuth();

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);
  const employeeEmail = user?.email;

  const loadMessages = async () => {
    if (!employeeEmail) {
      setLoading(false);
      setError("Employee login information not found.");
      return;
    }

    try {
      setError("");

      const response =
        await getMessagesForEmployeeStrict(employeeEmail);

      setMessages(Array.isArray(response) ? response : []);

      await markMessagesAsRead(employeeEmail);
    } catch (err) {
      console.error("Employee messages error:", err);
      setError(err.message || "Unable to load messages. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();

    const interval = setInterval(loadMessages, 5000);

    return () => clearInterval(interval);
    // Intentionally use the current route/user snapshot for this effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [employeeEmail]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!newMessage.trim() || !employeeEmail) return;

    try {
      setSending(true);
      setError("");

      await sendMessage({
        employeeEmail,
        text: newMessage.trim()
      });

      setNewMessage("");
      await loadMessages();
    } catch (err) {
      console.error("Send message error:", err);
      setError(err.message || "Message could not be sent.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className={styles.container}>

      <div className={styles.header}>
        <h1>Messages</h1>
        <p>Communicate with your administrator.</p>
      </div>

      <div className={styles.chatCard}>

        <div className={styles.chatHeader}>
          <div className={styles.adminProfile}>
            <div className={styles.adminAvatar}>
              <MessageSquare color="white" size={20} />
            </div>

            <div>
              <h3>CRMS Administration</h3>
              <span className={styles.onlineText}>
                Employee Support
              </span>
            </div>
          </div>

          <div className={styles.secureNotice}>
            <ShieldCheck size={14} />
            Secure Chat
          </div>
        </div>

        <div className={styles.messageFeed}>

          <div className={styles.infoBanner}>
            <ShieldCheck size={15} />
            Your conversation with the CRMS administrator.
          </div>

          {loading ? (
            <div className={styles.emptyFeed}>
              Loading messages...
            </div>
          ) : error ? (
            <div className={styles.emptyFeed}>
              <p>{error}</p>
              <button type="button" onClick={loadMessages}>
                Retry
              </button>
            </div>
          ) : messages.length === 0 ? (
            <div className={styles.emptyFeed}>
              <MessageSquare size={35} />
              <p>No messages yet. Start a conversation.</p>
            </div>
          ) : (
            messages.map((msg) => {
              const isEmployee =
                msg.sender?.role === "EMPLOYEE" ||
                msg.senderRole === "EMPLOYEE";

              return (
                <div
                  key={msg.id}
                  className={`${styles.messageRow} ${
                    isEmployee
                      ? styles.sentRow
                      : styles.receivedRow
                  }`}
                >
                  <div
                    className={`${styles.messageBubble} ${
                      isEmployee
                        ? styles.sentBubble
                        : styles.receivedBubble
                    }`}
                  >
                    <span className={styles.senderName}>
                      {isEmployee
                        ? "You"
                        : msg.sender?.name || "CRMS Admin"}
                    </span>

                    <p>{msg.text}</p>

                    <span className={styles.timestamp}>
                      {msg.createdAt
                        ? new Date(msg.createdAt).toLocaleTimeString(
                            [],
                            {
                              hour: "2-digit",
                              minute: "2-digit"
                            }
                          )
                        : ""}

                      {isEmployee && (
                        <CheckCheck
                          size={13}
                          className={styles.checkIcon}
                        />
                      )}
                    </span>
                  </div>
                </div>
              );
            })
          )}

          <div ref={messagesEndRef} />
        </div>

        <form
          className={styles.inputArea}
          onSubmit={handleSendMessage}
        >
          <input
            type="text"
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />

          <button
            type="submit"
            className={styles.sendBtn}
            disabled={sending || !newMessage.trim()}
          >
            <Send size={16} />
            {sending ? "Sending..." : "Send"}
          </button>
        </form>

      </div>
    </div>
  );
}

export default EmployeeMessages;
