import { MediaCarousel } from "@/components/MediaCarousel";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useTrending,
  useUpcomingMovies,
  usePopularMovies,
} from "@/hooks/use-tmdb";
import { convertToMediaItem } from "@/services/tmdb";

const NewPopular = () => {
  const { data: trending, isLoading: trendingLoading } = useTrending();
  const { data: upcoming, isLoading: upcomingLoading } = useUpcomingMovies();
  const { data: popular, isLoading: popularLoading } = usePopularMovies();

  return (
    <div className="pt-24 pb-12">
      <div className="px-4 md:px-12 lg:px-16 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">New & Popular</h1>
        <p className="text-muted-foreground">What's trending right now</p>
      </div>

      <div className="space-y-8">
        {trendingLoading ? (
          <div className="px-4 md:px-12 lg:px-16">
            <Skeleton className="h-8 w-48 mb-4" />
            <div className="flex gap-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="w-64 h-36" />
              ))}
            </div>
          </div>
        ) : trending && trending.length > 0 ? (
          <MediaCarousel
            title="Trending Now"
            items={trending.slice(0, 10).map(convertToMediaItem)}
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
            title="New Releases"
            items={upcoming.slice(0, 10).map(convertToMediaItem)}
          />
        ) : null}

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
            title="Most Popular"
            items={popular.slice(0, 10).map(convertToMediaItem)}
          />
        ) : null}
      </div>
    </div>
  );
};

export default NewPopular;
