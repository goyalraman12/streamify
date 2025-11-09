import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MediaCard } from "./MediaCard";
import { cn } from "@/lib/utils";
import type { MediaItem } from "@/data/content";

interface MediaCarouselProps {
  title: string;
  items: MediaItem[];
}

export const MediaCarousel = ({ title, items }: MediaCarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -600 : 600;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="group relative mb-12">
      <h2 className="text-xl md:text-2xl font-bold mb-4 px-4 md:px-12 lg:px-16">
        {title}
      </h2>

      {/* Scroll Container */}
      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          aria-label="Scroll left"
          className={cn(
            "absolute left-0 top-0 bottom-0 z-20 w-12 md:w-16",
            "bg-linear-to-r from-background to-transparent",
            "flex items-center justify-start pl-2",
            "opacity-0 group-hover:opacity-100 transition-opacity duration-300",
            "hover:scale-110"
          )}
        >
          <div className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-xs flex items-center justify-center">
            <ChevronLeft className="w-6 h-6" />
          </div>
        </button>

        {/* Scrollable Area */}
        <div
          ref={scrollRef}
          className="flex gap-2 md:gap-3 overflow-x-auto scrollbar-hide scroll-smooth px-4 md:px-12 lg:px-16 pb-4"
          style={{
            scrollSnapType: "x mandatory",
            scrollPadding: "0 4rem",
          }}
          role="list"
          aria-label={title}
        >
          {items.map((item, index) => (
            <div key={item.id} role="listitem">
              <MediaCard item={item} index={index} />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          aria-label="Scroll right"
          className={cn(
            "absolute right-0 top-0 bottom-0 z-20 w-12 md:w-16",
            "bg-linear-to-l from-background to-transparent",
            "flex items-center justify-end pr-2",
            "opacity-0 group-hover:opacity-100 transition-opacity duration-300",
            "hover:scale-110"
          )}
        >
          <div className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-xs flex items-center justify-center">
            <ChevronRight className="w-6 h-6" />
          </div>
        </button>
      </div>
    </div>
  );
};
