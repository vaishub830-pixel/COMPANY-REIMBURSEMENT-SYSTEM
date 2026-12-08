
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  MessageSquare,
  User,
  Settings,
  LogOut,
  Bell,
  Building
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import styles from "./EmployeeLayout.module.css";

function EmployeeLayout() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const initial = (user?.name || "Employee")
    .charAt(0)
    .toUpperCase();

  const menuItems = [
    { path: "/employee", label: "Dashboard", icon: LayoutDashboard, end: true },
    { path: "/employee/requests", label: "My Requests", icon: FileText },
    { path: "/employee/new-request", label: "Submit Request", icon: PlusCircle },
    { path: "/employee/messages", label: "Messages", icon: MessageSquare },
    { path: "/employee/profile", label: "My Profile", icon: User },
    { path: "/employee/settings", label: "Settings", icon: Settings }
  ];

  return (
    <div className={styles.wrapper}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <div className={styles.logoBadge}>
            <Building size={23} />
          </div>

          <div className={styles.brandText}>
            <h2>CRMS</h2>
            <span className={styles.portalTag}>Employee Portal</span>
          </div>
        </div>

        <div className={styles.menuHeading}>WORKSPACE</div>

        <nav className={styles.nav}>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.activeLink : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.employeeCard}>
            <div className={styles.avatarCircle}>{initial}</div>

            <div className={styles.empInfo}>
              <strong>{user?.name || "Employee"}</strong>
              <span>Employee</span>
            </div>
          </div>

          <button
            type="button"
            className={styles.logoutBtn}
            onClick={handleLogout}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className={styles.mainContainer}>
        <header className={styles.topNavbar}>
          <div className={styles.breadcrumb}>
            <strong>CRMS</strong>
            <span className={styles.divider}>/</span>
            <span>Employee Dashboard</span>
          </div>

          <div className={styles.navbarRight}>
            <button
              type="button"
              className={styles.navIconBtn}
              aria-label="Notifications"
              onClick={() => navigate("/employee/notifications")}
            >
              <Bell size={20} />
            </button>

            <div className={styles.empPill}>
              <div className={styles.smallAvatar}>{initial}</div>

              <div className={styles.pillText}>
                <strong>{user?.name || "Employee"}</strong>
                <span>Employee</span>
              </div>
            </div>
          </div>
        </header>

        <main className={styles.pageContent}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default EmployeeLayout;
