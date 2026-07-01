import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  getProfile,
  updateProfile,
} from "../services/profileService";

import "./Profile.css";

export default function Profile() {

  const userId = localStorage.getItem("userId");

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    age: "",
    height: "",
    weight: "",
    gender: "",
    fitnessGoal: "",
    experienceLevel: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {

    try {

      const response = await getProfile(userId);

      setProfile(response.data);

    } catch (error) {

      console.log(error);

    }

  }

  function handleChange(e) {

    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });

  }

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      await updateProfile(userId, profile);

      alert("Profile Updated Successfully");

    } catch (error) {

      console.log(error);

      alert("Unable to update profile");

    }

  }

  return (

    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="profile-container">

          <div className="profile-card">

            <h2>👤 My Profile</h2>

            <form onSubmit={handleSubmit}>

              <div className="row">

                <div className="col-md-6 mb-3">

                  <label>Full Name</label>

                  <input
                    className="form-control"
                    name="fullName"
                    value={profile.fullName}
                    onChange={handleChange}
                  />

                </div>

                <div className="col-md-6 mb-3">

                  <label>Email</label>

                  <input
                    className="form-control"
                    value={profile.email}
                    disabled
                  />

                </div>

                <div className="col-md-4 mb-3">

                  <label>Age</label>

                  <input
                    className="form-control"
                    type="number"
                    name="age"
                    value={profile.age}
                    onChange={handleChange}
                  />

                </div>

                <div className="col-md-4 mb-3">

                  <label>Height (cm)</label>

                  <input
                    className="form-control"
                    type="number"
                    name="height"
                    value={profile.height}
                    onChange={handleChange}
                  />

                </div>

                <div className="col-md-4 mb-3">

                  <label>Weight (kg)</label>

                  <input
                    className="form-control"
                    type="number"
                    name="weight"
                    value={profile.weight}
                    onChange={handleChange}
                  />

                </div>

                <div className="col-md-6 mb-3">

                  <label>Gender</label>

                  <select
                    className="form-control"
                    name="gender"
                    value={profile.gender}
                    onChange={handleChange}
                  >

                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>

                  </select>

                </div>

                <div className="col-md-6 mb-3">

                  <label>Fitness Goal</label>

                  <select
                    className="form-control"
                    name="fitnessGoal"
                    value={profile.fitnessGoal}
                    onChange={handleChange}
                  >

                    <option>Weight Loss</option>
                    <option>Muscle Gain</option>
                    <option>Maintain Fitness</option>

                  </select>

                </div>

                <div className="col-md-12 mb-4">

                  <label>Experience Level</label>

                  <select
                    className="form-control"
                    name="experienceLevel"
                    value={profile.experienceLevel}
                    onChange={handleChange}
                  >

                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>

                  </select>

                </div>

              </div>

              <button className="btn btn-primary">

                💾 Save Profile

              </button>

            </form>

          </div>

        </div>

      </div>

    </div>

  );

}