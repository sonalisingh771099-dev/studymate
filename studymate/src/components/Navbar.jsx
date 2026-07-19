import {
  FaBook,
  FaClock,
  FaCalendarAlt,
  FaHistory,
  FaChartBar,
  FaHome
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <div className="sidebar">
      <h2> StudyMate</h2>

      <ul>
        <Link to="/" style={{ textDecoration: "none" }}>
          <li className={location.pathname === "/" ? "active" : ""}>
            🏠 Dashboard
          </li>
        </Link>

        <Link to="/subjects" style={{ textDecoration: "none" }}>
          <li className={location.pathname === "/subjects" ? "active" : ""}>
            📚 Subjects
          </li>
        </Link>

        <Link to="/timer" style={{ textDecoration: "none" }}>
          <li className={location.pathname === "/timer" ? "active" : ""}>
            ⏱ Timer
          </li>
        </Link>

        <Link to="/planner" style={{ textDecoration: "none" }}>
          <li className={location.pathname === "/planner" ? "active" : ""}>
            📅 Planner
          </li>
        </Link>

        <Link to="/history" style={{ textDecoration: "none" }}>
          <li className={location.pathname === "/history" ? "active" : ""}>
            📜 History
          </li>
        </Link>

        <Link to="/analytics" style={{ textDecoration: "none" }}>
          <li className={location.pathname === "/analytics" ? "active" : ""}>
            📊 Analytics
          </li>
        </Link>
        <Link to="/quiz" style={{ textDecoration: "none" }}>
        <li>
<a href="/quiz">
🤖 Quiz
</a>
</li>
</Link>
      </ul>
    </div>
  );
}

export default Navbar;