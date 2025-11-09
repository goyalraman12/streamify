import { useState, useEffect } from "react";

import { MediaCarousel } from "@/components/MediaCarousel";
import { mediaContent } from "@/data/content";
import type { MediaItem } from "@/data/content";

const MyList = () => {
  const [myList, setMyList] = useState<MediaItem[]>([]);

  useEffect(() => {
    // Load from localStorage
    const saved = localStorage.getItem("myList");
    if (saved) {
      const ids = JSON.parse(saved);
      const items = mediaContent.filter((item) => ids.includes(item.id));
      setMyList(items);
    }
  }, []);

  return (
    <div className="pt-24 pb-12">
      <div className="px-4 md:px-12 lg:px-16 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">My List</h1>
        <p className="text-muted-foreground">
          Your personally curated collection
        </p>
      </div>

      {myList.length > 0 ? (
        <div className="space-y-8">
          <MediaCarousel title="Your Saved Titles" items={myList} />
        </div>
      ) : (
        <div className="px-4 md:px-12 lg:px-16 py-20 text-center">
          <p className="text-xl text-muted-foreground">
            Your list is empty. Add titles by clicking the + button on any media
            card.
          </p>
        </div>
      )}
    </div>
  );
};

export default MyList;
