import { MediaCarousel } from "@/components/MediaCarousel";
import { mediaContent } from "@/data/content";

const TVShows = () => {
  // Filter TV show content (using some items as example)
  const tvContent = mediaContent.filter((_, idx) => idx % 3 === 0);
  const popularShows = mediaContent.filter((_, idx) => idx % 3 === 1);
  const newShows = mediaContent.filter((_, idx) => idx % 3 === 2);

  return (
    <div className="pt-24 pb-12">
      <div className="px-4 md:px-12 lg:px-16 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">TV Shows</h1>
        <p className="text-muted-foreground">
          Discover your next binge-worthy series
        </p>
      </div>

      <div className="space-y-8">
        <MediaCarousel title="Popular Series" items={popularShows} />
        <MediaCarousel title="New Episodes" items={newShows} />
        <MediaCarousel title="Drama Series" items={tvContent} />
      </div>
    </div>
  );
};

export default TVShows;
