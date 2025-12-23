import { useEffect, useState } from "react";
// Importing CSS for row styling
import "./row.css";
// Importing axios instance for API requests
import axios from "../../../utils/axios";
// Importing movieTrailer to get trailer URLs
import movieTrailer from "movie-trailer";
// Importing YouTube player component
import YouTube from "react-youtube";

// Functional component to display a row of movies
const Row = ({ title, fetchUrl, isLargeRow }) => {
  // State to store the list of movies
  const [movies, setMovie] = useState([]);
  // State to store the trailer URL
  const [trailerUrl, setTrailerUrl] = useState("");

  // Base URL for image paths
  const base_url = "https://image.tmdb.org/t/p/original";

  // useEffect hook to fetch movies when the component mounts or fetchUrl changesYout
  useEffect(() => {
    (async () => {
      try {
        // Fetch movies from the API using axios
        const response = await axios.get(fetchUrl);
        // Set the fetched movies to state
        // axios always returns the response in the 'data' field of the response object
        setMovie(response.data.results);
      } catch (error) {
        // Log any errors to the console
        console.log("error", error);
      }
    })();
  }, [fetchUrl]); // Dependency array ensures effect runs when fetchUrl changes

  // Function to handle click events on movie posters
  const handleClick = (movie) => {
    // Toggle trailer URL based on whether it is already set
    if (trailerUrl) {
      setTrailerUrl("");
    } else {
      // Get trailer URL using movie-trailer package
      movieTrailer(movie?.title || movie?.name || movie?.original_name).then(
        (url) => {
          // log the url to the console
          console.log(url);
          // Extract video ID from the trailer URL
          const urlParams = new URLSearchParams(new URL(url).search);
          console.log(urlParams);
          // Set the video ID to the trailerUrl state variable
          console.log(urlParams.get("v"));
          setTrailerUrl(urlParams.get("v"));
        }
      );
    }
  };

  // Options for the YouTube player
  const opts = {
    height: "390",
    width: "100%",
    playerVars: {
      autoplay: 1, // Automatically play the trailer
    },
  };

  return (
    <div className="row">
      {/* Title of the row */}
      <h1>{title}</h1>
      {/* Container for movie posters */}
      <div className="row__posters">
        {movies?.map((movie, index) => (
          <img
            // Click event handler to toggle trailer
            onClick={() => handleClick(movie)}
            key={index}
            src={`${base_url}${
              isLargeRow ? movie.poster_path : movie.backdrop_path
            }`}
            alt={movie.name}
            className={`row__poster ${isLargeRow && "row__posterLarge"}`}
          />
        ))}
      </div>
      {/* Display YouTube player if trailerUrl is set */}
      <div style={{ padding: "40px" }}>
        {trailerUrl && <YouTube videoId={trailerUrl} opts={opts} />}
      </div>
    </div>
  );
};

import PropTypes from "prop-types";
// Exporting Row component for use in other parts of the application
Row.propTypes = {
  title: PropTypes.string.isRequired,
  fetchUrl: PropTypes.string.isRequired,
  isLargeRow: PropTypes.bool,
};

export default Row;
