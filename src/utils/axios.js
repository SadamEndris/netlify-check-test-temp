// Import the Axios library for making HTTP requests
import axios from "axios";

// Create an Axios instance with pre-configured settings
// In this case, we are setting the baseURL to The Movie Database (TMDb) API
const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3", // Base URL for all API requests to TMDb
});

// Export the Axios instance to be used in other parts of the application
export default instance;
