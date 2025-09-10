const express = require("express");
const { searchMovies, getMovieDetails, getMovie } = require("../controllers/movieController");

const router = express.Router();

router.get("/search", searchMovies);

router.get("/movies/", getMovie);

router.get("/movies/:id", getMovieDetails);

module.exports = router;
