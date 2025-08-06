import axios from "axios";
import React, { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

function Diet() {
  const [user, setuser] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/dailydietdetails")
      .then((user) => setuser(user.data))
      .catch((err) => console.log(err));
  }, []);

  const [food, setfood] = useState("");
  const [meal, setmeal] = useState("");
  const [nutrition, setnutrition] = useState("");

  const Dietrecord = () => {
    if (food == "") {
      Swal.fire({
        title: "Validation Message",
        text: "Food is Required*",
        icon: "wrong",
      });
    } else if (meal == "") {
      Swal.fire({
        title: "Validation Message",
        text: "Meal is Required*",
        icon: "wrong",
      });
    } else if (nutrition == "") {
      Swal.fire({
        title: "Validation Message",
        text: "Nutrition is Required*",
        icon: "wrong",
      });
    } else {
      axios.post("http://localhost:4000/diet", { food, meal, nutrition });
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

  <h4 class="display-4 mb-3 mt-0 mt-lg-5 text-dark text-uppercase font-weight-bold text-center">
    Add Your Diet{" "}
    </h4>
      <div className="container">
        <center>
          <h3>Your Daily Diet Details</h3>
        </center>
        <input
          type="text"
          placeholder="Daily food Intake"
          onChange={(e) => setfood(e.target.value)}
          className="form-control mt-3"
        />
        <input
          type="text"
          placeholder="Meal Type"
          onChange={(e) => setmeal(e.target.value)}
          className="form-control mt-3"
        />
        <input
          type="text"
          placeholder="Nutrition"
          onChange={(e) => setnutrition(e.target.value)}
          className="form-control mt-3"
        />

        <div>
          <button class="btn btn-dark mt-3" type="submit" onClick={Dietrecord}>
            Send
          </button>
        </div>
      </div>

      <center>
        <h3>Our Daily Diet Details</h3>
      </center>

      <div className="card">
        <div className="container">
          <div className="card">
            <table className="table table-bordered text-center mt-5">
              <tr>
                <th>Dailyfood</th>
                <th>Description</th>
                <th>Eating Time</th>
              </tr>

              {user.map((data, index) => (
                <tr>
                  <td>{data.dailyfood}</td>
                  <td>{data.description}</td>

                  <td>{data.time}</td>
                </tr>
              ))}
            </table>
          </div>
        </div>
      </div>

      <a href="#" class="btn btn-outline-primary back-to-top">
        <i class="fa fa-angle-double-up"></i>
      </a>
    </div>
  );
}

export default Diet;
