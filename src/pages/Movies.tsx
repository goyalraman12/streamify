import { MediaCarousel } from "@/components/MediaCarousel";
import { mediaContent } from "@/data/content";

const Movies = () => {
  // Filter movie content
  const actionMovies = mediaContent.filter((_, idx) => idx % 4 === 0);
  const sciFiMovies = mediaContent.filter((_, idx) => idx % 4 === 1);
  const dramaMovies = mediaContent.filter((_, idx) => idx % 4 === 2);

  return (
    <div className="pt-24 pb-12">
      <div className="px-4 md:px-12 lg:px-16 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">Movies</h1>
        <p className="text-muted-foreground">Explore thousands of movies</p>
      </div>

      <div className="space-y-8">
        <MediaCarousel title="Action & Adventure" items={actionMovies} />
        <MediaCarousel title="Sci-Fi Classics" items={sciFiMovies} />
        <MediaCarousel title="Award-Winning Dramas" items={dramaMovies} />
      </div>
    </div>
  );
};

export default Movies;
