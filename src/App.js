import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "./components";
import About from "./components/about";
import Class from "./components/class";
import Contact from "./components/contact";
import Signup from "./components/signup";
import Login from "./components/login";
import Workout from "./components/workout";
import Diet from "./components/diet";
import Admin from "./components/Dashboard/admin";
import SignupData from "./components/Dashboard/signupdata";
import Workoutdata from "./components/Dashboard/workoutdata";
import Dietdata from "./components/Dashboard/dietdata";
import Blog from "./components/blog";
import MemberShip from "./components/membership";
import MemberDetails from "./components/Dashboard/memberdetails";
import Pricing from "./components/Dashboard/pricing";
import PricingDetails from "./components/Dashboard/pricingdetails";
import Addexpert from "./components/Dashboard/expert";
import Expertdetails from "./components/Dashboard/expertdetails";
import BMI from "./components/bmi";
import BMIDetails from "./components/Dashboard/bmidetails";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/class" element={<Class />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/membership" element={<MemberShip />} />
        <Route path="/signupdata" element={<SignupData />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/workout" element={<PrivateRoute component={Workout} />} />
        <Route path="/diet" element={<PrivateRoute component={Diet} />} />
        <Route path="/admin" element={<PrivateRoute component={Admin} />} />
        <Route path="/workoutdata" element={<PrivateRoute component={Workoutdata} />} />
        <Route path="/dietdata" element={<PrivateRoute component={Dietdata} />} />
        <Route path="/membershipdetails" element={<PrivateRoute component={MemberDetails} />} />
        <Route path="/addpricing" element={<PrivateRoute component={Pricing} />} />
        <Route path="/viewpricing" element={<PrivateRoute component={PricingDetails} />} />
        <Route path="/addexpert" element={<PrivateRoute component={Addexpert} />} />
        <Route path="/expertdetails" element={<PrivateRoute component={Expertdetails} />} />
        <Route path="/bmidetails" element={<PrivateRoute component={BMIDetails} />} />
      </Routes>
    </div>
  );
}

export default App;
