import { Link , useLocation } from "react-router-dom";

function Layout({ user, onLogout, children}) {
    const location = useLocation();

 // Which nav link is open
  const isActive = (path) => {
    return location.pathname === path;
  };


  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>Fitness Tracker</h1>

          <nav className="navigation">
            <Link
              to="/"
              className={isActive("/") ? "active-link" : ""}
            >
              Dashboard
            </Link>

            <Link
              to="/workouts"
              className={isActive("/workouts") ? "active-link" : ""}
            >
              Workouts
            </Link>

            <Link
              to="/profile"
              className={isActive("/profile") ? "active-link" : ""}
            >
              Profile
            </Link>
          </nav>

          <div className="user-section">
            <span>{user?.email}</span>

            <button onClick={onLogout}>
              Log Out
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default Layout;
