import React, { useState } from "react";
import toast from "react-hot-toast";
import { LoginUser } from "../api/auth";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [input, setInput] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const inputHandle = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const formFiled = async (e) => {
    e.preventDefault();

    // --- Validation ---
    if (!input.email) {
      toast.error("Email is required");
      return;
    }
    if (!isValidEmail(input.email)) {
      toast.error("Please enter a valid email");
      return;
    }
    if (!input.password) {
      toast.error("Password is required");
      return;
    }
    if (input.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      const response = await LoginUser(input);
      const token = response.data.token;
      const userId = response.data.data?._id;
      const userDetails = response.data.data;

      if (token) localStorage.setItem("token", token);
      if (userId) localStorage.setItem("userId", userId);
      if (userDetails) localStorage.setItem("userDetails", JSON.stringify(userDetails));

      toast.success(response.data.message || "Login Successful!", { position: "top-right" });
      navigate("/dashboard");
    } catch (error) {
      console.error(error.response?.data || error);
      toast.error(error.response?.data?.message || "Login failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="row d-flex justify-content-center mt-5">
        <div className="col-sm-12 col-md-8 col-lg-6 col-xl-5 border px-4 py-3 mt-5 rounded shadow-lg bg-body">
          <h2 className="text-danger text-center p-3">Login Page</h2>
          <form onSubmit={formFiled}>
            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input
                type="email"
                className="form-control"
                name="email"
                onChange={inputHandle}
                value={input.email}
                placeholder="Enter Email"
              />
            </div>

            <div className="mb-3 position-relative">
              <label className="form-label">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                onChange={inputHandle}
                className="form-control"
                name="password"
                value={input.password}
                placeholder="Enter Password"
              />
              <i
                className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"} position-absolute`}
                style={{ top: "38px", right: "10px", cursor: "pointer" }}
                onClick={() => setShowPassword(!showPassword)}
              ></i>
            </div>

            {loading ? (
              <div className="d-flex justify-content-center my-3">
                <div className="spinner-border text-info" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <button type="submit" className="btn btn-primary text-center px-5 my-3 offset-4">
                Login
              </button>
            )}
          </form>
          <p className="text-center py-3">
            If you are not registered, go to <Link to="/register">SignUp</Link> page.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
