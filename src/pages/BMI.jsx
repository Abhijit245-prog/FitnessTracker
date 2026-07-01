import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import BMIForm from "../components/bmi/BMIForm";
import BMICard from "../components/bmi/BMICard";
import BMIHistory from "../components/bmi/BMIHistory";

import {
  calculateBMI,
  getBMIHistory,
  deleteBMI,
} from "../services/bmiService";

import "../components/bmi/BMI.css";

export default function BMI() {

  const userId = localStorage.getItem("userId");

  const [history, setHistory] = useState([]);

  const [currentBMI, setCurrentBMI] = useState(null);

  const loadBMI = async () => {

    try {

      const response = await getBMIHistory(userId);

      setHistory(response.data);

      if (response.data.length > 0) {
        setCurrentBMI(response.data[0]);
      }

    } catch (error) {
      console.log(error);
    }

  };

  useEffect(() => {
    loadBMI();
  }, []);

  const handleCalculate = async (data) => {

    try {

      await calculateBMI({
        ...data,
        userId: Number(userId),
      });

      loadBMI();

    } catch (error) {
      console.log(error);
    }

  };

  const removeBMI = async (id) => {

    await deleteBMI(id);

    loadBMI();

  };

  return (

    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="bmi-container">

          <div className="bmi-header">

            <h1>❤️ BMI Calculator</h1>

            <p>
              Calculate and monitor your Body Mass Index.
            </p>

          </div>

          <BMIForm onCalculate={handleCalculate} />

          {currentBMI &&

            <BMICard bmi={currentBMI} />

          }

          <BMIHistory
            history={history}
            onDelete={removeBMI}
          />

        </div>

      </div>

    </div>

  );

}