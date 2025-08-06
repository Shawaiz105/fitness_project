import axios from "axios";
import React from "react";
import { useState } from "react";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

function Workout() {
  const [exercisename, setexercisename] = useState("");
  const [sets, setsets] = useState("");
  const [reps, setreps] = useState("");
  const [weight, setweight] = useState("");
  const [notes, setnotes] = useState("");
  const [workout, setworkout] = useState("");

  const workoutrecord = () => {
    if (exercisename == "") {
      Swal.fire({
        title: "Validation Message",
        text: "Name Field is Required*",
        icon: "wrong",
      });
    } else if (sets == "") {
      Swal.fire({
        title: "Validation Message",
        text: "Sets Field is Required*",
        icon: "wrong",
      });
    } else if (reps === "") {
      Swal.fire({
        title: "Validation Message",
        text: "Reps Field is Required*",
        icon: "wrong",
      });
    } else if (weight == "") {
      Swal.fire({
        title: "Validation Message",
        text: "Weight Field is Required*",
        icon: "wrong",
      });
    } else if (notes == "") {
      Swal.fire({
        title: "Validation Message",
        text: "Notes Field is Required*",
        icon: "wrong",
      });
    } else if (workout == "") {
      Swal.fire({
        title: "Validation Message",
        text: "Workout Field is Required*",
        icon: "wrong",
      });
    } else
      axios.post("http://localhost:4000/workout", {
        exercisename,
        sets,
        reps,
        weight,
        notes,
        workout,
      },
      Swal.fire({
        title: "Validation Message",
        text: "Workout data added successfully!",
        icon: "wrong",
      }),
    );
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

      <h4 class="display-4 mb-3 mt-0 mt-lg-5 text-dark text-uppercase font-weight-bold text-center">
        AddWorkout{" "}
        </h4>

      <div className="container">
        <input
          type="text"
          placeholder="Exercise Name"
          onChange={(e) => setexercisename(e.target.value)}
          className="form-control  mt-3"
        />
        <input
          type="text"
          placeholder="Sets"
          onChange={(e) => setsets(e.target.value)}
          className="form-control  mt-3"
        />
        <input
          type="text"
          placeholder="Reps"
          onChange={(e) => setreps(e.target.value)}
          className="form-control  mt-3"
        />
        <input
          type="text"
          placeholder="Weight"
          onChange={(e) => setweight(e.target.value)}
          className="form-control  mt-3"
        />
        <textarea
          class="form-control  mt-3"
          rows="6"
          id="message"
          placeholder="Notes"
          required="required"
          onChange={(e) => setnotes(e.target.value)}
        ></textarea>
        <div class="form-group">
          <select
            class="form-control  mt-3"
            onChange={(e) => setworkout(e.target.value)}
            id="exampleFormControlSelect1"
          >
            <option>Cardio</option>
            <option>Strength</option>
            <option>Flexibility</option>
            <option>Balance</option>
          </select>
        </div>

        <div>
          <button class="btn btn-dark" type="submit" onClick={workoutrecord}>
            Send{" "}
          </button>
        </div>
      </div>

     

      <a href="#" class="btn btn-outline-primary back-to-top">
        <i class="fa fa-angle-double-up"></i>
      </a>
    </div>
  );
}

export default Workout;
