import { MediaCarousel } from "@/components/MediaCarousel";
import { getNewReleases, getTrendingContent, getPopular } from "@/data/content";

const NewPopular = () => {
  return (
    <div className="pt-24 pb-12">
      <div className="px-4 md:px-12 lg:px-16 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">New & Popular</h1>
        <p className="text-muted-foreground">What's trending right now</p>
      </div>

      <div className="space-y-8">
        <MediaCarousel title="Trending Now" items={getTrendingContent()} />
        <MediaCarousel title="New Releases" items={getNewReleases()} />
        <MediaCarousel title="Most Popular" items={getPopular()} />
      </div>
    </div>
  );
};

export default NewPopular;
