import axios from "axios";
import Swal from "sweetalert2";

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
function Pricing() {
  const [branch, setbranch] = useState("");
  const [price, setprice] = useState("");
  const [message, setmessage] = useState("");
  const [pack, setpackage] = useState("");

  const addpricing = () => {
    if (branch == "") {
      Swal.fire({
        title: "Validation Message",
        text: "Branch is Required*",
        icon: "wrong",
      });
    } else if (price == "") {
      Swal.fire({
        title: "Validation Message",
        text: "Price is Required*",
        icon: "wrong",
      });
    } else if (message == "") {
      Swal.fire({
        title: "Validation Message",
        text: "Message is Required*",
        icon: "wrong",
      });
    } else if (pack == "") {
      Swal.fire({
        title: "Validation Message",
        text: "Package is Required*",
        icon: "wrong",
      });
    } else {
      axios.post(
        "http://localhost:4000/addpricing",
        { branch, price, message, pack },
        Swal.fire({
          title: "Validation Message",
          text: "Pricing Data added Successfully",
          icon: "success",
        })
      );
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

      <div class="container-fluid mt-3">
        <div className="row">
          <div className="col-lg-12">
            <div className="card">
              <div class="container">
                <input
                  type="text"
                  onChange={(e) => setprice(e.target.value)}
                  placeholder="Price"
                  className="form-control mt-3 "
                />
                <select
                  onChange={(e) => setbranch(e.target.value)}
                  className="form-control mt-3"
                >
                  <option value="">Select Branch</option>
                  <option value="gulbarag">Gulbarg</option>
                  <option value="newkarachi">New Karachi </option>

                  <option value="nazimabad">Nazimabad </option>
                  <option value="liyari">Liyari</option>
                  <option value="garden">Garden</option>
                </select>

                <select
                  onChange={(e) => setpackage(e.target.value)}
                  className="form-control mt-3"
                >
                  <option value="">Select Package</option>
                  <option value="monthly">Monthly</option>
                  <option value="half">Half Yearly </option>

                  <option value="yearly">Yearly </option>

                  <option value="three">Three Years</option>
                </select>

                <textarea
                  onChange={(e) => setmessage(e.target.value)}
                  className="form-control mt-3"
                  placeholder="Message"
                ></textarea>

                <button onClick={addpricing} className="btn btn-dark mt-3 mb-3">
                  Add Pricing
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
