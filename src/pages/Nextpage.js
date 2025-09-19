import axios from "axios";
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Nextpage = () => {
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [input, setInput] = useState({
    userId,
    firstName: "",
    middleName: "",
    lastName: "",
    username: "",
    dateOfBirth: "",
    gender: "",   
    address: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
  });

  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [isStateDisabled, setIsStateDisabled] = useState(true);
  const [isCityDisabled, setIsCityDisabled] = useState(true);

  // Fetch countries
  useEffect(() => {
    if (!token) return;
    axios
      .post(
        "https://amalgamateauthenticationapi.azurewebsites.net/api/Countries/get-all-countries",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        const countriesArray = Array.isArray(res.data)
          ? res.data
          : res.data?.data || [];
        setCountries(countriesArray);
      })
      .catch((err) => {
        console.error("Failed to load countries:", err.response || err);
        toast.error("Failed to load countries");
      });
  }, [token]);

  // Handle input change
  const inputHandle = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };

  // Handle country change
  const handleCountryChange = (e) => {
    const countryName = e.target.value.trim();
    setInput((prev) => ({ ...prev, country: countryName, state: "", city: "" }));
    setStates([]);
    setCities([]);
    setIsStateDisabled(true);
    setIsCityDisabled(true);

    if (!countryName) return;

    axios
      .get(
        `https://amalgamateauthenticationapi.azurewebsites.net/api/Countries/get-state?countryName=${encodeURIComponent(
          countryName
        )}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        const statesArray = res.data?.state || [];
        setStates(statesArray);
        setIsStateDisabled(false);
      })
      .catch((err) => {
        console.error("Failed to load states:", err.response || err);
        toast.error("Failed to load states");
      });
  };

  // Handle state change
  const handleStateChange = (e) => {
    const stateName = e.target.value.trim();
    const countryName = input.country.trim();
    setInput((prev) => ({ ...prev, state: stateName, city: "" }));
    setCities([]);
    setIsCityDisabled(true);

    if (!stateName || !countryName) return;

    axios
      .post(
        "https://amalgamateauthenticationapi.azurewebsites.net/api/Countries/get-cities-in-a-state",
        { State: stateName, Country: countryName },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        const citiesArray = Array.isArray(res.data?.cities)
          ? res.data.cities
          : [];
        setCities(citiesArray);
        setIsCityDisabled(citiesArray.length === 0);
      })
      .catch((err) => {
        console.error("Failed to load cities:", err.response || err);
        setCities([]);
        setIsCityDisabled(true);
        toast.error("Failed to load cities");
      });
  };

  // Submit
  const formFiled = (e) => {
    e.preventDefault();
    if (!token) {
      toast.error("You are not logged in!");
      navigate("/login");
      return;
    }

    axios
      .put(
        "https://amalgamateauthenticationapi.azurewebsites.net/api/Account/update-user",
        input,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }

        if (response.data.userDetails) {
          localStorage.setItem(
            "userDetails",
            JSON.stringify(response.data.userDetails)
          );
        }

        navigate("/dashboard");
        toast.success(response.data.message || "Update Successful!", {
          position: "top-right",
        });
      })
      .catch((error) => {
        console.error(error.response?.data || error);
        if (error.response?.status === 401) {
          toast.error("Session expired. Please log in again!");
          navigate("/login");
        } else {
          toast.error(error.response?.data?.message || "Update failed!");
        }
      });
  };

  return (
    <div className="container">
      <div className="row d-flex justify-content-center mt-5">
        <div className="col-9 border px-4 py-3 mt-2 rounded shadow-lg bg-body">
          <h2 className="text-danger text-center p-3">Next Page</h2>
          <form onSubmit={formFiled}>
            {/* Names */}
            <div className="mb-3 row g-3">
              <div className="col">
                <label className="form-label">First Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="firstName"
                  value={input.firstName}
                  onChange={inputHandle}
                />
              </div>
              <div className="col">
                <label className="form-label">Middle Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="middleName"
                  value={input.middleName}
                  onChange={inputHandle}
                />
              </div>
              <div className="col">
                <label className="form-label">Last Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="lastName"
                  value={input.lastName}
                  onChange={inputHandle}
                />
              </div>
            </div>

            {/* Username, DOB, Gender */}
            <div className="mb-3 row g-3">
              <div className="col">
                <label className="form-label">User Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="username"
                  value={input.username}
                  onChange={inputHandle}
                />
              </div>
              <div className="col">
                <label className="form-label">Date Of Birth</label>
                <input
                  type="date"
                  className="form-control"
                  name="dateOfBirth"
                  value={input.dateOfBirth}
                  onChange={inputHandle}
                />
              </div>
              <div className="col">
                <label className="form-label">Gender</label>
                <select
                  name="gender"  // ✅ fixed lowercase
                  value={input.gender}
                  onChange={inputHandle}
                  className="form-select"
                >
                  <option value="" disabled>
                    Choose Gender
                  </option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Non Binary">Other</option>
                </select>
              </div>
            </div>

            {/* Address, Country, State */}
            <div className="mb-3 row g-3">
              <div className="col">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  name="address"
                  className="form-control"
                  value={input.address}
                  onChange={inputHandle}
                />
              </div>
              <div className="col">
                <label className="form-label">Country</label>
                <select
                  name="country"
                  value={input.country}
                  onChange={handleCountryChange}
                  className="form-select"
                >
                  <option value="">Choose Country</option>
                  {countries.map((c, i) => (
                    <option key={`country-${i}`} value={c.label || c.name}>
                      {c.label || c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col">
                <label className="form-label">State</label>
                <select
                  name="state"
                  value={input.state}
                  onChange={handleStateChange}
                  className="form-select"
                  disabled={isStateDisabled}
                >
                  <option value="">Choose State</option>
                  {states.map((s, i) => (
                    <option key={`state-${i}`} value={s.value || s.name}>
                      {s.label || s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* City, Zipcode */}
            <div className="mb-2 row g-2">
              <div className="col">
                <label className="form-label">City</label>
                <select
                  name="city"
                  value={input.city}
                  onChange={inputHandle}
                  className="form-select"
                  disabled={isCityDisabled}
                >
                  <option value="">Choose City</option>
                  {Array.isArray(cities) &&
                    cities.map((c, i) => (
                      <option key={`city-${i}`} value={c.value || c.name}>
                        {c.label || c.name}
                      </option>
                    ))}
                </select>
              </div>
              <div className="col">
                <label className="form-label">Zip Code</label>
                <input
                  type="text"
                  className="form-control"
                  name="zipcode"
                  value={input.zipcode}
                  onChange={inputHandle}
                />
              </div>
            </div>

            <div className="text-center">
              <button type="submit" className="btn btn-primary px-5 mt-4">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Nextpage;


































// import axios from "axios";
// import React, { useState } from "react";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";

// const Nextpage = () => {
//   const userId = localStorage.getItem("userId");

//   const [input, setInput] = useState({
//     userId: userId,
//     firstName: "",
//     middleName: "",
//     lastName: "",
//     username: "",
//     dateOfBirth: "",
//     gender: "",
//     address: "",
//     city: "",
//     state: "",
//     zipcode: "",
//     country: "",
//   });

//   const navigate = useNavigate();

//   const inputHandle = (e) => {
//     const { name, value } = e.target;
//     setInput({ ...input, [name]: value });
//   };

//   const formFiled = (e) => {
//     e.preventDefault();

//     const token = localStorage.getItem("token");
//     if (!token) {
//       toast.error("You are not logged in!");
//       navigate("/login");
//       return;
//     }

//     axios.put("https://amalgamateauthenticationapi.azurewebsites.net/api/Account/update-user",input,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         }
//       )
//       .then((response) => {
//         if (response.data.token) {
//           localStorage.setItem("token", response.data.token);
//         }

//         if (response.data.userDetails) {
//           localStorage.setItem("userDetails",JSON.stringify(response.data.userDetails));
//         }

//         toast.success(response.data.message || "Update Successful!", {
//           position: "top-right",
//         });
//         navigate("/dashboard");
//       })
//       .catch((error) => {
//         console.error(error.response?.data || error);
//         if (error.response?.status === 401) {
//           toast.error("Session expired. Please log in again!");
//           navigate("/login");
//         } else {
//           toast.error(error.response?.data?.message || "Update failed!");
//         }
//       });
//   };

//   return (
//     <div className="container">
//       <div className="row d-flex justify-content-center mt-5">
//         <div className="col-9 border px-4 py-3 mt-2 rounded shadow-lg bg-body">
//           <h2 className="text-danger text-center p-3">Next Page</h2>
//           <form onSubmit={formFiled}>
//             <div className="mb-3 row g-3">
//               <div className="col">
//                 <label className="form-label">First Name</label>
//                 <input type="text" className="form-control" name="firstName" onChange={inputHandle} placeholder="First Name"/>
//               </div>
//               <div className="col">
//                 <label className="form-label">Middle Name</label>
//                 <input type="text" className="form-control" name="middleName" onChange={inputHandle} placeholder="Middle Name"/>
//               </div>
//               <div className="col">
//                 <label className="form-label">Last Name</label>
//                 <input type="text" className="form-control" name="lastName" onChange={inputHandle} placeholder="Last Name"/>
//               </div>
//             </div>

//             <div className="mb-3 row g-3">
//               <div className="col">
//                 <label className="form-label">User Name</label>
//                 <input type="text" className="form-control" name="username" onChange={inputHandle} placeholder="User Name"/>
//               </div>
//               <div className="col">
//                 <label className="form-label">Date Of Birth</label>
//                 <input type="datetime-local" className="form-control" name="dateOfBirth" onChange={inputHandle}/>
//               </div>
//               <div className="col">
//                 <label className="form-label">Gender</label>
//                 <select name="gender" value={input.gender} onChange={inputHandle} className="form-select">
//                   <option value="" disabled>Choose Gender</option>
//                   <option value="Male">Male</option>
//                   <option value="Female">Female</option>
//                   <option value="Other">Other</option>
//                 </select>
//               </div>
//             </div>

//             <div className="mb-3 row g-3">
//               <div className="col">
//                 <label className="form-label">Address</label>
//                 <input type="text" name="address" className="form-control" onChange={inputHandle} />
//               </div>
//               <div className="col">
//                 <label className="form-label">Country</label>
//                 <input type="text" className="form-control" name="country" placeholder="Country" onChange={inputHandle} />
//               </div>
//               <div className="col">
//                 <label className="form-label">State</label>
//                 <input type="text" className="form-control" name="state" placeholder="State" onChange={inputHandle}/>
//               </div>
//             </div>

//             <div className="mb-2 row g-2">
//               <div className="col">
//                 <label className="form-label">City</label>
//                 <input type="text" name="city" className="form-control" placeholder="Enter City Name" onChange={inputHandle}/>
//               </div>
//               <div className="col">
//                 <label className="form-label">Zip Code</label>
//                 <input type="text" className="form-control" name="zipcode" placeholder="Enter Zip Code" onChange={inputHandle} />
//               </div>
//             </div>

//             <div className="text-center">
//               <button type="submit" className="btn btn-primary px-5 mt-4">
//                 Submit
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Nextpage;
