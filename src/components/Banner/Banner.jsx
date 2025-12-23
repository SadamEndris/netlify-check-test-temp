// Importing React and required hooks (useEffect, useState)
import { useEffect, useState } from "react";

// Importing CSS for banner styling
import "./banner.css";

// Importing request URLs and axios instance for API requests
import requests from "../../utils/request";
import axios from "../../utils/axios";

// Functional component for rendering the banner
const Banner = () => {
  // State to store the movie data, initialized as an empty object
  const [movie, setMovie] = useState({});

  // useEffect hook to fetch a random Netflix Original movie when the component loads
  useEffect(() => {
    // Immediately Invoked Function Expression (IIFE) for async call
    (async () => {
      try {
        // Make API request to fetch Netflix Originals using axios
        const request = await axios.get(requests.fetchNetflixOriginals);
        console.log(request);
        // Select a random movie from the list of results and set it to state
        setMovie(
          request.data.results[
            Math.floor(Math.random() * request.data.results.length)
          ]
        );
      } catch (error) {
        // Handle errors if the request fails
        console.log("error", error);
      }
    })();
  }, []); // Empty dependency array ensures this effect runs only once when the component mounts

  // Function to truncate long text (like movie description) to a specific length
  function truncate(str, n) {
    // If the string exists and is longer than 'n', cut it off and append '...'
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }

  return (
    // Main banner container, setting a dynamic background image from the movie's backdrop
    <div
      className="banner"
      style={{
        backgroundSize: "cover", // Cover the entire container
        backgroundImage: `url('https://image.tmdb.org/t/p/original${movie?.backdrop_path}')`, // Dynamically set the background image
        backgroundPosition: "center 60px", // Position the background image
        backgroundRepeat: "no-repeat", // Avoid repeating the background image
      }}
    >
      {/* Container for banner contents such as title, buttons, and description */}
      <div className="banner__contents">
        {/* Movie title (shows either 'title', 'name', or 'original_name' depending on the data) */}
        <h1 className="banner__title">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>

        {/* Buttons for playing the movie or adding it to 'My List' */}
        <div className="banner__buttons">
          <button className="banner__button play">Play</button>
          <button className="banner__button">My List</button>
        </div>

        {/* Movie description, truncated to 150 characters */}
        <h1 className="banner__description">
          {truncate(movie?.overview, 150)}
        </h1>
      </div>

      {/* A faded effect at the bottom of the banner for a smooth visual transition */}
      <div className="banner__fadeBottom" />
    </div>
  );
};

// Exporting the Banner component for use in other parts of the application
export default Banner;
