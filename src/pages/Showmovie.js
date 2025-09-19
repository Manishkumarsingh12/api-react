import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { getSinglMovies } from "../api/movie";

const Showmovie = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const movieId = new URLSearchParams(location.search).get("movie_id");

  const [showSidebar, setShowSidebar] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const [showRecord, setShowRecord] = useState(null);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
      setShowSidebar(window.innerWidth >= 768);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fetch single movie
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await getSinglMovies(movieId);
        setShowRecord(response.data.data);
      } catch (err) {
        console.error("Failed to fetch movie:", err);
      }
    };
    fetchMovie();
  }, [movieId]);

  if (!showRecord) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <p>Loading movie details...</p>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header toggleSidebar={() => setShowSidebar(!showSidebar)} />
      <div className="d-flex flex-grow-1" style={{ marginTop: "56px" }}>
        <Sidebar
          showSidebar={showSidebar}
          toggleSidebar={() => setShowSidebar(!showSidebar)}
        />

        <main
          className="flex-grow-1 p-4"
          style={{ marginLeft: isDesktop ? "250px" : "0" }}
        >
          <div className="container d-flex justify-content-center mt-4">
            <div className="col-lg-10 col-md-11">
              <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                <div className="row g-0">
                  {/* Poster Section */}
                  <div className="col-md-4 bg-dark d-flex align-items-center">
                    <img
                      src={showRecord.posterUrl}
                      className="img-fluid rounded-start w-100"
                      alt={showRecord.title || "Movie Poster"}
                      style={{ objectFit: "cover", height: "100%" }}
                    />
                  </div>

                  {/* Details Section */}
                  <div className="col-md-8">
                    <div className="card-body p-4">
                      <h2 className="card-title text-primary fw-bold mb-3">
                        {showRecord.title}
                      </h2>
                      <p className="card-text text-muted mb-4">
                        {showRecord.description || "No description available."}
                      </p>

                      {/* Movie Info */}
                      <div className="row mb-3">
                        <div className="col-md-6 mb-2">
                          <strong className="text-secondary">Director:</strong>{" "}
                          <span>{showRecord.director }</span>
                        </div>
                        <div className="col-md-6 mb-2">
                          <strong className="text-secondary">Genre:</strong>{" "}
                          <span>{showRecord.genre }</span>
                        </div>
                      </div>

                      <div className="row mb-3">
                        <div className="col-md-6 mb-2">
                          <strong className="text-secondary">Language:</strong>{" "}
                          <span>{showRecord.language }</span>
                        </div>
                        <div className="col-md-6 mb-2">
                          <strong className="text-secondary">Country:</strong>{" "}
                          <span>{showRecord.country }</span>
                        </div>
                      </div>

                      {/* Cast Info */}
                      {showRecord.cast && (
                        <>
                          <div className="row mb-3">
                            <div className="col-md-6 mb-2">
                              <strong className="text-secondary">
                                Cast Name:
                              </strong>{" "}
                              <span>{showRecord.cast.name }</span>
                            </div>
                            <div className="col-md-6 mb-2">
                              <strong className="text-secondary">
                                Cast Role:
                              </strong>{" "}
                              <span>{showRecord.cast.role }</span>
                            </div>
                          </div>
                        </>
                      )}

                      {/* Budget & Box Office */}
                      <div className="row mb-3">
                        <div className="col-md-6 mb-2">
                          <strong className="text-secondary">Budget:</strong>{" "}
                          <span>
                            {showRecord.budget
                              ? `$${showRecord.budget}`
                              : "N/A"}
                          </span>
                        </div>
                        <div className="col-md-6 mb-2">
                          <strong className="text-secondary">
                            Box Office:
                          </strong>{" "}
                          <span>
                            {showRecord.boxOffice
                              ? `$${showRecord.boxOffice}`
                              : "N/A"}
                          </span>
                        </div>
                      </div>

                      <p className="card-text mt-3">
                        <small className="text-muted">
                          Last updated:{" "}
                          {showRecord.updatedAt
                            ? new Date(showRecord.updatedAt).toLocaleDateString()
                            : "N/A"}
                        </small>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Showmovie;
