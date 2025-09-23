// src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { getMovies, deleteMovie, latestMovie, topRatedMovie } from "../api/movie";
import toast from "react-hot-toast";
import ReactPlayer from "react-player";

const Dashboard = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const [search, setSearch] = useState("");
  const [records, setRecords] = useState([]);
  const [allRecords, setAllRecords] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("");
  const [loading, setLoading] = useState(true);
  const [playingVideoId, setPlayingVideoId] = useState(null); // Track which video is playing

  // Handle screen resize
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
      setShowSidebar(window.innerWidth >= 768);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fetch all movies
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const result = await getMovies();
        setRecords(result.data.data);
        setAllRecords(result.data.data);
      } catch (err) {
        console.error("Failed to fetch movies:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  // Delete movie
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this movie?")) {
      try {
        await deleteMovie(id);
        toast.success("Movie deleted successfully!");
        setRecords(records.filter((m) => m._id !== id));
        setAllRecords(allRecords.filter((m) => m._id !== id));
      } catch (err) {
        toast.error("Failed to delete movie!");
        console.error(err);
      }
    }
  };

  // Latest movies
  const handleLatest = async () => {
    try {
      const result = await latestMovie();
      setRecords(result.data.success ? result.data.data : []);
    } catch (err) {
      toast.error("Failed to fetch latest movies!");
      console.error(err);
      setRecords([]);
    }
  };

  // Top-rated movies
  const handleTopRated = async () => {
    try {
      const result = await topRatedMovie();
      setRecords(result.data.success ? result.data.data : []);
    } catch (err) {
      toast.error("Failed to fetch top-rated movies!");
      console.error(err);
      setRecords([]);
    }
  };

  // Search by title
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setRecords(
      allRecords.filter((movie) =>
        movie.title.toLowerCase().includes(value.toLowerCase())
      )
    );
  };

  // Filter by genre
  useEffect(() => {
    if (selectedGenre) {
      setRecords(allRecords.filter((m) => m.genre?.includes(selectedGenre)));
    } else {
      setRecords(allRecords);
    }
  }, [selectedGenre, allRecords]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <p>Loading movie details...</p>
      </div>
    );
  }


  //Video
//   const getEmbedUrl = (url) => {
//   if (!url) return "";
//   const videoId = url.split("v=")[1];
//   return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
// };

const getEmbedUrl = (url) => {
  if (!url) return "";
  const videoId = url.includes("v=") 
    ? url.split("v=")[1].split("&")[0] // handles extra params
    : url.split("/").pop(); // in case it's already a short link
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&rel=0`;
};


  return (
    <div className="d-flex flex-column min-vh-100">
      <Header toggleSidebar={() => setShowSidebar(!showSidebar)} />

      <div className="d-flex flex-grow-1" style={{ marginTop: "56px" }}>
        <Sidebar
          showSidebar={showSidebar}
          toggleSidebar={() => setShowSidebar(!showSidebar)}
        />

        <main
          className="flex-grow-1 p-4 bg-light"
          style={{
            marginLeft: isDesktop ? "220px" : "0",
            transition: "margin 0.3s",
          }}
        >
          <h2 className="text-center text-primary m-4 fw-bold">Movie Dashboard</h2>

          {/* Filters */}
          <div className="card shadow-sm p-3 mb-4">
            <div className="row g-3 align-items-center">
              <div className="col-md-6">
                <input
                  type="search"
                  className="form-control"
                  placeholder="🔍 Search by Title..."
                  value={search}
                  onChange={handleSearch}
                />
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                >
                  <option value="">Filter by Genre</option>
                  {allRecords
                    .map((m) => m.genre?.[0])
                    .filter((g, i, arr) => g && arr.indexOf(g) === i)
                    .map((genre, i) => (
                      <option key={i} value={genre}>
                        {genre}
                      </option>
                    ))}
                </select>
              </div>
              <div className="col-md-3 d-flex">
                <button
                  type="button"
                  className="btn btn-outline-primary mx-2 px-4"
                  onClick={handleLatest}
                >
                  Latest
                </button>
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={handleTopRated}
                >
                  Top Rating
                </button>
              </div>
            </div>
          </div>

          {/* Movie Cards */}
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {records.length > 0 ? (
              records.map((elem) => (
                <div className="col" key={elem._id}>
                  <div className="card shadow-lg h-100 border-0 rounded-3 overflow-hidden">
                    <div
                      className="card-img-wrapper position-relative"
                      style={{ height: "250px", cursor: "pointer" }}
                      onClick={() =>
                        setPlayingVideoId(
                          playingVideoId === elem._id ? null : elem._id
                        )
                      }
                    >
                      {playingVideoId !== elem._id && (
                        <i className="fa-solid fa-circle-play play-icons"></i>
                      )}


                     {playingVideoId === elem._id ? (  
                       <iframe
                       width="430"
                       height="250"
                       src={getEmbedUrl(elem.trailerUrl)}
                       title="YouTube video player"
                       frameBorder="0"
                       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                       allowFullScreen
                     ></iframe>
                     ) : (
                       <img
                         src={elem.posterUrl}
                         alt={elem.title}
                         className="card-img-top"
                         style={{ width: "100%", height: "100%", objectFit: "cover" }}
                       />
                     )}
                    </div>

                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title text-dark">{elem.title}</h5>
                      <p className="text-muted mb-2">
                        Director: <span className="fw-semibold">{elem.director}</span>
                      </p>
                      <p className="text-secondary small">
                        {elem.description?.substring(0, 80)}...
                      </p>
                      <div className="mt-auto d-flex gap-2">
                        <Link
                          to={`/Showmovie?movie_id=${elem._id}`}
                          className="btn btn-sm btn-outline-primary flex-grow-1"
                        >
                          View
                        </Link>
                        <Link
                          to={`/Editmovie?editmovie_id=${elem._id}`}
                          className="btn btn-sm btn-outline-success flex-grow-1"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(elem._id)}
                          className="btn btn-sm btn-outline-danger flex-grow-1"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center mt-4 fw-bold text-danger">No results found</p>
            )}
          </div>

          {/* Scroll to Top */}
          <a
            href="#"
            className="rounded-circle border bg-primary text-white p-3 shadow position-fixed"
            style={{ bottom: "20px", right: "20px", zIndex: 1000 }}
          >
            <i className="fa-solid fa-arrow-up"></i>
          </a>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
