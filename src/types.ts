export interface Movie {
    poster: string | undefined;
    id?: string | number;
    title: string;
    image?: string;
    backdrop?: string;
    posterUrl?: string; // Matching Firestore schema
    year: string;
    genre?: string;
    genres?: string[];
    rating: string;
    isOriginal?: boolean;
    description?: string;
    duration?: string;
    trailerUrl?: string;
    cast?: Cast[];
    director?: string;
    studio?: string;
    releaseDate?: string;
    languages?: string[];
}

export interface Cast {
    id: string | number;
    name: string;
    character: string;
    image: string;
}
