import React from "react";
import { NavLink } from "react-router-dom";
// import "./allcss.css";

const Sidebar = ({ showSidebar, toggleSidebar }) => {
  return (
    <div
      className={`bg-secondary  text-white position-fixed h-100 sidebar p-3 ${
        showSidebar ? "d-block" : "d-none d-md-block"}`}
      style={{ width: "220px", top: "56px", left: 0, zIndex: 1000 }}>

      <div className="d-flex align-items-center mb-4">
        <span className="fs-5 fw-bold pt-5 px-3">Dashboard</span>
      </div>
      <hr />

      <ul className="nav nav-pills flex-column mb-auto">
        <li>
          <NavLink to="/dashboard"
            className={({ isActive }) => `nav-link text-white ${isActive ? "active bg-primary" : ""}`}
            onClick={toggleSidebar}>
            <i className="bi bi-speedometer2 me-2 pt-3"></i> Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/profile"
            className={({ isActive }) =>`nav-link text-white ${isActive ? "active bg-primary" : ""}`}
            onClick={toggleSidebar}>
            <i className="bi bi-person-circle me-2"></i>
            Profile Page
          </NavLink>
        </li>

        <li>
          <NavLink to="/addmovie"
            className={({ isActive }) =>`nav-link text-white ${isActive ? "active bg-primary" : ""}`}
            onClick={toggleSidebar}>
            <i className="bi bi-person-circle me-2"></i>
           Add Movies
          </NavLink>
        </li>

        <li>
          <NavLink to="/changepassword"
            className={({ isActive }) =>`nav-link text-white ${isActive ? "active bg-primary" : ""}`}
            onClick={toggleSidebar}>
            <i className="bi bi-key-fill me-2"></i>
            Change Password
          </NavLink>
        </li>
      </ul>

      <hr />
    </div>
  );
};

export default Sidebar;

















// import React from 'react';
// import "./allcss.css";
// import { NavLink } from 'react-router-dom';

// const Sidebar = () => {
//   return (
//     <div>
//       <div className="col-sm-2 col-md-2 col-lg-2 col-xl-2 d-flex flex-column flex-shrink-0 p-3 sidebar text-white vh-100" style={{ width: "250px" }}>
//         <a
//           href="/"
//           className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none"
//         >
//           <svg className="bi me-2" width="40" height="32">
//             <use xlinkHref="#bootstrap" />
//           </svg>
//           <span className="fs-5 mt-4">DashBoard</span>
//         </a>
//         <hr />
//         <ul className="nav nav-pills flex-column mb-auto">
//           {/* <li className="nav-item">
//             <NavLink to="/" className="nav-link sidebar-text">
//               <svg className="bi me-2" width="16" height="16">
//                 <use xlinkHref="#home" />
//               </svg>
//               Home
//             </NavLink>
//           </li> */}
//           <li>
//             <NavLink to="/dashboard" className="nav-link sidebar-text">
//               <svg className="bi me-2" width="16" height="16">
//                 <use xlinkHref="#speedometer2" />
//               </svg>
//               Dashboard
//             </NavLink>
//           </li>
//           <li>
//             <NavLink to="/profile" className="nav-link sidebar-text">
//               <svg className="bi me-2" width="16" height="16">
//                 <use xlinkHref="#table" />
//               </svg>
//               Profile Page
//             </NavLink>
//           </li>
//           <li>
//             <NavLink to="/Changepassword" className="nav-link sidebar-text">
//               <svg className="bi me-2" width="16" height="16">
//                 <use xlinkHref="#table" />
//               </svg>
//               Change Password
//             </NavLink>
//           </li>
//         </ul>
//         <hr />
//       </div>
//     </div>
//   )
// }

// export default Sidebar;




