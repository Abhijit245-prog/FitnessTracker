import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import SleepForm from "../components/sleep/SleepForm";
import SleepHistory from "../components/sleep/SleepHistory";

import {
  addSleep,
  getSleepHistory,
  deleteSleep,
} from "../services/sleepService";

import "../components/sleep/Sleep.css";

export default function Sleep() {
  const userId = localStorage.getItem("userId");

  const [sleepHistory, setSleepHistory] = useState([]);

  const loadSleep = async () => {
    try {
      const response = await getSleepHistory(userId);
      setSleepHistory(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadSleep();
  }, []);

  const saveSleep = async (sleep) => {
    try {
      await addSleep({
        ...sleep,
        userId: Number(userId),
      });

      loadSleep();
    } catch (error) {
      console.log(error);
    }
  };

  const removeSleep = async (id) => {
    try {
      await deleteSleep(id);
      loadSleep();
    } catch (error) {
      console.log(error);
    }
  };

  const averageSleep =
    sleepHistory.length > 0
      ? (
          sleepHistory.reduce((sum, s) => sum + Number(s.hours), 0) /
          sleepHistory.length
        ).toFixed(1)
      : 0;

  return (
    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="sleep-container">

          <div className="sleep-header">

            <h1>😴 Sleep Tracker</h1>

            <p>
              Track your sleep and improve your recovery.
            </p>

          </div>

          <div className="sleep-summary">

            <div className="summary-card">

              <h3>Average Sleep</h3>

              <h1>{averageSleep} hrs</h1>

            </div>

            <div className="summary-card">

              <h3>Sleep Goal</h3>

              <h1>8 hrs</h1>

            </div>

            <div className="summary-card">

              <h3>Entries</h3>

              <h1>{sleepHistory.length}</h1>

            </div>

          </div>

          <SleepForm onAdd={saveSleep} />

          <SleepHistory
            sleepHistory={sleepHistory}
            onDelete={removeSleep}
          />

        </div>

      </div>

    </div>
  );
}