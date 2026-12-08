import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, LockKeyhole, ShieldCheck, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import styles from "./AdminLogin.module.css";

function AdminLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const result = await login(email.trim(), password);

      if (result.success && result.user?.role === "ADMIN") {
        navigate("/admin", { replace: true });
      } else if (result.success) {
        setErrorMessage("This account does not have administrator access.");
        setIsSubmitting(false);
      } else {
        setErrorMessage(result.message || "Invalid email or password.");
        setIsSubmitting(false);
      }
    } catch {
      setErrorMessage("Unable to sign in. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <section className={styles.rightPanel}>
        <div className={styles.loginContainer}>
          <div className={styles.loginHeader}>
            <div className={styles.logo}>
              <ShieldCheck size={25} />
              <span>CRMS</span>
            </div>

            <span className={styles.welcomeTag}>ADMINISTRATOR ACCESS</span>
            <h2>Admin Sign In</h2>
            <p>Sign in with your administrator credentials.</p>
          </div>

          <form className={styles.loginForm} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label htmlFor="admin-email">Email address</label>
              <div className={styles.inputWrapper}>
                <Mail size={18} />
                <input
                  id="admin-email"
                  type="email"
                  placeholder="Enter admin email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="admin-password">Password</label>
              <div className={styles.inputWrapper}>
                <LockKeyhole size={18} />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <button
                  type="button"
                  className={styles.passwordToggle}
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {errorMessage && (
              <div className={styles.errorMessage}>
                <AlertCircle size={16} />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              className={styles.loginButton}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing in..." : "Sign in as Admin"}
            </button>
          </form>

          <div className={styles.loginNote}>
            <ShieldCheck size={17} />
            <span>Restricted access for authorised CRMS administrators.</span>
          </div>

          <button
            type="button"
            className={styles.backButton}
            onClick={() => navigate("/")}
          >
            Back to main login
          </button>
        </div>
      </section>
    </div>
  );
}

export default AdminLogin;