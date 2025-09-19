import React, { useState } from 'react';
import toast from 'react-hot-toast';
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { profileUpdate } from '../api/auth'; // import your API function

const Updateinfo = () => {
  const storedUser = JSON.parse(localStorage.getItem('userDetails')) || {};
  const [userDetails, setUserDetails] = useState(storedUser);
  const [previewImg, setPreviewImg] = useState(storedUser.avatar || '../assets/image.png');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails({ ...userDetails, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPreviewImg(reader.result);
      setUserDetails({ ...userDetails, avatar: reader.result });
    };
  };

  const fillForm = async (e) => {
    e.preventDefault();
    try {
      const response = await profileUpdate(userDetails); // send updated details
      const updatedUser = response.data?.data || userDetails;

      localStorage.setItem("userDetails", JSON.stringify(updatedUser));
      setUserDetails(updatedUser);
      setPreviewImg(updatedUser.avatar || '../assets/image.png');

      toast.success("Profile Updated Successfully!");
    } catch (err) {
      console.error("Update failed:", err.response?.data || err.message);
      toast.error("Failed to update profile!");
    }
  }

  return (
    <>
      <Header />
      <Sidebar />
      <div className='container'>
        <div className='row mt-5'>
          <div className='col-sm-5 mx-auto shadow-lg p-3 mb-5 bg-body border px-3 py-4 m-5 rounded'>
            <h3 className='text-danger text-center'>Update Profile</h3>
            <form onSubmit={fillForm}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={userDetails.name || ''}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter Your Full Name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={userDetails.email || ''}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter Your Email"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={userDetails.phone || ''}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter Your Phone Number"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Date Of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={userDetails.dateOfBirth || ''}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Image</label><br />
                <img src={previewImg} alt="Profile" width="100px" height="100px" className="mb-2" /><br/>
                <input
                  type="file"
                  onChange={handleImageChange}
                  className="form-control"
                  accept="image/*"
                />
              </div>
              <button type="submit" className="btn btn-primary w-100">Update Profile</button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Updateinfo;
