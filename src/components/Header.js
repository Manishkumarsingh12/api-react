import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { updateImage } from "../api/auth"; 
import { logoutApi } from "../api/auth";

const Header = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const getAvatar = (user) => {
  if (!user) return "/assets/image.png";
  if (user.avatar?.startsWith("data:image")) return user.avatar; 
  if (user.avatar) return `data:image/png;base64,${user.avatar}`;
  return "/assets/image.png";
};


  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("userDetails")) || {}
  );
  const [avatar, setAvatar] = useState(getAvatar(user));

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("userDetails"));
    if (storedUser) {
      setUser(storedUser);
      setAvatar(getAvatar(storedUser));
    }
  }, []);

  const handleLogout = async () => {
    try {
        const result = await logoutApi();
      localStorage.clear();
      toast.success("Logout Successful !!");
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err.response?.data || err.message);
      toast.error("Failed to logout!");
    }
  };
  // const logout = () => {
  //   // localStorage.clear();
  //   // toast.success("Logout Successful !!");
  //   // navigate("/");

  // };
  

  const photoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setAvatar(base64Image);

      try {
        const response = await updateImage({
          ...user,
          avatar: base64Image, // send base64 string
        });

        const updatedUser = response.data?.data || {
          ...user,
          profileImage: base64Image,
        };

        localStorage.setItem("userDetails", JSON.stringify(updatedUser));
        setUser(updatedUser);

        toast.success("Image Updated Successfully !!");
      } catch (err) {
        console.error("Update failed:", err.response?.data || err.message);
        toast.error("Failed to update image!");
      }
    };
  };

  return (
    <header className="bg-primary text-white d-flex justify-content-between align-items-center p-3 fixed-top w-100">
      <div className="d-flex align-items-center">
        <label htmlFor="fileInput" style={{ cursor: "pointer" }}>
          <img
            src={avatar}
            className="rounded-circle border"
            alt="User Avatar"
            width="50"
            height="50"
          />
        </label>
        <input
          id="fileInput"
          type="file"
          onChange={photoChange}
          accept="image/*"
          style={{ display: "none" }}
        />
        <span className="ms-3 fw-bold">Welcome, {user.name || ""}</span>
      </div>

      <div className="d-flex align-items-center gap-2">
        <button className="btn btn-light d-md-none" onClick={toggleSidebar}>
          ☰
        </button>
        <button className="btn btn-danger btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
