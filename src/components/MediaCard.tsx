import { useState } from "react";
import { Play, Plus, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MediaItem } from "@/data/content";

interface MediaCardProps {
  item: MediaItem;
  index: number;
}

export const MediaCard = ({ item, index }: MediaCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative shrink-0 w-64 md:w-72 transition-all duration-300 ease-out snap-start"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div
        className={cn(
          "relative rounded overflow-hidden cursor-pointer transition-all duration-300",
          isHovered && "scale-105 -translate-y-2 shadow-2xl z-10"
        )}
      >
        {/* Thumbnail */}
        <div className="aspect-video bg-muted">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Hover Overlay */}
        <div
          className={cn(
            "absolute inset-0 bg-linear-to-t from-background via-background/60 to-transparent opacity-0 transition-opacity duration-300",
            isHovered && "opacity-100"
          )}
        >
          <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3">
            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                aria-label={`Play ${item.title}`}
                className="w-10 h-10 rounded-full bg-foreground hover:bg-foreground/90 flex items-center justify-center transition-transform hover:scale-110"
              >
                <Play className="w-5 h-5 fill-current text-background ml-0.5" />
              </button>
              <button
                aria-label={`Add ${item.title} to list`}
                className="w-10 h-10 rounded-full border-2 border-muted-foreground hover:border-foreground flex items-center justify-center transition-all hover:scale-110"
              >
                <Plus className="w-5 h-5" />
              </button>
              <button
                aria-label={`More info about ${item.title}`}
                className="w-10 h-10 rounded-full border-2 border-muted-foreground hover:border-foreground flex items-center justify-center ml-auto transition-all hover:scale-110"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>

            {/* Info */}
            <div className="space-y-1">
              <h3 className="font-semibold text-sm line-clamp-1">{item.title}</h3>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="text-primary font-semibold">{item.rating}</span>
                <span>{item.year}</span>
                <span>{item.runtime} min</span>
              </div>
              <div className="flex gap-1 flex-wrap">
                {item.genre.slice(0, 3).map((genre) => (
                  <span key={genre} className="text-xs text-muted-foreground">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
