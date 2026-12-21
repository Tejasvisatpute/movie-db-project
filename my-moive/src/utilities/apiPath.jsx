export default function apiPath (movieType){
return `https://api.themoviedb.org/3/movie/${movieType}?api_key=${import.meta.env.VITE_APIKEY}&language=en-US&page=1`
}