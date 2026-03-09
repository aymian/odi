const TMDB_ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3MDQyMTlkYmY2YjdiMmYyNmFmMmViZWQ3MGQ4OTI4ZiIsIm5iZiI6MTc3MjI2MjE1MC43NDUsInN1YiI6IjY5YTI5MzA2NjU3YWNlOGIxMjE4NzVjZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Cp5C7Z3YARmYIS9q5fSsDFuJUSacRv6THlpGKIQxLZs";
const BASE_URL = "https://api.themoviedb.org/3";

export const fetchTMDB = async (endpoint: string, params: Record<string, string> = {}) => {
    const url = new URL(`${BASE_URL}${endpoint}`);
    Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

    const response = await fetch(url.toString(), {
        headers: {
            Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`,
            "Content-Type": "application/json;charset=utf-8",
        },
    });

    if (!response.ok) throw new Error(`TMDB error: ${response.statusText}`);
    return response.json();
};

export const formatMovie = (m: any) => ({
    id: m.id,
    title: m.title || m.name,
    image: `https://image.tmdb.org/t/p/w780${m.poster_path}`,
    backdrop: `https://image.tmdb.org/t/p/original${m.backdrop_path}`,
    year: (m.release_date || m.first_air_date)?.split('-')[0] || "2024",
    rating: m.vote_average?.toFixed(1) || "0.0",
    description: m.overview,
    genre: "Action", // TMDB uses IDs, this is a placeholder
});

export const searchTMDB = async (type: 'movie' | 'person', query: string) => {
    return fetchTMDB(`/search/${type}`, { query });
};

export const formatActor = (a: any) => ({
    id: a.id,
    name: a.name,
    character: a.character,
    image: a.profile_path ? `https://image.tmdb.org/t/p/w185${a.profile_path}` : 'https://via.placeholder.com/185x278?text=No+Image',
});

export const fetchMovieDetails = async (id: string) => {
    return fetchTMDB(`/movie/${id}`, { append_to_response: 'credits,videos,similar' });
};
