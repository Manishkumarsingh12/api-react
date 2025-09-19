import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { getSingleMovie, updateRecord } from "../api/movie";

const Editmovie = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  // Handle screen resize for sidebar
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
      setShowSidebar(window.innerWidth >= 768);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const location = useLocation();
  const editmovie_id = new URLSearchParams(location.search).get("editmovie_id");
  const userId = localStorage.getItem("userId");

  const [input, setInput] = useState({
    userId: userId,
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

  // Fetch movie details
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await getSingleMovie(editmovie_id);
        setInput(response.data.data);
      } catch (err) {
        console.error("Failed to fetch movie:", err);
        toast.error("Failed to load movie details!");
      }
    };
    if (editmovie_id) fetchMovie();
  }, [editmovie_id]);

  // Simple field change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  // Nested field change (cast, awards)
  const handleNestedChange = (e, index, field, type) => {
    const value = e.target.value;
    const updated = [...input[type]];
    updated[index][field] = value;
    setInput({ ...input, [type]: updated });
  };

  // Genre array change
  const handleGenreChange = (e, index) => {
    const value = e.target.value;
    const updated = [...input.genre];
    updated[index] = value;
    setInput({ ...input, genre: updated });
  };

  // Submit form
  const updateForm = async (e) => {
    e.preventDefault();

    if (input.description.length < 10) {
      toast.error("Description must be at least 10 characters");
      return;
    }
    if (!input.posterUrl.startsWith("http")) {
      toast.error("Poster must be a valid URL");
      return;
    }
    if (!input.trailerUrl.startsWith("http")) {
      toast.error("Trailer must be a valid URL");
      return;
    }

    try {
      const response = await updateRecord(editmovie_id, input);
      toast.success("Movie Updated Successfully!");
      console.log("Updated:", response.data);
    } catch (err) {
      console.error("Error:", err.response?.data || err.message);
      toast.error(err.response?.data?.message || "Failed to update movie!");
    }
  };

  if (!input || !input.title) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <p>Loading movie details...</p>
      </div>
    );
  }

  return (
    <>
      <Header toggleSidebar={() => setShowSidebar(!showSidebar)} />
      <div className="d-flex flex-grow-1" style={{ marginTop: "56px" }}>
        <Sidebar
          showSidebar={showSidebar}
          toggleSidebar={() => setShowSidebar(!showSidebar)}
        />
        <main
          className="flex-grow-1 p-4"
          style={{ marginLeft: isDesktop ? "220px" : "0" }}
        >
          <div className="d-flex justify-content-center align-items-center mt-5">
            <div className="col-lg-10 col-md-11 shadow-lg p-4 bg-light border rounded-4">
              <h3 className="text-danger fw-bold text-center mb-4">
                Edit Movie Record
              </h3>

              <form className="row g-4" onSubmit={updateForm}>
                {/* Movie Details */}
                <h5 className="fw-bold text-primary border-bottom pb-2 mb-3">
                  Movie Details
                </h5>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Title</label>
                  <input
                    type="text"
                    value={input.title}
                    onChange={handleChange}
                    name="title"
                    className="form-control"
                    placeholder="Enter movie title"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    value={input.description}
                    onChange={handleChange}
                    name="description"
                    className="form-control"
                    rows="2"
                    placeholder="Short description"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Genre</label>
                  <input
                    type="text"
                    value={input.genre[0]}
                    onChange={(e) => handleGenreChange(e, 0)}
                    className="form-control"
                    placeholder="e.g. Action, Drama"
                    required
                  />
                </div>

                <div className="col-md-6">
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

                {/* Cast */}
                <h5 className="fw-bold text-primary border-bottom pb-2 mt-4 mb-3">
                  Cast Information
                </h5>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Cast Name</label>
                  <input
                    type="text"
                    value={input.cast[0]?.name || ""}
                    onChange={(e) => handleNestedChange(e, 0, "name", "cast")}
                    className="form-control"
                    placeholder="Actor name"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Cast Role</label>
                  <input
                    type="text"
                    value={input.cast[0]?.role || ""}
                    onChange={(e) => handleNestedChange(e, 0, "role", "cast")}
                    className="form-control"
                    placeholder="Role in movie"
                  />
                </div>

                {/* Additional Info */}
                <h5 className="fw-bold text-primary border-bottom pb-2 mt-4 mb-3">
                  Additional Info
                </h5>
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

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Language</label>
                  <select
                    value={input.language}
                    onChange={handleChange}
                    name="language"
                    className="form-select"
                  >
                    <option value="">Select Language</option>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="col-md-4">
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
                  <label className="form-label fw-semibold">Poster URL</label>
                  <input
                    type="text"
                    value={input.posterUrl}
                    onChange={handleChange}
                    name="posterUrl"
                    className="form-control"
                    placeholder="Link to poster image"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Trailer URL</label>
                  <input
                    type="text"
                    value={input.trailerUrl}
                    onChange={handleChange}
                    name="trailerUrl"
                    className="form-control"
                    placeholder="YouTube trailer link"
                    required
                  />
                </div>

                {/* Numbers */}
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
                    className="form-control"
                    step="0.1"
                    placeholder="0 - 10"
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Duration (min)</label>
                  <input
                    type="number"
                    value={input.duration}
                    onChange={handleChange}
                    name="duration"
                    className="form-control"
                    placeholder="e.g. 120"
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">IMDB ID</label>
                  <input
                    type="text"
                    value={input.imdbId}
                    onChange={handleChange}
                    name="imdbId"
                    className="form-control"
                    placeholder="e.g. tt1234567"
                  />
                </div>

                {/* Awards */}
                <h5 className="fw-bold text-primary border-bottom pb-2 mt-4 mb-3">
                  Awards
                </h5>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Award Name</label>
                  <input
                    type="text"
                    value={input.awards[0]?.name || ""}
                    onChange={(e) => handleNestedChange(e, 0, "name", "awards")}
                    className="form-control"
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Award Year</label>
                  <input
                    type="number"
                    value={input.awards[0]?.year || ""}
                    onChange={(e) => handleNestedChange(e, 0, "year", "awards")}
                    className="form-control"
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Category</label>
                  <input
                    type="text"
                    value={input.awards[0]?.category || ""}
                    onChange={(e) =>
                      handleNestedChange(e, 0, "category", "awards")
                    }
                    className="form-control"
                  />
                </div>

                {/* Submit */}
                <div className="col-12 text-center mt-4">
                  <button type="submit" className="btn btn-lg btn-danger px-5">
                    Update Movie
                  </button>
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

export default Editmovie;























 <main className="flex-grow-1 p-4" style={{ marginLeft: isDesktop ? "220px" : "0" }}>
          <div className="d-flex justify-content-center align-items-center mt-5">
            <div className="col-lg-8 col-md-10 shadow-lg p-4 bg-body border rounded">
              <h3 className="text-danger text-center mb-4">Add Movies</h3>

              <form className="row g-3" onSubmit={fillForm}>
                <div className="col-md-6">
                  <label className="form-label">Title</label>
                  <input
                    type="text"
                    value={input.title}
                    onChange={handleChange}
                    name="title"
                    className="form-control"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Description</label>
                  <textarea
                    value={input.description}
                    onChange={handleChange}
                    name="description"
                    className="form-control"
                    rows="2"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Genre</label>
                  <input
                    type="text"
                    value={input.genre[0]}
                    onChange={(e) => handleGenreChange(e, 0)}
                    className="form-control"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Director</label>
                  <input
                    type="text"
                    value={input.director}
                    onChange={handleChange}
                    name="director"
                    className="form-control"
                    required
                  />
                </div>

                {/* Cast */}
                <div className="col-md-6">
                  <label className="form-label">Cast Name</label>
                  <input
                    type="text"
                    value={input.cast[0].name}
                    onChange={(e) => handleNestedChange(e, 0, "name", "cast")}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Cast Role</label>
                  <input
                    type="text"
                    value={input.cast[0].role}
                    onChange={(e) => handleNestedChange(e, 0, "role", "cast")}
                    className="form-control"
                  />
                </div>

                {/* Other fields */}
                <div className="col-md-4">
                  <label className="form-label">Release Date</label>
                  <input
                    type="date"
                    value={input.releaseDate}
                    onChange={handleChange}
                    name="releaseDate"
                    className="form-control"
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Language</label>
                  <select
                    id="inputState"
                    value={input.language}
                    onChange={handleChange}
                    name="language"
                    className="form-select"
                  >
                    <option value="">Select Language</option>
                    <option value="English">English</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label className="form-label">Country</label>
                  <select
                    id="inputState"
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
                  <label className="form-label">Poster URL</label>
                  <input
                    type="text"
                    value={input.posterUrl}
                    onChange={handleChange}
                    name="posterUrl"
                    className="form-control"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Trailer URL</label>
                  <input
                    type="text"
                    value={input.trailerUrl}
                    onChange={handleChange}
                    name="trailerUrl"
                    className="form-control"
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Budget</label>
                  <input
                    type="number"
                    value={input.budget}
                    onChange={handleChange}
                    name="budget"
                    className="form-control"
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Box Office</label>
                  <input
                    type="number"
                    value={input.boxOffice}
                    onChange={handleChange}
                    name="boxOffice"
                    className="form-control"
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Rating</label>
                  <input
                    type="number"
                    value={input.rating}
                    onChange={handleChange}
                    name="rating"
                    className="form-control"
                    step="0.1"
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Duration</label>
                  <input
                    type="number"
                    value={input.duration}
                    onChange={handleChange}
                    name="duration"
                    className="form-control"
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">IMDB ID</label>
                  <input
                    type="text"
                    value={input.imdbId}
                    onChange={handleChange}
                    name="imdbId"
                    className="form-control"
                  />
                </div>

                {/* Awards */}
                <div className="col-md-4">
                  <label className="form-label">Award Name</label>
                  <input
                    type="text"
                    value={input.awards[0].name}
                    onChange={(e) => handleNestedChange(e, 0, "name", "awards")}
                    className="form-control"
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Award Year</label>
                  <input
                    type="number"
                    value={input.awards[0].year}
                    onChange={(e) => handleNestedChange(e, 0, "year", "awards")}
                    className="form-control"
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Award Category</label>
                  <input
                    type="text"
                    value={input.awards[0].category}
                    onChange={(e) =>
                      handleNestedChange(e, 0, "category", "awards")
                    }
                    className="form-control"
                  />
                </div>

                <div className="col-12 text-center">
                  <button type="submit" className="btn btn-primary px-5">
                    Add Movie
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>