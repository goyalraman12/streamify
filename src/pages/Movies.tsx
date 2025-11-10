import { MediaCarousel } from "@/components/MediaCarousel";
import { Skeleton } from "@/components/ui/skeleton";
import {
  usePopularMovies,
  useTopRatedMovies,
  useUpcomingMovies,
} from "@/hooks/use-tmdb";
import { convertToMediaItem } from "@/services/tmdb";

const Movies = () => {
  const { data: popular, isLoading: popularLoading } = usePopularMovies();
  const { data: topRated, isLoading: topRatedLoading } = useTopRatedMovies();
  const { data: upcoming, isLoading: upcomingLoading } = useUpcomingMovies();

  return (
    <div className="pt-24 pb-12">
      <div className="px-4 md:px-12 lg:px-16 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">Movies</h1>
        <p className="text-muted-foreground">Explore thousands of movies</p>
      </div>

      <div className="space-y-8">
        {popularLoading ? (
          <div className="px-4 md:px-12 lg:px-16">
            <Skeleton className="h-8 w-48 mb-4" />
            <div className="flex gap-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="w-64 h-36" />
              ))}
            </div>
          </div>
        ) : popular && popular.length > 0 ? (
          <MediaCarousel
            title="Popular Movies"
            items={popular.slice(0, 10).map(convertToMediaItem)}
          />
        ) : null}

        {topRatedLoading ? (
          <div className="px-4 md:px-12 lg:px-16">
            <Skeleton className="h-8 w-48 mb-4" />
            <div className="flex gap-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="w-64 h-36" />
              ))}
            </div>
          </div>
        ) : topRated && topRated.length > 0 ? (
          <MediaCarousel
            title="Top Rated Movies"
            items={topRated.slice(0, 10).map(convertToMediaItem)}
          />
        ) : null}

        {upcomingLoading ? (
          <div className="px-4 md:px-12 lg:px-16">
            <Skeleton className="h-8 w-48 mb-4" />
            <div className="flex gap-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="w-64 h-36" />
              ))}
            </div>
          </div>
        ) : upcoming && upcoming.length > 0 ? (
          <MediaCarousel
            title="Upcoming Movies"
            items={upcoming.slice(0, 10).map(convertToMediaItem)}
          />
        ) : null}
      </div>
    </div>
  );
};

export default Movies;
