import api from "./index";  

// SignUp
export const registerUser = async (input) => {
  return api.post("/auth/register", input);
};

// SignIn //using Update profile photo
export const LoginUser = async (input) => {
  return api.post("/auth/login", input);
};


// Change Password
export const userPassword = async (input) => {
      const token = localStorage.getItem("token"); 
  return api.put("/auth/changepassword", input, {
    headers: {
      Authorization: `Bearer ${token}`, 
      "Content-Type": "application/json",
    },
  });
};


//Logout
export const logoutApi = async (input) => {
  const token = localStorage.getItem("token"); 
  return api.post("/auth/logout", input, {
    headers: {
      Authorization: `Bearer ${token}`, 
      "Content-Type": "application/json",
    },
  });
};


//Get Image
export const updateImage = async (data) => {
  const token = localStorage.getItem("token"); 
  return api.put("/auth/profile", data, {
    headers: {
      Authorization: `Bearer ${token}`, 
      "Content-Type": "application/json",
    },
  });
};


//Update Pofile
export const profileUpdate = async(data) =>{
    const token = localStorage.getItem("token"); 
  return api.put("/auth/profile", data, {
    headers: {
      Authorization: `Bearer ${token}`, 
      "Content-Type": "application/json",
    },
  });
}





// // auth.js
// import axios from "axios";

// //SignUp
// export const registerUser = async (input) => {
//   return axios.post("https://movie-handler-api.onrender.com/api/auth/register", input);
// };
    
// //SignIn
// export const LoginUser = async (input) =>{
//     return axios.post("https://movie-handler-api.onrender.com/api/auth/login", input);
// }
    
    
    
    // axios
    //   .post("https://movie-handler-api.onrender.com/api/auth/register", input)
    //   .then((response) => {
    //     console.log("API Response:", response.data);

    //     const { token, userDetails } = response.data;

    //     if (token) localStorage.setItem("token", token);
    //     if (userDetails?.userId)
    //       localStorage.setItem("userId", userDetails.userId);

    //     toast.success(response.data.message || "Registration Successful !!", {
    //       position: "top-right",
    //     });
    //     navigate("/dashboard");
    //   })
    //   .catch((error) => {
    //     console.error(error.response?.data || error);
    //     toast.error(error.response?.data?.message || "Registration failed!");
    //   })
    //   .finally(() => {
    //     setLoading(false);
    //   });