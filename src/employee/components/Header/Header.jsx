import {
  Search,
  Bell,
  ChevronDown
} from "lucide-react";

import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>

      <div>
        <p className={styles.pageLabel}>
          EMPLOYEE PORTAL
        </p>

        <h1>
          Dashboard
        </h1>
      </div>


      <div className={styles.actions}>

        {/* Search */}
        <div className={styles.searchBox}>

          <Search size={16} />

          <input
            type="text"
            placeholder="Search requests..."
          />

        </div>


        {/* Notification */}
        <button className={styles.iconButton}>

          <Bell size={18} />

          <span></span>

        </button>


        {/* Profile */}
        <div className={styles.profile}>

          <div className={styles.avatar}>
            V
          </div>

          <div className={styles.profileInfo}>

            <strong>
              Vaishnavi
            </strong>

            <span>
              Employee
            </span>

          </div>

          <ChevronDown size={15} />

        </div>

      </div>

    </header>
  );
}

export default Header;