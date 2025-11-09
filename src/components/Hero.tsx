import { Play, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getFeaturedContent } from "@/data/content";
import heroBg from "@/assets/hero-bg.jpg";

export const Hero = () => {
  const featured = getFeaturedContent();

  return (
    <section className="relative h-[85vh] md:h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 md:px-12 lg:px-16 max-w-2xl animate-fade-in">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
          {featured.title}
        </h1>
        
        <div className="flex items-center gap-3 mb-6 text-sm md:text-base">
          <span className="text-primary font-semibold">{featured.rating}</span>
          <span className="text-muted-foreground">{featured.year}</span>
          <span className="text-muted-foreground">{featured.runtime} min</span>
          <div className="flex gap-2">
            {featured.genre.slice(0, 2).map((g) => (
              <span key={g} className="text-muted-foreground">
                {g}
              </span>
            ))}
          </div>
        </div>

        <p className="text-base md:text-lg text-foreground/90 mb-8 line-clamp-3 max-w-xl">
          {featured.description}
        </p>

        <div className="flex flex-wrap gap-4">
          <Button
            size="lg"
            className="bg-foreground text-background hover:bg-foreground/90 gap-2 px-8 py-6 text-lg font-semibold rounded-sm"
          >
            <Play className="w-6 h-6 fill-current" />
            Play
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="gap-2 px-8 py-6 text-lg font-semibold bg-muted/50 hover:bg-muted/70 rounded-sm"
          >
            <Info className="w-6 h-6" />
            More Info
          </Button>
        </div>
      </div>
    </section>
  );
};
