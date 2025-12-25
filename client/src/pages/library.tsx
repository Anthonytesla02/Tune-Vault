import { useSongs } from "@/hooks/use-songs";
import { SongList } from "@/components/song-list";
import { usePlayer } from "@/lib/player-context";
import { useEffect } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function LibraryPage() {
  const { data: songs, isLoading } = useSongs();
  const { setQueue } = usePlayer();
  const [search, setSearch] = useState("");

  // Update player queue when songs load
  useEffect(() => {
    if (songs) {
      setQueue(songs);
    }
  }, [songs, setQueue]);

  const filteredSongs = songs?.filter(song => 
    song.title.toLowerCase().includes(search.toLowerCase()) || 
    song.artist.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">My Library</h1>
        <p className="text-muted-foreground">Your personal collection, always ready.</p>
      </header>

      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-xl py-4 -mx-4 px-4 mb-4 border-b border-white/5">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search tracks, artists..." 
            className="pl-10 bg-secondary/50 border-white/5 focus:bg-secondary transition-colors"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-card/30 rounded-2xl border border-white/5 overflow-hidden backdrop-blur-sm min-h-[500px]">
        <SongList songs={filteredSongs} isLoading={isLoading} />
      </div>
    </div>
  );
}
