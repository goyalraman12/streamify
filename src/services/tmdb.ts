const TMDB_API_KEY = import.meta.env.VITE_TMDB_KEY;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export interface TMDbMovie {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  genre_ids: number[];
  release_date?: string;
  first_air_date?: string;
  vote_average: number;
  media_type?: "movie" | "tv";
  runtime?: number;
  episode_run_time?: number[];
  genres?: { id: number; name: string }[];
  videos?: {
    results: {
      id: string;
      key: string;
      type: string;
      site: string;
    }[];
  };
}

export interface TMDbResponse {
  page: number;
  results: TMDbMovie[];
  total_pages: number;
  total_results: number;
}

const tmdbFetch = async (endpoint: string) => {
  const response = await fetch(
    `${TMDB_BASE_URL}${endpoint}${
      endpoint.includes("?") ? "&" : "?"
    }api_key=${TMDB_API_KEY}`
  );
  if (!response.ok) {
    throw new Error(`TMDb API error: ${response.statusText}`);
  }
  return response.json();
};

// Get image URL helpers
export const getImageUrl = (
  path: string | null,
  size: "w500" | "original" = "w500"
) => {
  if (!path)
    return "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=450&fit=crop";
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};

// Trending content
export const getTrending = async (
  mediaType: "all" | "movie" | "tv" = "all",
  timeWindow: "day" | "week" = "week"
): Promise<TMDbMovie[]> => {
  const data: TMDbResponse = await tmdbFetch(
    `/trending/${mediaType}/${timeWindow}`
  );
  return data.results;
};

// Movies
export const getPopularMovies = async (): Promise<TMDbMovie[]> => {
  const data: TMDbResponse = await tmdbFetch("/movie/popular");
  return data.results;
};

export const getTopRatedMovies = async (): Promise<TMDbMovie[]> => {
  const data: TMDbResponse = await tmdbFetch("/movie/top_rated");
  return data.results;
};

export const getUpcomingMovies = async (): Promise<TMDbMovie[]> => {
  const data: TMDbResponse = await tmdbFetch("/movie/upcoming");
  return data.results;
};

export const getNowPlayingMovies = async (): Promise<TMDbMovie[]> => {
  const data: TMDbResponse = await tmdbFetch("/movie/now_playing");
  return data.results;
};

// TV Shows
export const getPopularTVShows = async (): Promise<TMDbMovie[]> => {
  const data: TMDbResponse = await tmdbFetch("/tv/popular");
  return data.results;
};

export const getTopRatedTVShows = async (): Promise<TMDbMovie[]> => {
  const data: TMDbResponse = await tmdbFetch("/tv/top_rated");
  return data.results;
};

export const getAiringTodayTVShows = async (): Promise<TMDbMovie[]> => {
  const data: TMDbResponse = await tmdbFetch("/tv/airing_today");
  return data.results;
};

export const getOnTheAirTVShows = async (): Promise<TMDbMovie[]> => {
  const data: TMDbResponse = await tmdbFetch("/tv/on_the_air");
  return data.results;
};

// Search
export const searchMulti = async (query: string): Promise<TMDbMovie[]> => {
  if (!query.trim()) return [];
  const data: TMDbResponse = await tmdbFetch(
    `/search/multi?query=${encodeURIComponent(query)}`
  );
  return data.results.filter(
    (item) => item.media_type === "movie" || item.media_type === "tv"
  );
};

// Details
export const getMovieDetails = async (id: number): Promise<TMDbMovie> => {
  return await tmdbFetch(
    `/movie/${id}?append_to_response=videos,credits,similar`
  );
};

export const getTVDetails = async (id: number): Promise<TMDbMovie> => {
  return await tmdbFetch(`/tv/${id}?append_to_response=videos,credits,similar`);
};

// Get trailer
export const getTrailer = (videos?: {
  results: { id: string; key: string; type: string; site: string }[];
}) => {
  if (!videos?.results) return null;
  const trailer = videos.results.find(
    (video) => video.type === "Trailer" && video.site === "YouTube"
  );
  return trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : null;
};

// Convert TMDb item to MediaItem format
export const convertToMediaItem = (item: TMDbMovie) => {
  const title = item.title || item.name || "Unknown Title";
  const year = item.release_date
    ? new Date(item.release_date).getFullYear()
    : item.first_air_date
    ? new Date(item.first_air_date).getFullYear()
    : 2024;

  return {
    id: item.id.toString(),
    title,
    description: item.overview || "No description available",
    genre: item.genres?.map((g) => g.name) || [],
    year,
    rating: item.vote_average ? `${item.vote_average.toFixed(1)}` : "N/A",
    runtime: item.runtime || item.episode_run_time?.[0] || 0,
    thumbnailUrl: getImageUrl(item.backdrop_path || item.poster_path),
    videoUrl: getTrailer(item.videos),
    mediaType: item.media_type,
  };
};
