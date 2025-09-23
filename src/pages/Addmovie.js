// src/pages/Addmovie.jsx
import React, { useState, useEffect } from "react"; 
import toast from "react-hot-toast";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { addMovies } from "../api/movie";

const Addmovie = () => {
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

  const [input, setInput] = useState({
    title: "",
    description: "",
    genre: [""],
    director: "",
    cast: [{ name: "", role: "" }],
    rating: "",
    duration: "",
    releaseDate: "",
    language: "",
    country: "",
    posterUrl: "",
    trailerUrl: "",
    budget: "",
    boxOffice: "",
    awards: [{ name: "", year: "", category: "" }],
    imdbId: "",
    status: "active",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const handleNestedChange = (e, index, field, type) => {
    const updated = [...input[type]];
    updated[index][field] = e.target.value;
    setInput({ ...input, [type]: updated });
  };

  const handleGenreChange = (e, index) => {
    const updated = [...input.genre];
    updated[index] = e.target.value;
    setInput({ ...input, genre: updated });
  };

  const fillForm = async (e) => {
    e.preventDefault();
    if (input.description.length < 10) {
      toast.error("Description must be at least 10 characters");
      return;
    }
    try {
      const response = await addMovies(input);
      toast.success("Movie Added Successfully!");
      setInput({
        title: "",
        description: "",
        genre: [""],
        director: "",
        cast: [{ name: "", role: "" }],
        rating: "",
        duration: "",
        releaseDate: "",
        language: "",
        country: "",
        posterUrl: "",
        trailerUrl: "",
        budget: "",
        boxOffice: "",
        awards: [{ name: "", year: "", category: "" }],
        imdbId: "",
        status: "active",
      });
    } catch (err) {
      console.error("Error:", err.response?.data || err.message);
      toast.error("Failed to add movie!");
    }
  };

  return (
    <>
      <Header toggleSidebar={() => setShowSidebar(!showSidebar)} />
      <div className="d-flex flex-grow-1" style={{ marginTop: "56px" }}>
        <Sidebar showSidebar={showSidebar} toggleSidebar={() => setShowSidebar(!showSidebar)} />
        <main className="flex-grow-1 p-4" style={{ marginLeft: isDesktop ? "220px" : "0" }}>
          <div className="d-flex justify-content-center align-items-center mt-5">
            <div className="col-lg-10 shadow p-5 bg-white rounded-4 border">
              <h2 className="fw-bold text-center mb-4 text-danger"> Add New Movie</h2>
              <form className="row g-4" onSubmit={fillForm}>
                {/* Title */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Movie Title</label>
                  <input
                    type="text"
                    value={input.title}
                    onChange={handleChange}
                    name="title"
                    className="form-control form-control-lg"
                    placeholder="Enter movie title"
                    required
                  />
                </div>
                {/* Description */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    value={input.description}
                    onChange={handleChange}
                    name="description"
                    className="form-control form-control-lg"
                    rows="2"
                    placeholder="Short movie description"
                    required
                  />
                </div>
                {/* Genre */}
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Genre</label>
                  <input
                    type="text"
                    value={input.genre[0]}
                    onChange={(e) => handleGenreChange(e, 0)}
                    className="form-control"
                    placeholder="e.g. Action"
                    required
                  />
                </div>
                {/* Director */}
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Director</label>
                  <input
                    type="text"
                    value={input.director}
                    onChange={handleChange}
                    name="director"
                    className="form-control"
                    placeholder="Director name"
                    required
                  />
                </div>
                {/* Release Date */}
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Release Date</label>
                  <input
                    type="date"
                    value={input.releaseDate}
                    onChange={handleChange}
                    name="releaseDate"
                    className="form-control"
                  />
                </div>
                {/* Language */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Language</label>
                  <select
                    value={input.language}
                    onChange={handleChange}
                    name="language"
                    className="form-select"
                  >
                    <option value="">Select Language</option>
                    <option value="English">English</option>
                  </select>
                </div>
                {/* Country */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Country</label>
                  <select
                    value={input.country}
                    onChange={handleChange}
                    name="country"
                    className="form-select"
                  >
                    <option value="">Select Country</option>
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                 <div className="col-md-6">
                  <label className="form-label fw-semibold">Trailer URL</label>
                  <input
                    type="text"
                    value={input.trailerUrl}
                    onChange={handleChange}
                    name="trailerUrl"
                    className="form-control"
                    placeholder="https://youtube.com/..."
                  />
                </div>

                 {/* {Image Show} */}
                 <div className="col-md-5">
                   <label className="form-label fw-semibold">Poster URL</label>
                   <input
                     type="text"
                     value={input.posterUrl}
                     onChange={handleChange}
                     name="posterUrl"
                     className="form-control"
                     placeholder="https://image..."
                   /> 
                 </div>
                 <div className="col-md-1">
                     <img
                     src={input.posterUrl || "../assets/image.png"}
                     style={{ width: "100px", height: "80px", objectFit: "cover", border: "none" }}
                   />
                 </div>

               
                {/* Budget, BoxOffice, Rating */}
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Budget ($)</label>
                  <input
                    type="number"
                    value={input.budget}
                    onChange={handleChange}
                    name="budget"
                    className="form-control"
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Box Office ($)</label>
                  <input
                    type="number"
                    value={input.boxOffice}
                    onChange={handleChange}
                    name="boxOffice"
                    className="form-control"
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Rating ⭐</label>
                  <input
                    type="number"
                    value={input.rating}
                    onChange={handleChange}
                    name="rating"
                    step="0.1"
                    className="form-control"
                  />
                </div>
                {/* IMDB & Duration */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">IMDB ID</label>
                  <input
                    type="text"
                    value={input.imdbId}
                    onChange={handleChange}
                    name="imdbId"
                    className="form-control"
                    placeholder="tt1234567"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Duration (min)</label>
                  <input
                    type="number"
                    value={input.duration}
                    onChange={handleChange}
                    name="duration"
                    className="form-control"
                  />
                </div>
                {/* Cast */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Cast Name</label>
                  <input
                    type="text"
                    value={input.cast[0].name}
                    onChange={(e) => handleNestedChange(e, 0, "name", "cast")}
                    className="form-control"
                    placeholder="Actor name"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Cast Role</label>
                  <input
                    type="text"
                    value={input.cast[0].role}
                    onChange={(e) => handleNestedChange(e, 0, "role", "cast")}
                    className="form-control"
                    placeholder="Role name"
                  />
                </div>
                {/* Awards */}
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Award Name</label>
                  <input
                    type="text"
                    value={input.awards[0].name}
                    onChange={(e) => handleNestedChange(e, 0, "name", "awards")}
                    className="form-control"
                    placeholder="Oscar, etc."
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Cast to number</label>
                  <input
                    type="number"
                    value={input.awards[0].year}
                    onChange={(e) => handleNestedChange(e, 0, "year", "awards")}
                    className="form-control"
                    placeholder="2025"
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Category</label>
                  <input
                    type="text"
                    value={input.awards[0].category}
                    onChange={(e) => handleNestedChange(e, 0, "category", "awards")}
                    className="form-control"
                    placeholder="Best Actor"
                  />
                </div>
                <div className="col-12 text-center">
                  <button type="submit" className="btn btn-lg btn-danger px-5">Add Movie</button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
};

export default Addmovie;
