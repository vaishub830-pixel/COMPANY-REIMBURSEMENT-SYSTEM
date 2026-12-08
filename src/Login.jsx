import { useState, useEffect } from "react";
import {
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  AlertCircle,
  Building,
  Zap,
  BarChart3
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import styles from "./Login.module.css";

function Login() {
  const navigate = useNavigate();
  const { login, isAuthenticated, role } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated && role) {
      if (role === "ADMIN") {
        navigate("/admin", { replace: true });
      } else if (role === "EMPLOYEE") {
        navigate("/employee", { replace: true });
      }
    }
  }, [isAuthenticated, role, navigate]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const result = await login(email.trim(), password);

      if (result.success) {
        if (result.user.role === "ADMIN") {
          navigate("/admin", { replace: true });
        } else if (result.user.role === "EMPLOYEE") {
          navigate("/employee", { replace: true });
        } else {
          setErrorMessage("Invalid user role.");
          setIsSubmitting(false);
        }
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
      {/* Left Brand Panel */}
      <section className={styles.leftPanel}>
        <div className={styles.ambientBg}>
          <div className={styles.glow1}></div>
          <div className={styles.glow2}></div>
        </div>

        <div className={styles.brandContent}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <Building size={24} />
            </div>
            <span>CRMS</span>
          </div>

          <div className={styles.heroText}>
            <span className={styles.eyebrow}>COMPANY REIMBURSEMENT MANAGEMENT SYSTEM</span>
            <h1>
              Manage expenses.
              <br />
              <span>Made simple.</span>
            </h1>
            <p>
              A smarter way to submit, track, and manage employee reimbursements
              with complete transparency.
            </p>
          </div>

          <div className={styles.featureList}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <ShieldCheck size={18} />
              </div>
              <div>
                <h3>Secure & Reliable</h3>
                <p>Your reimbursement data stays protected.</p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <TrendingUp size={18} />
              </div>
              <div>
                <h3>Real-time Tracking</h3>
                <p>Follow every claim from submission to payment.</p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <Zap size={18} />
              </div>
              <div>
                <h3>Faster Approvals</h3>
                <p>Streamlined workflows for employees and admins.</p>
              </div>
            </div>
          </div>

          <div className={styles.leftFooter}>
            <span>© {new Date().getFullYear()} CRMS. All rights reserved.</span>
          </div>
        </div>
      </section>

      {/* Right Login Panel */}
      <section className={styles.rightPanel}>
        <div className={styles.loginContainer}>
          <div className={styles.mobileLogo}>
            <div className={styles.logoIcon}>
              <Building size={22} />
            </div>
            <span>CRMS</span>
          </div>

          <div className={styles.loginHeader}>
            <span className={styles.welcomeTag}>WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your credentials to access your dashboard.</p>
          </div>

          <form className={styles.loginForm} onSubmit={handleLogin}>
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email address</label>
              <div className={styles.inputWrapper}>
                <Mail size={18} />
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password">Password</label>
              <div className={styles.inputWrapper}>
                <LockKeyhole size={18} />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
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
              {isSubmitting ? "Signing in..." : "Sign in"}
              {!isSubmitting && <ArrowRight size={18} />}
            </button>
          </form>

          <div className={styles.loginNote}>
            <ShieldCheck size={17} />
            <span>Protected access for authorised employees and administrators.</span>
          </div>

          <div className={styles.loginFooter}>
            <span>© {new Date().getFullYear()} CRMS</span>
            <span>Company Reimbursement Management System</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;