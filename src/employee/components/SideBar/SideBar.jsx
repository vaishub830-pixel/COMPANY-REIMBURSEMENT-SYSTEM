import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  MessageSquare,
  User,
  Settings,
  LogOut,
  Building
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";

function SideBar() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  const menuItems = [
    { path: "/employee", label: "Dashboard", icon: LayoutDashboard, end: true },
    { path: "/employee/requests", label: "My Requests", icon: FileText },
    { path: "/employee/new-request", label: "Submit Request", icon: PlusCircle },
    { path: "/employee/messages", label: "Messages", icon: MessageSquare },
    { path: "/employee/profile", label: "My Profile", icon: User },
    { path: "/employee/settings", label: "Settings", icon: Settings }
  ];

  return (
    <aside className="employee-sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Building size={23} />
        </div>
        <div>
          <h2>CRMS</h2>
          <span>Employee Portal</span>
        </div>
      </div>

      <div className="sidebar-section-label">WORKSPACE</div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="user-avatar">
            {(user?.name || "Employee").charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <strong>{user?.name || "Employee"}</strong>
            <span>Employee</span>
          </div>
        </div>

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default SideBar;