import { useState, useEffect } from "react";
import { X, Search as SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { mediaContent } from "@/data/content";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchOverlay = ({ isOpen, onClose }: SearchOverlayProps) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(mediaContent.slice(0, 8));

  useEffect(() => {
    if (query.trim()) {
      const filtered = mediaContent.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          item.genre.some((g) => g.toLowerCase().includes(query.toLowerCase()))
      );
      setResults(filtered);
    } else {
      setResults(mediaContent.slice(0, 8));
    }
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xs animate-fade-in">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="relative flex-1 max-w-3xl">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search for movies, TV shows, genres..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-12 pr-4 py-6 text-lg bg-card"
              autoFocus
            />
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted/50 rounded-sm transition-colors"
            aria-label="Close search"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {results.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer transition-transform hover:scale-105"
            >
              <div className="aspect-video rounded overflow-hidden mb-2">
                <img
                  src={item.thumbnailUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-sm line-clamp-1">
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground">{item.year}</p>
            </div>
          ))}
        </div>

        {results.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">
              No results found for "{query}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
