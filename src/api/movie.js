import api from "./index";
import { jwtDecode } from "jwt-decode";
import axios from "axios";



// All Movies Show
export const movies = async (input) => {
  return api.get("/movies", input);
};



//Add Movies
export const addMovies = async (input) => {
  const token = localStorage.getItem("token"); 
  return api.post("/movies", input, {
    headers: {
      Authorization: `Bearer ${token}`, 
      "Content-Type": "application/json",
    },
  });
};


//Get Movies
export const getMovies = async (input) => {
  const token = localStorage.getItem("token"); 
  return api.get("/movies", input, {
    headers: {
      Authorization: `Bearer ${token}`, 
      "Content-Type": "application/json",
    },
  });
};


//Single Record Show
export const getSinglMovies = async (movieId) => {
  const token = localStorage.getItem("token");
  return api.get(`/movies/${movieId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
};

//Delete 
export const deleteMovie = async (id) => {
  const token = localStorage.getItem("token");
 // console.log("Deleting movie:", id, "with token:", token); // 👀 debug
  return api.delete(`/movies/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
};


// Get single movie
export const getSingleMovie = async (id) => {
  return api.get(`/movies/${id}`);
};

// Update movie
export const updateRecord = async (editmovie_id, data) => {
  const token = localStorage.getItem("token");
  return api.put(`/movies/${editmovie_id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
};


//Genre Search
export const genreRecord = async (genre_id) => {
  const token = localStorage.getItem("token");
  return api.get(`/movies/genre/${genre_id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
};

//Latest Movie
export const latestMovie = async () => {
  const token = localStorage.getItem("token");
  return api.get(`/movies/latest`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
};


//Top-Rated
export const topRatedMovie = async() => {
  const token = localStorage.getItem("token");
  return api.get(`/movies/top-rated`,{
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  })
}




