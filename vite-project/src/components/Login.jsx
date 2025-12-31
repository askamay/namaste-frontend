import axios from "axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [checkLogin, setCheckLogin] = useState(true);
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true }
      );
      console.log(res.data.data);
      dispatch(addUser(res.data.data));
      return navigate("/");
    } catch (err) {
      setError(err.response.data.message || "Invalid Credentials!!!");
      console.log(err);
    }
  };

  const handleSignUp = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, emailId, password },
        { withCredentials: true }
      );
      dispatch(addUser(res.data.data));
      return navigate("/profile")
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="flex justify-center my-5">
      <div className="card bg-base-300 w-96 shadow-sm">
        <div className="card-body">
          <h2 className="card-title justify-center text-xl">
            {checkLogin ? "Login!" : "Sign Up"}
          </h2>
          {checkLogin ? (
            <div>
              <fieldset className="fieldset my-2">
                <legend className="fieldset-legend text-lg">Email ID</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  value={emailId}
                  onChange={(e) => setEmailId(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset my-2">
                <legend className="fieldset-legend text-lg">Password</legend>
                <input
                  type="password"
                  className="input"
                  placeholder="Type here"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </fieldset>
            </div>
          ) : (
            <div>
              <fieldset className="fieldset my-2">
                <legend className="fieldset-legend text-lg">First Name</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset my-2">
                <legend className="fieldset-legend text-lg">Last Name</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-lg">Email ID</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  value={emailId}
                  onChange={(e) => setEmailId(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset my-2">
                <legend className="fieldset-legend text-lg">Password</legend>
                <input
                  type="password"
                  className="input"
                  placeholder="Type here"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </fieldset>
            </div>
          )}
          <p
            className="cursor-pointer"
            onClick={() => setCheckLogin(!checkLogin)}
          >
            {checkLogin
              ? "New User? Register"
              : "Already have an Account? Log In"}
          </p>
          <div className="card-actions justify-center">
            <p className="text-red-500">{error}</p>
            <button className="btn btn-primary text-lg" onClick={checkLogin ? handleLogin : handleSignUp}>
              {checkLogin ? "Login" : "Sign Up"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
