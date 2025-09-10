const axios = require("axios");

const BASE_URL = "http://www.omdbapi.com/";

const searchMovies = async (req, res) => {
    const { title } = req.query;

    if (!title) {
        return res.status(400).json({ error: "Title query parameter is required" });
    }

    try {
        const response = await axios.get(BASE_URL, {
            params: {
                s: title,
                apikey: process.env.OMDB_API_KEY,
            },
        });

        res.json(response.data);
    } catch (error) {
        console.error("Error fetching movies:", error.message);
        res.status(500).json({ error: "Failed to fetch movies" });
    }
};

const getMovie = async (req, res) => {
    try {
        const movies = [
            { id: 1, title: "Inception", year: 2010 },
            { id: 2, title: "ray", year: 2010 }];
        res.json(movies);
    }
    catch (error) {
        console.error("Error fetching movies:", error.message);
        res.status(500).json({ error: "Failed to fetch movies" });
    }

};


const getMovieDetails = async (req, res) => {
    const { id } = req.params;

    try {
        const response = await axios.get(BASE_URL, {
            params: {
                i: id,
                apikey: process.env.OMDB_API_KEY,
            },
        });

        res.json(response.data);
    } catch (error) {
        console.error("Error fetching movie details:", error.message);
        res.status(500).json({ error: "Failed to fetch movie details" });
    }
};

module.exports = { searchMovies, getMovieDetails, getMovie };
