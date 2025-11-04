import "../css/favorites.css";
import { UseMovieContext } from "../context/movieContext";
import MovieCard from "../components/movieCard";
function Favorites(){
    const {favorites} = UseMovieContext();

    if (favorites){
        return (
            <div className="favorites">
                <h2>Your Favorites</h2> 
            <div className="movie-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
        </div>
      );
    }
    return (
        <div className="favorite-empty">
            <h2>No Favorite movies yet...</h2>
            <p>Start adding movies to your favorites and they will appear here</p>
        </div>
    )
}
export default Favorites;