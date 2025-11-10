export interface MediaItem {
  id: string;
  title: string;
  description: string;
  genre: string[];
  year: number;
  rating: string;
  runtime: number;
  thumbnailUrl: string;
  videoUrl?: string | null;
  featured?: boolean;
  mediaType?: "movie" | "tv";
}

export const mediaContent: MediaItem[] = [
  // Featured/Hero
  {
    id: "1",
    title: "Echoes of Tomorrow",
    description:
      "In a world where memories can be stolen, one woman must fight to reclaim her past and save humanity's future.",
    genre: ["Sci-Fi", "Thriller", "Drama"],
    year: 2024,
    rating: "PG-13",
    runtime: 142,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=450&fit=crop",
    featured: true,
  },
  // Trending Now
  {
    id: "2",
    title: "Midnight City",
    description:
      "A detective navigates the neon-lit streets of a futuristic metropolis to solve a crime that could change everything.",
    genre: ["Crime", "Noir", "Sci-Fi"],
    year: 2024,
    rating: "R",
    runtime: 128,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=450&fit=crop",
  },
  {
    id: "3",
    title: "The Last Frontier",
    description:
      "An epic space adventure following pioneers as they journey to establish humanity's first colony beyond our solar system.",
    genre: ["Adventure", "Sci-Fi"],
    year: 2024,
    rating: "PG-13",
    runtime: 156,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=450&fit=crop",
  },
  {
    id: "4",
    title: "Wildfire",
    description:
      "A gripping tale of survival as a group of firefighters battles an unprecedented wildfire threatening their town.",
    genre: ["Action", "Drama"],
    year: 2023,
    rating: "PG-13",
    runtime: 118,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1553113646-0e9ba8fd22ca?w=800&h=450&fit=crop",
  },
  {
    id: "5",
    title: "Underwater Kingdom",
    description:
      "Discover a hidden civilization beneath the ocean's depths in this visually stunning underwater adventure.",
    genre: ["Fantasy", "Adventure"],
    year: 2024,
    rating: "PG",
    runtime: 134,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=450&fit=crop",
  },
  {
    id: "6",
    title: "Northern Lights",
    description:
      "A heartwarming story of a family's journey through the Arctic wilderness to find their way home.",
    genre: ["Drama", "Adventure"],
    year: 2023,
    rating: "PG",
    runtime: 102,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&h=450&fit=crop",
  },
  // New Releases
  {
    id: "7",
    title: "Desert Storm",
    description:
      "In the unforgiving desert, a lone warrior must navigate treacherous terrain and hostile forces.",
    genre: ["Action", "Adventure"],
    year: 2024,
    rating: "R",
    runtime: 124,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&h=450&fit=crop",
  },
  {
    id: "8",
    title: "Tokyo Nights",
    description:
      "A mesmerizing journey through Tokyo's underground music scene and the artists who define it.",
    genre: ["Music", "Drama"],
    year: 2024,
    rating: "PG-13",
    runtime: 110,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=450&fit=crop",
  },
  {
    id: "9",
    title: "Mountain Peak",
    description:
      "Follow an expedition team as they attempt to summit the world's most dangerous mountain.",
    genre: ["Documentary", "Adventure"],
    year: 2023,
    rating: "PG",
    runtime: 96,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop",
  },
  {
    id: "10",
    title: "Digital Revolution",
    description:
      "A documentary exploring how technology is reshaping our world and what it means for the future.",
    genre: ["Documentary", "Sci-Fi"],
    year: 2024,
    rating: "PG",
    runtime: 88,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=450&fit=crop",
  },
  {
    id: "11",
    title: "Forest Tales",
    description:
      "Magical realism meets nature documentary in this enchanting exploration of ancient forests.",
    genre: ["Fantasy", "Documentary"],
    year: 2023,
    rating: "G",
    runtime: 92,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=450&fit=crop",
  },
  // Continue Watching
  {
    id: "12",
    title: "Cyber Protocol",
    description:
      "A hacker discovers a conspiracy that threatens to bring down the world's digital infrastructure.",
    genre: ["Thriller", "Sci-Fi"],
    year: 2024,
    rating: "R",
    runtime: 136,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=450&fit=crop",
  },
  {
    id: "13",
    title: "Starlight Symphony",
    description:
      "An orchestra conductor discovers she can manipulate reality through music in this magical tale.",
    genre: ["Fantasy", "Music"],
    year: 2023,
    rating: "PG",
    runtime: 114,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=450&fit=crop",
  },
  {
    id: "14",
    title: "Racing Thunder",
    description:
      "High-octane racing action as rivals compete in the world's most dangerous underground race.",
    genre: ["Action", "Sports"],
    year: 2024,
    rating: "PG-13",
    runtime: 122,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=450&fit=crop",
  },
  {
    id: "15",
    title: "Ancient Ruins",
    description:
      "Archaeologists uncover secrets that could rewrite human history in this thrilling adventure.",
    genre: ["Adventure", "Mystery"],
    year: 2023,
    rating: "PG-13",
    runtime: 126,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&h=450&fit=crop",
  },
  // Popular on Platform
  {
    id: "16",
    title: "Ocean Deep",
    description:
      "Marine biologists encounter mysterious phenomena in the unexplored depths of the ocean.",
    genre: ["Mystery", "Sci-Fi"],
    year: 2023,
    rating: "PG-13",
    runtime: 108,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=450&fit=crop",
  },
  {
    id: "17",
    title: "Urban Jungle",
    description:
      "A parkour athlete uses her skills to navigate a city-wide conspiracy.",
    genre: ["Action", "Thriller"],
    year: 2024,
    rating: "PG-13",
    runtime: 104,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=450&fit=crop",
  },
  {
    id: "18",
    title: "Cosmic Dreams",
    description:
      "Scientists make first contact with an alien civilization that communicates through dreams.",
    genre: ["Sci-Fi", "Drama"],
    year: 2024,
    rating: "PG-13",
    runtime: 142,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&h=450&fit=crop",
  },
  {
    id: "19",
    title: "Steel City",
    description:
      "In a dystopian future, rebels fight against an oppressive regime controlling their industrial city.",
    genre: ["Action", "Sci-Fi"],
    year: 2023,
    rating: "R",
    runtime: 138,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&h=450&fit=crop",
  },
  {
    id: "20",
    title: "Paradise Lost",
    description:
      "A family's vacation to a tropical island turns into a fight for survival.",
    genre: ["Thriller", "Drama"],
    year: 2024,
    rating: "R",
    runtime: 116,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=450&fit=crop",
  },
];

export const getTrendingContent = () => mediaContent.slice(1, 7);
export const getNewReleases = () => mediaContent.slice(6, 12);
export const getContinueWatching = () => mediaContent.slice(11, 16);
export const getPopular = () => mediaContent.slice(15, 20);
export const getFeaturedContent = () =>
  mediaContent.find((item) => item.featured) || mediaContent[0];
