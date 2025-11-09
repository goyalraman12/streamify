import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MediaCarousel } from "@/components/MediaCarousel";
import { Footer } from "@/components/Footer";
import {
  getTrendingContent,
  getNewReleases,
  getContinueWatching,
  getPopular,
} from "@/data/content";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <Hero />

        <div className="relative -mt-32 z-20 space-y-8">
          <MediaCarousel title="Trending Now" items={getTrendingContent()} />
          <MediaCarousel title="New Releases" items={getNewReleases()} />
          <MediaCarousel
            title="Continue Watching"
            items={getContinueWatching()}
          />
          <MediaCarousel title="Popular on Streamify" items={getPopular()} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
