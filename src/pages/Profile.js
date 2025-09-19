import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const Profile = () => {
  const userDetails = JSON.parse(localStorage.getItem("userDetails")) || {};

  const [showSidebar, setShowSidebar] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  // ✅ Responsive sidebar toggle
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
      if (window.innerWidth >= 768) {
        setShowSidebar(true);
      } else {
        setShowSidebar(false);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Header */}
      <Header toggleSidebar={() => setShowSidebar(!showSidebar)} />

      <div className="d-flex flex-grow-1" style={{ marginTop: "56px" }}>
        {/* Sidebar */}
        <Sidebar
          showSidebar={showSidebar}
          toggleSidebar={() => setShowSidebar(!showSidebar)}
        />

        {/* Profile Content */}
        <main
          className="flex-grow-1 p-4"
          style={{ marginLeft: isDesktop ? "220px" : "0" }}
        >
          <div className="container d-flex justify-content-center mt-5">
            <div className="col-lg-5 border rounded shadow-lg p-4 bg-body">
              <h3 className="text-danger text-center mb-4 p-3">Profile Page</h3>

              {/* Profile Info */}
              <div className="text-start">
                <div className="d-flex mb-3">
                  <strong className="me-2">Name:</strong>
                  <span>
                    {userDetails.name}
                  </span>
                </div>
                <div className="d-flex mb-3">
                  <strong className="me-2">Email:</strong>
                  <span>{userDetails.email}</span>
                </div>
                <div className="d-flex mb-3">
                  <strong className="me-2">Role:</strong>
                  <span>{userDetails.role}</span>
                </div>
                <div className="d-flex mb-3">
                  <strong className="me-2">dateOfBirth:</strong>
                  <span>{userDetails.dateOfBirth}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="d-flex justify-content-center mt-3">
                <Link to="/updateinfo" className="btn btn-outline-primary px-4">
                  Update Profile
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Profile;






























// import React from "react";
// import Header from "../components/Header";
// import Sidebar from "../components/Sidebar";
// import Footer from "../components/Footer";
// import { Link } from "react-router-dom";

// const Profile = () => {
//   const userDetails = JSON.parse(localStorage.getItem("userDetails")) || {};

//   return (
//     <>
//       <Header />
//       <div className="container-fluide">
//         <div className="row">
//           <div className="col-2">
//             <Sidebar />
//           </div>

//           <div className="col-10">
//             <div>
//               <div className="container">
//                 <div className="row d-flex justify-content-center p-4 ">
//                   <div className="col-5 border rounded shadow-lg p-3 mb-5 bg-body rounded">
//                     <h3 className="text-danger py-4">Profile Page</h3>
//                     <div className="text-center">
//                       <div class="d-flex flex-row bd-highlight mb-3">
//                         <div class="px-2 bd-highlight">Name</div>
//                         <div class="px-2 bd-highlight">:</div>
//                         <div class="px-2 bd-highlight">
//                           {userDetails.firstName} &nbsp;{" "}
//                           {userDetails.middleName} &nbsp; {userDetails.lastName}
//                         </div>
//                       </div>
//                       <div class="d-flex flex-row bd-highlight mb-3">
//                         <div class="px-2 bd-highlight">Email</div>
//                         <div class="px-2 bd-highlight">:</div>
//                         <div class="px-2 bd-highlight">{userDetails.email}</div>
//                       </div>
//                       <div class="d-flex flex-row bd-highlight mb-3">
//                         <div class="px-2 bd-highlight">Phone</div>
//                         <div class="px-2 bd-highlight">:</div>
//                         <div class="px-2 bd-highlight">
//                           {userDetails.phoneNumber}
//                         </div>
//                       </div>
//                       <div class="d-flex flex-row bd-highlight mb-3">
//                         <div class="px-2 bd-highlight">Address</div>
//                         <div class="px-2 bd-highlight">:</div>
//                         <div class="px-2 bd-highlight">
//                           {userDetails.gender}
//                         </div>
//                       </div>
//                     </div>
//                     <div class="d-flex gap-2">
//                       {/* <button
//                         type="button"
//                         class="btn btn-outline-primary px-3"
//                       >
//                         View
//                       </button> */}
//                       <Link
//                         to="/updateinfo"
//                         class="btn btn-outline-primary px-3"
//                       >
//                         Update
//                       </Link>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <Footer />
//         </div>
//       </div>
//     </>
//   );
// };

// export default Profile;
