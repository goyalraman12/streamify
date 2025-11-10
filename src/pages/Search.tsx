import { useState, useEffect } from "react";
import { Search as SearchIcon, X } from "lucide-react";

import { MediaCard } from "@/components/MediaCard";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useSearch, useTrending } from "@/hooks/use-tmdb";
import { convertToMediaItem } from "@/services/tmdb";

const Search = () => {
  const { data: trending, isLoading: trendingLoading } = useTrending();

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const { data: results, isLoading } = useSearch(debouncedQuery);

  const convertedResults = results ? results.map(convertToMediaItem) : [];

  return (
    <div className="pt-24 pb-12">
      <div className="px-4 md:px-12 lg:px-16 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Search</h1>

        {/* Search Input */}
        <div className="relative max-w-2xl">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for movies and TV shows..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-12 pr-12 h-14 text-lg bg-muted/50 border-border/40"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 hover:bg-muted rounded-full p-1 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="px-4 md:px-12 lg:px-16">
        {!query ? (
          <>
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
              <>
                <h2 className="text-2xl font-bold mb-6">Trending Now</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {trending
                    .slice(0, 10)
                    .map(convertToMediaItem)
                    .map((item, index) => (
                      <MediaCard key={item.id} item={item} index={index} />
                    ))}
                </div>
              </>
            ) : (
              <div className="text-center py-20">
                <SearchIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground/40" />
                <p className="text-xl text-muted-foreground">
                  Search for your favorite movies and TV shows
                </p>
              </div>
            )}
          </>
        ) : isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Skeleton key={i} className="w-full aspect-video" />
            ))}
          </div>
        ) : convertedResults.length > 0 ? (
          <>
            <h2 className="text-2xl font-bold mb-6">
              Results for "{query}" ({convertedResults.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {convertedResults.map((item, index) => (
                <MediaCard key={item.id} item={item} index={index} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">
              No results found for "{query}"
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Try searching with different keywords
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
