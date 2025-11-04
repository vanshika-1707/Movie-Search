import { useEffect, useState, useContext, createContext} from "react";

const MovieContext = createContext();

export const UseMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({children}) => {

    const [favorites, setFavorites] = useState([]);

    useEffect (() => {
        const storedFavs = localStorage.getItem("Favorites");

        if (storedFavs) setFavorites(JSON.parse(storedFavs))

    }, [])

    useEffect(() => {

        localStorage.setItem("Favorites", JSON.stringify(favorites))

    }, [favorites])

    const addToFavorites = (movies) => {
        setFavorites(prev => [...prev, movies]);
    }

    const removeFromFavorites = (movieId) => {
        setFavorites (prev => prev.filter(movie => movie.id !== movieId));
    }

    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId);
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }


return <MovieContext.Provider value = {value}>
    {children}
</MovieContext.Provider>
}