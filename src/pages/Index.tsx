import { Hero } from "@/components/Hero";
import { MediaCarousel } from "@/components/MediaCarousel";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useTrending,
  usePopularMovies,
  useUpcomingMovies,
} from "@/hooks/use-tmdb";
import { convertToMediaItem } from "@/services/tmdb";

const Index = () => {
  const { data: trending, isLoading: trendingLoading } = useTrending();
  const { data: popular, isLoading: popularLoading } = usePopularMovies();
  const { data: upcoming, isLoading: upcomingLoading } = useUpcomingMovies();
  return (
    <>
      <Hero />

      <div className="relative -mt-32 z-20 space-y-8">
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
            title="Popular on Streamify"
            items={popular.slice(0, 10).map(convertToMediaItem)}
          />
        ) : null}
      </div>
    </>
  );
};

export default Index;
