
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Users,
  MessageSquare,
  Settings,
  LogOut,
  Bell,
  Building
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import styles from "./AdminLayout.module.css";

function AdminLayout() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  const initial = (user?.name || "Admin")
    .charAt(0)
    .toUpperCase();

  const menuItems = [
    {
      path: "/admin",
      label: "Dashboard",
      icon: LayoutDashboard,
      end: true
    },
    {
      path: "/admin/requests",
      label: "Requests",
      icon: FileText
    },
    {
      path: "/admin/employees",
      label: "Employees",
      icon: Users
    },
    {
      path: "/admin/messages",
      label: "Messages",
      icon: MessageSquare
    },
    {
      path: "/admin/settings",
      label: "Settings",
      icon: Settings
    }
  ];

  return (
    <div className={styles.wrapper}>

      {/* Sidebar */}
      <aside className={styles.sidebar}>

        <div className={styles.brand}>
          <div className={styles.logoBadge}>
            <Building size={23} />
          </div>

          <div className={styles.brandText}>
            <h2>CRMS</h2>
            <span className={styles.portalTag}>
              Admin Portal
            </span>
          </div>
        </div>

        <div className={styles.adminCard}>
          <div className={styles.avatarCircle}>
            {initial}
          </div>

          <div className={styles.adminInfo}>
            <strong>{user?.name || "CRMS Administrator"}</strong>
            <span>Administrator</span>
          </div>
        </div>

        <div className={styles.menuHeading}>
          MAIN MENU
        </div>

        <nav className={styles.nav}>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `${styles.navLink} ${
                    isActive ? styles.activeLink : ""
                  }`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className={styles.sidebarFooter}>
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

      {/* Main Content */}
      <div className={styles.mainContainer}>

        {/* Top Navbar */}
        <header className={styles.topNavbar}>

          <div className={styles.breadcrumb}>
            <strong>CRMS</strong>
            <span className={styles.divider}>/</span>
            <span>Admin Dashboard</span>
          </div>

          <div className={styles.navbarRight}>

            <button
              type="button"
              className={styles.navIconBtn}
              aria-label="Notifications"
              onClick={() => navigate("/admin/notifications")}
            >
              <Bell size={20} />
            </button>

            <div className={styles.adminPill}>
              <div className={styles.smallAvatar}>
                {initial}
              </div>

              <div className={styles.pillText}>
                <strong>{user?.name || "Admin"}</strong>
                <span>Administrator</span>
              </div>
            </div>

          </div>
        </header>

        {/* Page Content */}
        <main className={styles.pageContent}>
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default AdminLayout;
