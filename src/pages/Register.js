import { registerUser } from "../api/auth";   
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import React, { useState } from "react";
import { validateRegister } from "./validation";

const Register = () => {
  const [input, setInput] = useState({ name: "", email: "", password: "", role: "", phoneNumber: "", dateOfBirth: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const inputHandle = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
    setErrors({ ...errors, [name]: "" }); // clear error on typing
  };

  const formFiled = async (e) => {
    e.preventDefault();

    const { isValid, newErrors } = validateRegister(input);
    if (!isValid) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await registerUser(input);
      const token = response.data.token;
      const userId = response.data.data?._id;
      const userDetails = response.data.data;

      if (token) localStorage.setItem("token", token);
      if (userId) localStorage.setItem("userId", userId);
      if (userDetails) localStorage.setItem("userDetails", JSON.stringify(userDetails));

      toast.success(response.data.message || "Registration Successful!");
      navigate("/dashboard");
    } catch (error) {
      console.error(error.response?.data || error);
      toast.error(error.response?.data?.message || "Registration failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="row d-flex justify-content-center mt-5">
        <div className="col-sm-12 col-md-8 col-lg-6 col-xl-5 border px-4 py-3 mt-5 rounded shadow-lg p-3 mb-5 bg-body">
          <h2 className="text-danger text-center p-3">Registration Page</h2>
          <form onSubmit={formFiled}>
            {/* Name */}
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                value={input.name}
                onChange={inputHandle}
                name="name"
                className="form-control"
                placeholder="Enter Your Name"
              />
              {errors.name && <small className="text-danger">{errors.name}</small>}
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input
                type="email"
                value={input.email}
                onChange={inputHandle}
                name="email"
                className="form-control"
                placeholder="Enter Email Address"
              />
              {errors.email && <small className="text-danger">{errors.email}</small>}
            </div>

            {/* Password */}
            <div className="mb-3 position-relative">
              <label className="form-label">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                value={input.password}
                onChange={inputHandle}
                name="password"
                className="form-control"
                placeholder="Enter Password"
              />
              <i
                className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"} position-absolute`}
                style={{ top: "38px", right: "10px", cursor: "pointer" }}
                onClick={() => setShowPassword(!showPassword)}
              ></i>
              {errors.password && <small className="text-danger">{errors.password}</small>}
            </div>

            {/* Role */}
            <div className="mb-3">
              <label className="form-label">Role</label>
              <input
                type="text"
                value={input.role}
                onChange={inputHandle}
                name="role"
                className="form-control"
                placeholder="Enter Your Role"
              />
              {errors.role && <small className="text-danger">{errors.role}</small>}
            </div>

            {/* Phone Number */}
            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <input
                type="text"
                value={input.phoneNumber}
                onChange={inputHandle}
                name="phoneNumber"
                className="form-control"
                placeholder="Enter Phone Number"
              />
              {errors.phoneNumber && <small className="text-danger">{errors.phoneNumber}</small>}
            </div>

            {/* Date of Birth */}
            <div className="mb-3">
              <label className="form-label">Date Of Birth</label>
              <input
                type="date"
                value={input.dateOfBirth}
                onChange={inputHandle}
                name="dateOfBirth"
                className="form-control"
              />
              {errors.dateOfBirth && <small className="text-danger">{errors.dateOfBirth}</small>}
            </div>

            {/* Submit */}
            {loading ? (
              <div className="d-flex justify-content-center my-3">
                <div className="spinner-border text-info" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <button type="submit" className="btn btn-primary text-center px-5 my-3 offset-4">
                Next
              </button>
            )}
          </form>
          <p className="text-center py-3">
            Already registered? Go to <Link to="/">SignIn</Link> page.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;





















// import { registerUser } from "../api/auth";   
// import toast from "react-hot-toast";
// import { useNavigate, Link } from "react-router-dom";
// import React, { useState } from "react";
// import { validateRegister } from "../utils/validation";

// const Register = () => {
//   const [input, setInput] = useState({ name: "", email: "", password: "", role: "", phoneNumber: "", dateOfBirth: "" });
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const navigate = useNavigate();

//   const inputHandle = (e) => {
//     const { name, value } = e.target;
//     setInput({ ...input, [name]: value });
//   };

//   const formFiled = async (e) => {
//     e.preventDefault();
//     setLoading(true);
// try {
//   const response = await registerUser(input);
//  // console.log("API Response:", response.data); // Debug

//   const token = response.data.token;
//   const userId = response.data.data?._id;
//   const userDetails = response.data.data;
//   //console.log(userDetails);

//   if (token) localStorage.setItem("token", token);
//   if (userId) localStorage.setItem("userId", userId);
//     if (userDetails) localStorage.setItem("userDetails", JSON.stringify(userDetails));

//   toast.success(response.data.message || "Registration Successful !!");
//   navigate("/dashboard");
// } catch (error) {
//   console.error(error.response?.data || error);
//   toast.error(error.response?.data?.message || "Registration failed!");
// } finally {
//   setLoading(false);
// }
//   };

//   return (
//     <div className="container">
//           <div className="row d-flex justify-content-center mt-5">
//             <div className="col-sm-12 col-md-8 col-lg-6 col-xl-5 border px-4 py-3 mt-5 rounded shadow-lg p-3 mb-5 bg-body">
//               <h2 className="text-danger text-center p-3">Registration Page</h2>
//               <form onSubmit={formFiled}>
//                 <div className="mb-3">
//                   <label className="form-label">Name</label>
//                   <input
//                      type="text" value={input.name}
//                      onChange={inputHandle}
//                      name="name"
//                      className="form-control"
//                      placeholder="Enter Your Name"
//                     />
//                </div>

//                   <div className="mb-3">
//                     <label htmlFor="Email" className="form-label">
//                       Email address
//                     </label>
//                     <input
//                       type="email"
//                       onChange={inputHandle}  value={input.email}
//                       className="form-control"
//                       name="email"
//                    placeholder="Enter Email Address"
//                  />
//                </div>

//                 <div className="mb-3 position-relative">
//                   <label htmlFor="Password" className="form-label">
//                     Password
//                   </label>
//                   <input value={input.password}
//                     type={showPassword ? "text" : "password"}
//                     onChange={inputHandle}
//                     className="form-control"
//                     name="password"
//                     placeholder="Enter Password"            
//                   />
//                    <i
//                      className={`fa-regular ${
//                        showPassword ? "fa-eye-slash" : "fa-eye"
//                      } position-absolute`}
//                      style={{ top: "38px", right: "10px", cursor: "pointer" }}
//                      onClick={() => setShowPassword(!showPassword)}
//                    ></i>
//                  </div>

//                <div className="mb-3">
//                  <label className="form-label">Role</label>
//                  <input
//                    type="text" value={input.role}
//                    onChange={inputHandle}
//                    name="role"
//                    className="form-control"
//                    placeholder="Enter Your Role"              
//                  />
//                </div>

//                <div className="mb-3">
//                  <label className="form-label">Phone Number</label>
//                  <input
//                    type="text" value={input.phoneNumber}
//                    onChange={inputHandle}
//                    name="phoneNumber"
//                    className="form-control"
//                    placeholder="Enter Phone Number"              
//                  />
//                </div>

//                 <div className="mb-3">
//                   <label className="form-label">Date Of Birth</label>
//                   <input
//                     type="date" value={input.dateOfBirth}
//                     onChange={inputHandle}
//                     name="dateOfBirth"
//                     className="form-control"              
//               />
//             </div>

//             {loading ? (
//               <div className="d-flex justify-content-center my-3">
//                 <div className="spinner-border text-info" role="status">
//                   <span className="visually-hidden">Loading...</span>
//                 </div>
//               </div>
//             ) : (
//               <button
//                 type="submit"
//                 className="btn btn-primary text-center px-5 my-3 offset-4"
//               >
//                 Next
//               </button>
//             )}
//           </form>
//           <p className="text-center py-3">
//             If you are not registered, go to <Link to="/">SignIn</Link> page.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;














// import axios from "axios";
// import React, { useState } from "react";
// import toast from "react-hot-toast";
// import { Link, useNavigate } from "react-router-dom";

// const Register = () => {
//   const [input, setInput] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "",
//     phoneNumber: "",
//     dateOfBirth: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const navigate = useNavigate();

//   const inputHandle = (e) => {
//     const { name, value } = e.target;
//     setInput({ ...input, [name]: value });
//   };

//   const formFiled = (e) => {
//     e.preventDefault();
//     setLoading(true);


//     axios
//       .post("https://movie-handler-api.onrender.com/api/auth/register", input)
//       .then((response) => {
//         console.log("API Response:", response.data);

//         const { token, userDetails } = response.data;

//         if (token) localStorage.setItem("token", token);
//         if (userDetails?.userId)
//           localStorage.setItem("userId", userDetails.userId);

//         toast.success(response.data.message || "Registration Successful !!", {
//           position: "top-right",
//         });
//         navigate("/dashboard");
//       })
//       .catch((error) => {
//         console.error(error.response?.data || error);
//         toast.error(error.response?.data?.message || "Registration failed!");
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   };

//   return (
//     <div className="container">
//       <div className="row d-flex justify-content-center mt-5">
//         <div className="col-sm-12 col-md-8 col-lg-6 col-xl-5 border px-4 py-3 mt-5 rounded shadow-lg p-3 mb-5 bg-body">
//           <h2 className="text-danger text-center p-3">Registration Page</h2>
//           <form onSubmit={formFiled}>
//             <div className="mb-3">
//               <label className="form-label">Name</label>
//               <input
//                 type="text" value={input.name}
//                 onChange={inputHandle}
//                 name="name"
//                 className="form-control"
//                 placeholder="Enter Your Name"
                
//               />
//             </div>

//             <div className="mb-3">
//               <label htmlFor="Email" className="form-label">
//                 Email address
//               </label>
//               <input
//                 type="email"
//                 onChange={inputHandle}  value={input.email}
//                 className="form-control"
//                 name="email"
//                 placeholder="Enter Email Address"
                
//               />
//             </div>

//             <div className="mb-3 position-relative">
//               <label htmlFor="Password" className="form-label">
//                 Password
//               </label>
//               <input value={input.password}
//                 type={showPassword ? "text" : "password"}
//                 onChange={inputHandle}
//                 className="form-control"
//                 name="password"
//                 placeholder="Enter Password"
                
//               />
//               <i
//                 className={`fa-regular ${
//                   showPassword ? "fa-eye-slash" : "fa-eye"
//                 } position-absolute`}
//                 style={{ top: "38px", right: "10px", cursor: "pointer" }}
//                 onClick={() => setShowPassword(!showPassword)}
//               ></i>
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Role</label>
//               <input
//                 type="text" value={input.role}
//                 onChange={inputHandle}
//                 name="role"
//                 className="form-control"
//                 placeholder="Enter Your Role"
                
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Phone Number</label>
//               <input
//                 type="text" value={input.phoneNumber}
//                 onChange={inputHandle}
//                 name="phoneNumber"
//                 className="form-control"
//                 placeholder="Enter Phone Number"
                
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Date Of Birth</label>
//               <input
//                 type="date" value={input.dateOfBirth}
//                 onChange={inputHandle}
//                 name="dateOfBirth"
//                 className="form-control"
                
//               />
//             </div>

//             {loading ? (
//               <div className="d-flex justify-content-center my-3">
//                 <div className="spinner-border text-info" role="status">
//                   <span className="visually-hidden">Loading...</span>
//                 </div>
//               </div>
//             ) : (
//               <button
//                 type="submit"
//                 className="btn btn-primary text-center px-5 my-3 offset-4"
//               >
//                 Next
//               </button>
//             )}
//           </form>
//           <p className="text-center py-3">
//             If you are not registered, go to <Link to="/">SignIn</Link> page.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;
