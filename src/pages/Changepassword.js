import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import toast from "react-hot-toast";
import { userPassword } from "../api/auth";

const Changepassword = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showcurrentPassword, setShowcurrentPassword] = useState(false);

  const [input, setInput] = useState({
    userId: userId,
    currentPassword: "",
    newPassword: "",
    confirm_password: "",
  });

  const [showSidebar, setShowSidebar] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
      setShowSidebar(window.innerWidth >= 768);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const submitForm = async (e) => {
    e.preventDefault();

    if (input.newPassword !== input.confirm_password) {
      toast.error("New password and confirm password do not match", {
        position: "top-right",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await userPassword(input);
      const token = response.data.token;
      const userId = response.data.data?._id;
      const userDetails = response.data.data;

      if (token) localStorage.setItem("token", token);
      if (userId) localStorage.setItem("userId", userId);
      if (userDetails) localStorage.setItem("userDetails", JSON.stringify(userDetails));

      toast.success(response.data.message || "Password changed successfully!", {
        position: "top-right",
      });
      navigate("/dashboard");
    } catch (error) {
      console.error(error.response?.data || error);
      toast.error(error.response?.data?.message || "Fill Correct Details!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header toggleSidebar={() => setShowSidebar(!showSidebar)} />
      <div className="d-flex flex-grow-1" style={{ marginTop: "56px" }}>
        <Sidebar showSidebar={showSidebar} toggleSidebar={() => setShowSidebar(!showSidebar)} />
        <main className="flex-grow-1 p-4" style={{ marginLeft: isDesktop ? "220px" : "0" }}>
          <div className="container d-flex justify-content-center mt-5">
            <div className="col-lg-6 col-md-8 border rounded shadow-lg p-4 bg-body">
              <h3 className="text-danger text-center mb-4">Change Password</h3>
              <form onSubmit={submitForm}>

                {/* Current Password */}
                <div className="mb-3">
                  <label className="form-label">Current Password</label>
                  <div className="position-relative">
                    <input
                      type={showcurrentPassword ? "text" : "password"}
                      placeholder="Enter Current Password"
                      name="currentPassword"
                      value={input.currentPassword}
                      onChange={handleInput}
                      className="form-control"
                      required
                    />
                    <span
                      className="position-absolute top-50 end-0 translate-middle-y me-3"
                      style={{ cursor: "pointer" }}
                      onClick={() => setShowcurrentPassword(!showcurrentPassword)}
                    >
                      <i className={`fa-regular ${showcurrentPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                    </span>
                  </div>
                  <small className="text-muted">Enter your current password.</small>
                </div>

                {/* New Password */}
                <div className="mb-3">
                  <label className="form-label">New Password</label>
                  <div className="position-relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter New Password"
                      name="newPassword"
                      value={input.newPassword}
                      onChange={handleInput}
                      className="form-control"
                      required
                    />
                    <span
                      className="position-absolute top-50 end-0 translate-middle-y me-3"
                      style={{ cursor: "pointer" }}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <i className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                    </span>
                  </div>
                  <small className="text-muted">Your new password must be at least 6 characters.</small>
                </div>

                {/* Confirm Password */}
                <div className="mb-3">
                  <label className="form-label">Confirm Password</label>
                  <input
                    type="password"
                    placeholder="Enter Confirm Password"
                    name="confirm_password"
                    value={input.confirm_password}
                    onChange={handleInput}
                    className="form-control"
                    required
                  />
                </div>

                {/* Submit */}
                {loading ? (
                  <div className="d-flex justify-content-center my-3">
                    <div className="spinner-border text-info" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="btn btn-outline-primary text-center px-5 my-3 offset-4"
                  >
                    Change Password
                  </button>
                )}
              </form>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Changepassword;










  //   axios.post("https://amalgamateauthenticationapi.azurewebsites.net/api/Account/change-password",input,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       })
  //     .then((response) => {
  //       toast.success(response.data.message || "Password changed successfully!");
  //       setInput({
  //         currentPassword: "",
  //         newPassword: "",
  //         confirm_password: "",
  //       });
  //     })
  //     .catch((error) => {
  //       toast.error(error.response?.data?.message || "Password change failed");
  //       console.error(error);
  //     })
  //      .finally(() => {
  //   setLoading(false); // hide loader
  // });










// import React, { useState } from "react";
// import Header from "../components/Header";
// import Sidebar from "../components/Sidebar";
// import Footer from "../components/Footer";
// import axios from "axios";
// import toast from "react-hot-toast";

// const Changepassword = () => {
//   const userId = localStorage.getItem("userId");
//   const token = localStorage.getItem("token");

//   const [showPassword, setShowPassword] = useState(false);
//   const [showcurrentPassword, setShowcurrentPassword] = useState(false);

//   const [input, setInput] = useState({
//     userId: userId,
//     currentPassword: "",
//     newPassword: "",
//     confirm_password: "",
//   });

//   const handleInput = (e) => {
//     const { name, value } = e.target;
//     setInput({ ...input, [name]: value });
//   };

//   const submitForm = (e) => {
//     e.preventDefault();

//     if (input.newPassword !== input.confirm_password) {
//       toast.error("New password and confirm password do not match", { position: "top-right" });
//       return;
//     }

//     axios
//       .post(
//         "https://amalgamateauthenticationapi.azurewebsites.net/api/Account/change-password",
//         input,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       )
//       .then((response) => {
//         toast.success(response.data.message || "Password changed successfully!");
//         setInput({
//           currentPassword: "",
//           newPassword: "",
//           confirm_password: "",
//         });
//       })
//       .catch((error) => {
//         toast.error(error.response?.data?.message || "Password change failed");
//         console.error(error);
//       });
//   };

//   return (
//     <>
//       <Header />
//       <div className="container-fluid">
//         <div className="row">
//           <div className="col-2">
//             <Sidebar />
//           </div>

//           <div className="col-10">
//             <div className="container">
//               <div className="row d-flex justify-content-center p-4">
//                 <div className="col-5 border rounded shadow-lg py-3 px-5 mb-5 bg-body rounded">
//                   <h3 className="text-danger py-4">Change Password</h3>
//                   <form onSubmit={submitForm}>
//                     <div className="mb-3">
//                       <label className="form-label">Current Password</label>
//                       <div className="position-relative">
//                         <input
//                           type={showcurrentPassword ? "text" : "password"}
//                           placeholder="Enter Current Password"
//                           name="currentPassword"
//                           value={input.currentPassword}
//                           onChange={handleInput}
//                           className="form-control"
//                         />
//                         <span
//                           className="position-absolute top-50 end-0 translate-middle-y me-3"
//                           style={{ cursor: "pointer" }}
//                           onClick={() => setShowcurrentPassword(!showcurrentPassword)}
//                         >
//                           <i className={`fa-regular ${showcurrentPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
//                         </span>
//                       </div>
//                     </div>

//                     <div className="mb-3">
//                       <label className="form-label">New Password</label>
//                       <div className="position-relative">
//                         <input
//                           type={showPassword ? "text" : "password"}
//                           placeholder="Enter New Password"
//                           name="newPassword"
//                           value={input.newPassword}
//                           onChange={handleInput}
//                           className="form-control"
//                         />
//                         <span
//                           className="position-absolute top-50 end-0 translate-middle-y me-3"
//                           style={{ cursor: "pointer" }}
//                           onClick={() => setShowPassword(!showPassword)}
//                         >
//                           <i className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
//                         </span>
//                       </div>
//                     </div>

//                     <div className="mb-3">
//                       <label className="form-label">Confirm Password</label>
//                       <input
//                         type="password"
//                         placeholder="Enter Confirm Password"
//                         name="confirm_password"
//                         value={input.confirm_password}
//                         onChange={handleInput}
//                         className="form-control"
//                       />
//                     </div>

//                     <button type="submit" className="btn btn-outline-primary">
//                       Change Password
//                     </button>
//                   </form>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default Changepassword;
