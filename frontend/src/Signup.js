import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import axios from "axios";
import './App.css'; 
import Validation from "./SignupValidation";  

function Signup() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    tip_utilizator: "", 
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate(); 

  const handleInput = (event) => {
    setValues((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const err = Validation(values); 
    setErrors(err);

    if (!err.name && !err.email && !err.password) {
      axios
        .post("http://localhost:8081/signup-submit-data", values)
        .then((res) => {
          alert("Signup successful!");
          navigate("/");  
        })
        .catch((err) => {
          console.error("Error during signup:", err);
          alert("An error occurred while signing up. Please try again.");
        });
    }
  };

  const handleLoginRedirect = () => {
    navigate("/");  
  };

  return (
    <div className="signup-page">
      <div className="bg-white p-3 rounded w-25">
        <h2>Sign-Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name">
              <strong>Name</strong>
            </label>
            <input
              type="text"
              placeholder="Enter Name"
              name="name"
              onChange={handleInput}
              value={values.name}
              className="form-control rounded-0"
            />
            {errors.name && <span className="text-danger">{errors.name}</span>}
          </div>
          <div className="mb-3">
            <label htmlFor="email">
              <strong>Email</strong>
            </label>
            <input
              type="email"
              placeholder="Enter Email"
              name="email"
              onChange={handleInput}
              value={values.email}
              className="form-control rounded-0"
            />
            {errors.email && <span className="text-danger">{errors.email}</span>}
          </div>
          <div className="mb-3">
            <label htmlFor="password">
              <strong>Password</strong>
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              name="password"
              onChange={handleInput}
              value={values.password}
              className="form-control rounded-0"
            />
            {errors.password && <span className="text-danger">{errors.password}</span>}
          </div>

          <button type="submit" className="login-btn">Sign up</button>
          
          <p>I agree to the Terms of Use and Privacy Statement</p>
          
          <button type="button" onClick={handleLoginRedirect} className="create-account-btn">
            Already have an account? Log in
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
