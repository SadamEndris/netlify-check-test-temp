// Importing React to create a functional component
// Importing the Row component to display movie rows
import Row from "../Row/Row";

// Importing the requests object containing API endpoints for fetching different categories of movies and TV shows
import requests from "../../../utils/request";

// Functional component that renders multiple movie/TV show rows
const RowList = () => {
  return (
    <>
      {/* Row for Netflix Originals, using the fetchNetflixOriginals API */}
      {/* The 'isLargeRow' prop is set to true, indicating this row has larger images */}
      <Row
        title="NETFLIX ORIGINALS"
        fetchUrl={requests.fetchNetflixOriginals}
        isLargeRow={true}
      />

      {/* Row for trending movies and shows */}
      <Row title="Trending Now" fetchUrl={requests.fetchTrending} />

      {/* Row for top-rated movies */}
      <Row title="Top Rated" fetchUrl={requests.fetchTopRatedMovies} />

      {/* Row for action movies */}
      <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} />

      {/* Row for comedy movies */}
      <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} />

      {/* Row for horror movies */}
      <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} />

      {/* Row for romance movies */}
      <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} />

      {/* Row for popular TV shows */}
      <Row title="TV Shows" fetchUrl={requests.fetchTvShow} />

      {/* Row for documentaries */}
      <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} />
    </>
  );
};

// Exporting RowList component so it can be used in other parts of the application
export default RowList;
