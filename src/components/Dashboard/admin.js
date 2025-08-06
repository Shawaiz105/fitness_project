import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

function Admin({ history }) {
  const [dailyfood, setdailyfood] = useState("");
  const [description, setdescription] = useState("");
  const [time, settime] = useState("");

  const adddiet = () => {
    if (dailyfood === "") {
      Swal.fire({
        title: "Validation Message",
        text: "Food Field is Required*",
        icon: "error",
      });
    } else if (description === "") {
      Swal.fire({
        title: "Validation Message",
        text: "Description Field is Required*",
        icon: "error",
      });
    } else if (time === "") {
      Swal.fire({
        title: "Validation Message",
        text: "Time Field is Required*",
        icon: "error",
      });
    } else {
      axios
        .post("http://localhost:4000/adddailydiet", {
          dailyfood,
          description,
          time,
        })
        .then(() => {
          Swal.fire({
            title: "Success!",
            text: "Daily food added successfully!",
            icon: "success",
          });
        })
        .catch((error) => {
          console.error("Error adding daily food:", error);
        });
    }
  };

  const logout = async () => {
    try {
      // Send a request to the logout endpoint to indicate the user wants to log out
      await axios.post("http://localhost:4000/logout");

      // Clear the JWT token from local storage or cookies
      localStorage.removeItem("token"); // Assuming the token is stored in local storage

      // Redirect to the login page after logout
      window.location.href = "/login"; // Redirecting with JavaScript since useHistory is not used
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <div>
      <nav class="navbar navbar-expand-lg navbar-light bg-dark ">
        <div class="container-fluid">
          <Link class="navbar-brand text-light" to="/admin">
            Fitness
          </Link>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav ms-auto" id="menu">
              <li>
                <Link to="/diet" class="">
                  <span id="heading1" class="nav-text text-light pt-5">
                    Diet
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/dietdata" class="">
                  <span id="heading1" class="nav-text text-light pt-5">
                    Diet Data
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/membershipdetails" class="">
                  <span id="heading1" class="nav-text text-light pt-5">
                    Member Data
                  </span>
                </Link>
              </li>

              <li>
                <Link to="/viewpricing" class="">
                  <span id="heading1" class="nav-text text-light pt-5">
                    Pricing Data
                  </span>
                </Link>
              </li>

              <li>
                <Link to="/addpricing" class="">
                  <span id="heading1" class="nav-text text-light pt-5">
                    Add Pricing{" "}
                  </span>
                </Link>
              </li>

              <li>
                <Link to="/signupdata" class="">
                  <span id="heading1" class="nav-text text-light pt-5">
                    Signup Data{" "}
                  </span>
                </Link>
              </li>

              <li>
                <Link to="/workout" class="">
                  <span id="heading1" class="nav-text text-light pt-5">
                    Add Workout{" "}
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/workoutdata" class="">
                  <span id="heading1" class="nav-text text-light pt-5">
                    Workout Data{" "}
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/addexpert" class="">
                  <span id="heading1" class="nav-text text-light pt-5">
                    Add Trainers{" "}
                  </span>
                </Link>
              </li>

              <li>
                <Link to="/expertdetails" class="">
                  <span id="heading1" class="nav-text text-light pt-5">
                    Trainers Data{" "}
                  </span>
                </Link>
              </li>

              <li>
                <Link to="/bmidetails" class="">
                  <span id="heading1" class="nav-text text-light pt-5">
                    {" "}
                    BMI{" "}
                  </span>
                </Link>
              </li>
              <li>
              <button 
  onClick={logout} 
  style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  }} 
  className="btn btn-danger ml-4">
  Logout
</button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container">
        <input
          type="text"
          placeholder="Daily food Intake"
          onChange={(e) => setdailyfood(e.target.value)}
          className="form-control mt-3"
        />
        <input
          type="text"
          placeholder="Description"
          onChange={(e) => setdescription(e.target.value)}
          className="form-control mt-3"
        />
        <select
          class="form-control  mt-3"
          onChange={(e) => settime(e.target.value)}
          id="exampleFormControlSelect1"
        >
          <option value="morning">Morning</option>
          <option value="evening">Evening</option>
          <option value="night">Night</option>
        </select>
        <div>
          <button onClick={adddiet} class="btn btn-dark mt-3" type="submit">
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default Admin;
