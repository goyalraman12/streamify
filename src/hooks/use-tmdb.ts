import { useQuery } from "@tanstack/react-query";
import * as tmdb from "@/services/tmdb";

export const useTrending = (mediaType: "all" | "movie" | "tv" = "all") => {
  return useQuery({
    queryKey: ["trending", mediaType],
    queryFn: () => tmdb.getTrending(mediaType),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const usePopularMovies = () => {
  return useQuery({
    queryKey: ["movies", "popular"],
    queryFn: tmdb.getPopularMovies,
    staleTime: 1000 * 60 * 5,
  });
};

export const useTopRatedMovies = () => {
  return useQuery({
    queryKey: ["movies", "top-rated"],
    queryFn: tmdb.getTopRatedMovies,
    staleTime: 1000 * 60 * 5,
  });
};

export const useUpcomingMovies = () => {
  return useQuery({
    queryKey: ["movies", "upcoming"],
    queryFn: tmdb.getUpcomingMovies,
    staleTime: 1000 * 60 * 5,
  });
};

export const usePopularTVShows = () => {
  return useQuery({
    queryKey: ["tv", "popular"],
    queryFn: tmdb.getPopularTVShows,
    staleTime: 1000 * 60 * 5,
  });
};

export const useTopRatedTVShows = () => {
  return useQuery({
    queryKey: ["tv", "top-rated"],
    queryFn: tmdb.getTopRatedTVShows,
    staleTime: 1000 * 60 * 5,
  });
};

export const useAiringTodayTVShows = () => {
  return useQuery({
    queryKey: ["tv", "airing-today"],
    queryFn: tmdb.getAiringTodayTVShows,
    staleTime: 1000 * 60 * 5,
  });
};

export const useSearch = (query: string) => {
  return useQuery({
    queryKey: ["search", query],
    queryFn: () => tmdb.searchMulti(query),
    enabled: query.length > 0,
    staleTime: 1000 * 60 * 5,
  });
};

export const useMovieDetails = (id: number) => {
  return useQuery({
    queryKey: ["movie", id],
    queryFn: () => tmdb.getMovieDetails(id),
    staleTime: 1000 * 60 * 10,
  });
};

export const useTVDetails = (id: number) => {
  return useQuery({
    queryKey: ["tv", id],
    queryFn: () => tmdb.getTVDetails(id),
    staleTime: 1000 * 60 * 10,
  });
};
