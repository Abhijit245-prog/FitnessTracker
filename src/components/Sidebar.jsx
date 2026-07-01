import {
  FaHome,
  FaDumbbell,
  FaBullseye,
  FaHeartbeat,
  FaUser,
  FaSignOutAlt,
  FaCalendarAlt,
  FaBed,
  FaFire,
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";

import "./Sidebar.css";
import { FaRobot } from "react-icons/fa";

export default function Sidebar() {

  const navigate = useNavigate();

  function logout() {

    localStorage.clear();

    navigate("/login");

  }

  return (

    <div className="sidebar">

      <h2 className="logo">
        🏋 FitTrack
      </h2>

      <ul>

        <li>
          <NavLink to="/dashboard">
            <FaHome />
            <span>Dashboard</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/workout">
            <FaDumbbell />
            <span>Workout Tracker</span>
          </NavLink>
        </li>
         <li>
    <NavLink to="/ai-chat">
        <FaRobot />
        AI Coach
    </NavLink>
</li>
        <li>
          <NavLink to="/calendar">
            <FaCalendarAlt />
            <span>Workout Calendar</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/goals">
            <FaBullseye />
            <span>Goals</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/sleep">
            <FaBed />
            <span>Sleep Tracker</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/bmi">
            <FaHeartbeat />
            <span>BMI Tracker</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/streak">
            <FaFire />
            <span>Workout Streak</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/profile">
            <FaUser />
            <span>Profile</span>
          </NavLink>
        </li>

      </ul>

      <button
        className="logout-btn"
        onClick={logout}
      >
        <FaSignOutAlt />
        Logout
      </button>

    </div>

  );

}